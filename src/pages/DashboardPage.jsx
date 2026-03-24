import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { simulateDeploymentPayment } from "../services/paymentService";
import { generateWebsiteComponent, refineSiteWithInstruction } from "../services/websiteGenerator";

const GEN_STEPS = [
  { icon: "🔍", label: "Analyzing your business details" },
  { icon: "🎨", label: "Designing color palette & fonts" },
  { icon: "✍️", label: "Crafting website content & copy" },
  { icon: "🏗️", label: "Building page structure & layout" },
  { icon: "💅", label: "Polishing animations & visuals" },
  { icon: "🚀", label: "Finalizing & preparing preview" },
];

const GEN_MESSAGES = [
  "Great things take just a moment...",
  "AI is engineering your perfect site...",
  "Selecting industry-perfect typography...",
  "Adding smart conversion elements...",
  "Building fully responsive layouts...",
  "Almost ready to impress your visitors!",
  "Polishing every pixel with care...",
  "Crafting your competitive advantage...",
];

function getGenStep(elapsed) {
  if (elapsed < 6) return 0;
  if (elapsed < 12) return 1;
  if (elapsed < 18) return 2;
  if (elapsed < 24) return 3;
  if (elapsed < 30) return 4;
  return 5;
}

function getGenProgress(elapsed) {
  return Math.min(92, Math.round((elapsed / 35) * 100));
}

function generatePreviewHTML(generatedSite) {
  const safeHtml = JSON.stringify(String(generatedSite?.html || ""));
  const safeCss = JSON.stringify(String(generatedSite?.css || ""));
  const safeJs = JSON.stringify(String(generatedSite?.js || ""));

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Website Preview</title>
      <style>
        body { margin: 0; font-family: "Sora", "Segoe UI", sans-serif; }
        * { box-sizing: border-box; }
      </style>
      <style id="ai-generated-styles"></style>
    </head>
    <body>
      <div id="root"></div>
      <script>
        window.__PREVIEW_STATUS__ = 'booting';
        window.__PREVIEW_ERROR__ = '';
        window.onerror = function(message) {
          window.__PREVIEW_STATUS__ = 'error';
          window.__PREVIEW_ERROR__ = String(message || 'Unknown preview script error');
          window.parent.postMessage({ type: 'preview-error', message: window.__PREVIEW_ERROR__ }, '*');
        };
        window.onunhandledrejection = function(event) {
          const reason = event?.reason?.message || event?.reason || 'Unhandled preview promise rejection';
          window.__PREVIEW_STATUS__ = 'error';
          window.__PREVIEW_ERROR__ = String(reason);
          window.parent.postMessage({ type: 'preview-error', message: window.__PREVIEW_ERROR__ }, '*');
        };

        try {
          window.__PREVIEW_STATUS__ = 'rendering';
          window.__PREVIEW_ERROR__ = '';
          const html = ${safeHtml};
          const css = ${safeCss};
          const js = ${safeJs};

          document.getElementById('ai-generated-styles').textContent = css;
          document.getElementById('root').innerHTML = html;

          if (js && js.trim()) {
            const execute = new Function(js);
            execute();
          }

          window.__PREVIEW_STATUS__ = 'ready';
          window.parent.postMessage({ type: 'preview-ready' }, '*');
        } catch (error) {
          window.__PREVIEW_STATUS__ = 'error';
          window.__PREVIEW_ERROR__ = error.message || 'Unknown preview error';
          window.parent.postMessage({ type: 'preview-error', message: error.message }, '*');
          document.getElementById('root').innerHTML = '<div style="color: red; padding: 20px; font-family: monospace;">Preview Error: ' + error.message + '</div>';
        }
      </script>
    </body>
    </html>
  `;
}

const initialFormData = {
  businessName: "",
  industry: "",
  address: "",
  email: "",
  phone: "",
};

function DashboardPage() {
  const navigate = useNavigate();
  const { signOutUser, user, isAdmin } = useAuth();
  const [formData, setFormData] = useState(initialFormData);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationPhase, setGenerationPhase] = useState("Idle");
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [lastDurationSeconds, setLastDurationSeconds] = useState(null);
  const [generatorError, setGeneratorError] = useState("");
  const [generatedSite, setGeneratedSite] = useState(null);
  const [previewStatus, setPreviewStatus] = useState("idle");
  const [previewMessage, setPreviewMessage] = useState("Waiting for generation.");
  const [saveStatus, setSaveStatus] = useState("");
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [isChatting, setIsChatting] = useState(false);
  const [chatError, setChatError] = useState("");
  const [isPaying, setIsPaying] = useState(false);
  const [deployUnlocked, setDeployUnlocked] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("");
  const [isGenerationPaused, setIsGenerationPaused] = useState(false);
  const timerRef = useRef(null);
  const previewFrameRef = useRef(null);
  const previewWaitRef = useRef(null);
  const chatBottomRef = useRef(null);

  useEffect(() => {
    if (!user?.uid) {
      setDeployUnlocked(false);
      return;
    }
    const paid = localStorage.getItem(`deploy_access_${user.uid}`) === "paid";
    setDeployUnlocked(paid);
  }, [user?.uid]);

  useEffect(() => {
    const syncPauseStatus = () => {
      setIsGenerationPaused(localStorage.getItem("admin_generation_paused") === "true");
    };

    syncPauseStatus();
    window.addEventListener("storage", syncPauseStatus);
    return () => window.removeEventListener("storage", syncPauseStatus);
  }, []);

  useEffect(() => {
    function handlePreviewMessage(event) {
      if (!event?.data?.type || !String(event.data.type).startsWith("preview-")) {
        return;
      }

      if (event.data?.type === "preview-ready") {
        if (previewWaitRef.current) {
          clearTimeout(previewWaitRef.current);
          previewWaitRef.current = null;
        }
        setPreviewStatus("ready");
        setPreviewMessage("Preview rendered successfully.");
      }

      if (event.data?.type === "preview-error") {
        if (previewWaitRef.current) {
          clearTimeout(previewWaitRef.current);
          previewWaitRef.current = null;
        }
        setPreviewStatus("error");
        setPreviewMessage(event.data?.message || "Preview failed to render.");
      }
    }

    window.addEventListener("message", handlePreviewMessage);
    return () => {
      if (previewWaitRef.current) {
        clearTimeout(previewWaitRef.current);
        previewWaitRef.current = null;
      }
      window.removeEventListener("message", handlePreviewMessage);
    };
  }, []);

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  }

  async function handleGenerate(event) {
    event.preventDefault();

    if (isGenerationPaused && !isAdmin) {
      setGeneratorError("Generation is temporarily paused by admin. Please try again later.");
      return;
    }

    setGeneratorError("");
    setSaveStatus("");
    setGeneratedSite(null);
    setPreviewStatus("idle");
    setPreviewMessage("Waiting for generation.");

    if (previewWaitRef.current) {
      clearTimeout(previewWaitRef.current);
      previewWaitRef.current = null;
    }

    setIsGenerating(true);
    setGenerationPhase("Preparing request...");
    setElapsedSeconds(0);

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const startedAt = Date.now();
    timerRef.current = setInterval(() => {
      setElapsedSeconds(Math.round((Date.now() - startedAt) / 1000));
    }, 1000);

    try {
      setGenerationPhase("Sending details to AI...");
      const generated = await generateWebsiteComponent({
        businessName: formData.businessName,
        industry: formData.industry,
        address: formData.address,
        email: formData.email,
        phone: formData.phone,
      });

      setGenerationPhase("AI response received. Rendering preview...");
      setGeneratedSite(generated);
      setPreviewStatus("rendering");
      setPreviewMessage("Building live preview...");

      if (user?.uid) {
        setGenerationPhase("Saving generated website...");
        try {
          await addDoc(collection(db, "users", user.uid, "generatedSites"), {
            businessName: formData.businessName,
            industry: formData.industry,
            address: formData.address,
            email: formData.email,
            phone: formData.phone,
            pageName: generated.pageName,
            html: generated.html,
            css: generated.css,
            js: generated.js,
            createdAt: serverTimestamp(),
          });
          setSaveStatus("Generated website saved to Firestore.");
        } catch (saveError) {
          const reason = saveError?.code || saveError?.message || "unknown-error";
          setSaveStatus(`Website generated, but saving failed: ${reason}`);
        }
      }

      setGenerationPhase("Completed");
      setLastDurationSeconds(Math.round((Date.now() - startedAt) / 1000));
    } catch (error) {
      setGenerationPhase("Failed");
      setGeneratorError(error?.message || "Unable to generate website.");
    } finally {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setIsGenerating(false);
    }
  }

  async function handleCopyCode() {
    if (!generatedSite) {
      return;
    }

    const bundle = [
      "<!-- HTML -->",
      generatedSite.html || "",
      "",
      "/* CSS */",
      generatedSite.css || "",
      "",
      "// JavaScript",
      generatedSite.js || "",
    ].join("\n");

    await navigator.clipboard.writeText(bundle);
    setSaveStatus("Code copied to clipboard.");
  }

  async function handleChatSubmit(event) {
    event.preventDefault();
    const instruction = chatInput.trim();
    if (!instruction || !generatedSite || isChatting) return;

    const userMsg = { role: "user", text: instruction };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput("");
    setChatError("");
    setIsChatting(true);
    setPreviewStatus("rendering");
    setPreviewMessage("Applying changes...");

    try {
      const refined = await refineSiteWithInstruction({
        currentHtml: generatedSite.html,
        currentCss: generatedSite.css,
        currentJs: generatedSite.js,
        instruction,
      });

      setGeneratedSite(refined);
      setChatMessages((prev) => [
        ...prev,
        { role: "ai", text: `Done! Applied: "${instruction}". Preview updated.` },
      ]);
    } catch (error) {
      const msg = error?.message || "Could not apply changes. Try again.";
      setChatError(msg);
      setChatMessages((prev) => [...prev, { role: "ai", text: `Error: ${msg}` }]);
    } finally {
      setIsChatting(false);
      setTimeout(() => {
        chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }

  function handleOpenFullPreview() {
    if (!generatedSite) {
      return;
    }

    const html = generatePreviewHTML(generatedSite);
    const blob = new Blob([html], { type: "text/html" });
    const previewUrl = URL.createObjectURL(blob);
    const newWindow = window.open(previewUrl, "_blank", "noopener,noreferrer");

    if (!newWindow) {
      setPreviewStatus("error");
      setPreviewMessage("Popup blocked. Please allow popups for full preview.");
      URL.revokeObjectURL(previewUrl);
      return;
    }

    setTimeout(() => URL.revokeObjectURL(previewUrl), 60000);
  }

  async function handleLogout() {
    await signOutUser();
    navigate("/", { replace: true });
  }

  async function handleMockPayment() {
    if (!user?.uid || isPaying) {
      return;
    }

    setPaymentStatus("");
    setIsPaying(true);

    try {
      const paymentResult = await simulateDeploymentPayment({ amount: 29 });

      localStorage.setItem(`deploy_access_${user.uid}`, "paid");
      setDeployUnlocked(true);
      setPaymentStatus("Payment successful. Deployment access unlocked for this account.");

      try {
        await addDoc(collection(db, "users", user.uid, "payments"), {
          plan: "deployment-basic",
          amount: paymentResult.amount,
          currency: paymentResult.currency,
          status: paymentResult.status,
          paymentId: paymentResult.paymentId,
          provider: paymentResult.provider,
          createdAt: serverTimestamp(),
        });
      } catch {
        // Local unlock still works even if analytics save fails.
      }
    } finally {
      setIsPaying(false);
    }
  }

  function handleDeployRequest() {
    if (!generatedSite) {
      setPaymentStatus("Generate a website first before requesting deployment.");
      return;
    }

    if (!deployUnlocked) {
      setPaymentStatus("Please complete temporary deployment payment first.");
      return;
    }

    setPaymentStatus(
      "Deployment pipeline integration is planned for the next phase. Payment is already confirmed.",
    );
  }

  const currentGenStep = getGenStep(elapsedSeconds);
  const genProgress = getGenProgress(elapsedSeconds);
  const genMessage = GEN_MESSAGES[Math.floor(elapsedSeconds / 4) % GEN_MESSAGES.length];

  return (
    <main className="screen dashboard-screen">
      {isGenerating && (
        <div className="gen-overlay">
          <div className="gen-box">
            <div className="gen-logo-pulse">
              <span className="gen-logo-icon">⚡</span>
            </div>
            <h3 className="gen-title">Building Your Website</h3>
            <p className="gen-message">{genMessage}</p>

            <div className="gen-progress-track">
              <div className="gen-progress-fill" style={{ width: `${genProgress}%` }} />
              <span className="gen-progress-pct">{genProgress}%</span>
            </div>

            <div className="gen-steps-list">
              {GEN_STEPS.map((step, i) => {
                const done = i < currentGenStep;
                const active = i === currentGenStep;
                return (
                  <div
                    key={i}
                    className={`gen-step-row${done ? " gen-step-done" : ""}${active ? " gen-step-active" : ""}`}
                  >
                    <span className="gen-step-icon-wrap">
                      {done ? "✅" : active ? step.icon : "⬜"}
                    </span>
                    <span className="gen-step-label">{step.label}</span>
                    {active && (
                      <span className="gen-racer" aria-hidden="true">🏃</span>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="gen-elapsed-text">
              ⏱ {elapsedSeconds}s elapsed &nbsp;·&nbsp; Typical: 10–35s
            </p>
          </div>
        </div>
      )}

      <header className="panel dashboard-header">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1>Generate Website Components</h1>
          <p className="subtext">Signed in as {user?.email}</p>
        </div>
        <div className="dashboard-header-actions">
          {isAdmin ? (
            <button className="ghost-button" type="button" onClick={() => navigate("/admin")}>
              Admin Panel
            </button>
          ) : null}
          <button className="ghost-button" type="button" onClick={handleLogout}>
            Log Out
          </button>
        </div>
      </header>

      <section className="dashboard-highlight-grid">
        <article className="panel dashboard-highlight-card">
          <p className="highlight-kicker">Generation</p>
          <p className="highlight-value">{generationPhase}</p>
        </article>
        <article className="panel dashboard-highlight-card">
          <p className="highlight-kicker">Preview</p>
          <p className="highlight-value">{previewStatus.toUpperCase()}</p>
        </article>
        <article className="panel dashboard-highlight-card">
          <p className="highlight-kicker">Deploy Access</p>
          <p className="highlight-value">{deployUnlocked ? "UNLOCKED" : "LOCKED"}</p>
        </article>
        <article className="panel dashboard-highlight-card">
          <p className="highlight-kicker">System Status</p>
          <p className="highlight-value">{isGenerationPaused ? "PAUSED" : "ACTIVE"}</p>
        </article>
      </section>

      <section className="dashboard-grid dashboard-grid-3col">
        <article className="panel form-panel">
          <h2>Business Details</h2>
          <p className="subtext">
            Enter your client information and click Create Now to generate a complete React website component.
          </p>

          <form className="form-grid" onSubmit={handleGenerate}>
            <label>
              <span>Business Name</span>
              <input
                name="businessName"
                value={formData.businessName}
                onChange={handleInputChange}
                placeholder="Example: Apex Plumbing Co"
                required
              />
            </label>

            <label>
              <span>Category or Industry</span>
              <input
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                placeholder="Plumber, Tech, Legal, Dental..."
                required
              />
            </label>

            <label>
              <span>Address</span>
              <input
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="123 Main Street, City"
                required
              />
            </label>

            <label>
              <span>Contact Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="contact@business.com"
                required
              />
            </label>

            <label>
              <span>Phone</span>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="+1 555 555 5555"
                required
              />
            </label>

            {generatorError ? <p className="error-text">{generatorError}</p> : null}
            {saveStatus ? <p className="success-text">{saveStatus}</p> : null}

            <button className="primary-button generate-btn" type="submit" disabled={isGenerating}>
              {isGenerating ? (
                <span className="btn-generating">
                  <span className="btn-spinner" /> Generating...
                </span>
              ) : (
                "⚡ Create Website Now"
              )}
            </button>

            <div className="generation-status" role="status" aria-live="polite">
              <p className="status-title">Generation Status</p>
              <p className="status-line">Step: {generationPhase}</p>
              {!isGenerating && lastDurationSeconds !== null ? (
                <p className="status-line success-text">✅ Completed in {lastDurationSeconds}s</p>
              ) : null}
              <p className="status-hint">Typical generation: 10–35s</p>
            </div>

            <div className="deploy-pay-card" role="status" aria-live="polite">
              <p className="status-title">Deployment Access (Temporary Payment)</p>
              <p className="status-line">
                Unlock deployment after one-time test payment. Actual deployment integration comes next phase.
              </p>
              <div className="deploy-pay-actions">
                <button
                  className="primary-button"
                  type="button"
                  onClick={handleMockPayment}
                  disabled={deployUnlocked || isPaying}
                >
                  {deployUnlocked ? "Payment Completed" : isPaying ? "Processing Payment..." : "Pay $29"}
                </button>
                <button
                  className="ghost-button"
                  type="button"
                  onClick={handleDeployRequest}
                >
                  Request Deployment
                </button>
              </div>
              {paymentStatus ? <p className="status-hint">{paymentStatus}</p> : null}
            </div>
          </form>
        </article>

        <article className="panel result-panel">
          <div className="result-header">
            <h2>Website Preview</h2>
            <div className="result-actions">
              <button
                className="ghost-button"
                type="button"
                onClick={handleOpenFullPreview}
                disabled={!generatedSite}
              >
                Open Full Preview
              </button>
              <button
                className="ghost-button"
                type="button"
                onClick={handleCopyCode}
                disabled={!generatedSite}
              >
                Copy Code
              </button>
            </div>
          </div>

          <p className="subtext">
            Here's how your website will look. Customize it according to your needs.
          </p>

          <p className={`preview-status preview-status-${previewStatus}`}>
            Preview: {previewMessage}
          </p>

          <div className="preview-container">
            {generatedSite ? (
              <iframe
                ref={previewFrameRef}
                title="Website Preview"
                srcDoc={generatePreviewHTML(generatedSite)}
                className="preview-iframe"
                sandbox="allow-scripts allow-same-origin"
                onLoad={() => {
                  setPreviewMessage("Preview frame loaded. Finalizing render...");

                  if (previewWaitRef.current) {
                    clearTimeout(previewWaitRef.current);
                  }

                  const startedAt = Date.now();
                  const poll = () => {
                    try {
                      const frameWindow = previewFrameRef.current?.contentWindow;
                      if (!frameWindow) {
                        setPreviewStatus("error");
                        setPreviewMessage("Preview frame became unavailable.");
                        return;
                      }

                      const status = frameWindow.__PREVIEW_STATUS__;
                      if (status === "ready") {
                        setPreviewStatus("ready");
                        setPreviewMessage("Preview rendered successfully.");
                        return;
                      }

                      if (status === "error") {
                        setPreviewStatus("error");
                        setPreviewMessage(
                          frameWindow.__PREVIEW_ERROR__ || "Preview failed to render.",
                        );
                        return;
                      }
                    } catch (pollError) {
                      setPreviewStatus("error");
                      setPreviewMessage(
                        `Unable to read preview frame state: ${pollError?.message || "unknown error"}`,
                      );
                      return;
                    }

                    if (Date.now() - startedAt > 20000) {
                      setPreviewStatus("error");
                      setPreviewMessage(
                        "Preview did not finish rendering in time. The generated code likely has runtime issues.",
                      );
                      return;
                    }

                    previewWaitRef.current = setTimeout(poll, 500);
                  };

                  previewWaitRef.current = setTimeout(poll, 300);
                }}
              />
            ) : (
              <div className="preview-placeholder">
                Website preview will appear here after you click Create Now.
              </div>
            )}
          </div>
        </article>

        <article className="panel chat-panel">
          <h2>Customize Your Site</h2>
          <p className="subtext">Describe changes in plain English and AI will update your site instantly.</p>

          <div className="chat-messages" aria-live="polite">
            {chatMessages.length === 0 ? (
              <div className="chat-empty">
                <p>No messages yet.</p>
                <p>Generate a website first, then type an instruction like:</p>
                <ul>
                  <li>"Make the hero background dark blue"</li>
                  <li>"Add a pricing section with 3 tiers"</li>
                  <li>"Change font to bold and modern"</li>
                  <li>"Make it look more luxurious"</li>
                </ul>
              </div>
            ) : (
              chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`chat-bubble chat-bubble-${msg.role}`}
                >
                  <span className="chat-role">{msg.role === "user" ? "You" : "AI"}</span>
                  <p className="chat-text">{msg.text}</p>
                </div>
              ))
            )}
            {isChatting ? (
              <div className="chat-bubble chat-bubble-ai chat-bubble-loading">
                <span className="chat-role">AI</span>
                <p className="chat-text">Applying your changes<span className="chat-dots">...</span></p>
              </div>
            ) : null}
            <div ref={chatBottomRef} />
          </div>

          {chatError ? <p className="error-text" style={{margin: '0.4rem 0'}}>{chatError}</p> : null}

          <form className="chat-input-row" onSubmit={handleChatSubmit}>
            <textarea
              className="chat-input"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleChatSubmit(e);
                }
              }}
              placeholder={generatedSite ? "e.g. Make header dark, add testimonials..." : "Generate a website first to start chatting"}
              disabled={!generatedSite || isChatting}
              rows={2}
            />
            <button
              className="primary-button chat-send-btn"
              type="submit"
              disabled={!generatedSite || isChatting || !chatInput.trim()}
            >
              {isChatting ? "..." : "Send"}
            </button>
          </form>
        </article>
      </section>
    </main>
  );
}

export default DashboardPage;
