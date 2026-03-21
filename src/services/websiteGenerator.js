const DEFAULT_ENDPOINT = "https://api.openai.com/v1/chat/completions";
const DEFAULT_MODEL = "gpt-4.1-mini";

function normalize(value) {
  return String(value || "").trim();
}

function getIndustryStyle(industry) {
  const ind = normalize(industry).toLowerCase();

  if (ind.includes("restaurant") || ind.includes("food") || ind.includes("cafe") || ind.includes("bakery") || ind.includes("bistro")) {
    return {
      palette: "#1a0a00 (deep brown-black), #e85d04 (rich orange accent), #fdf0d5 (warm cream bg), #c7522a (hover accent)",
      fonts: "Playfair+Display:wght@400;700&family=Inter:wght@400;500;600",
      headingFont: "Playfair Display",
      bodyFont: "Inter",
      style: "Warm, upscale hospitality feel. Rich dark hero with cream body sections. Elegant serif headings. Menu highlight band. Reservation button as primary CTA. Cozy yet sophisticated.",
    };
  }

  if (ind.includes("law") || ind.includes("legal") || ind.includes("attorney") || ind.includes("solicitor")) {
    return {
      palette: "#0a1628 (authority navy), #c9a84c (prestige gold), #f5f5f0 (ivory bg), #1e2d40 (secondary navy)",
      fonts: "Cormorant+Garamond:wght@400;600;700&family=Lato:wght@300;400;700",
      headingFont: "Cormorant Garamond",
      bodyFont: "Lato",
      style: "Prestigious law firm. Dark navy header, gold accents, ivory body. Classic serif headings. Practice area cards with gold left-border accent. Projects authority and trust.",
    };
  }

  if (ind.includes("health") || ind.includes("medical") || ind.includes("clinic") || ind.includes("dental") || ind.includes("doctor") || ind.includes("physio")) {
    return {
      palette: "#0077b6 (medical blue), #00b4d8 (sky accent), #f0f9ff (ice white bg), #023e8a (deep blue)",
      fonts: "Nunito:wght@400;600;700;800&family=Source+Sans+3:wght@400;600",
      headingFont: "Nunito",
      bodyFont: "Source Sans 3",
      style: "Clean, clinical, highly trustworthy. Generous white space. Blue gradient hero. Service icon cards. Appointment booking CTA prominently placed. Reassuring and professional.",
    };
  }

  if (ind.includes("real estate") || ind.includes("property") || ind.includes("realt")) {
    return {
      palette: "#1a1a2e (dark luxury navy), #e94560 (red accent), #f8f8f8 (light bg), #16213e (card dark)",
      fonts: "Montserrat:wght@400;500;600;700;800&family=Open+Sans:wght@400;600",
      headingFont: "Montserrat",
      bodyFont: "Open Sans",
      style: "Luxury real estate agency. Dark hero with bold stats. Property feature cards with hover overlays. Location highlights. Bold Montserrat typography throughout.",
    };
  }

  if (ind.includes("fitness") || ind.includes("gym") || ind.includes("sport") || ind.includes("yoga") || ind.includes("crossfit") || ind.includes("personal train")) {
    return {
      palette: "#0a0a0a (black), #ff6b35 (electric orange), #1c1c1c (dark card bg), #f8f8f8 (light sections)",
      fonts: "Oswald:wght@400;500;600;700&family=Roboto:wght@400;500",
      headingFont: "Oswald",
      bodyFont: "Roboto",
      style: "Bold, energetic, motivational. Dark hero with strong uppercase headings. Program cards. Transformation stats band. High-impact CTAs. Alternating dark/light sections.",
    };
  }

  if (ind.includes("tech") || ind.includes("saas") || ind.includes("software") || ind.includes("app") || ind.includes("digital") || ind.includes("agency")) {
    return {
      palette: "#060a1a (deep space), #7c3aed (purple), #06b6d4 (cyan), #f0f4ff (light sections)",
      fonts: "Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500",
      headingFont: "Space Grotesk",
      bodyFont: "Inter",
      style: "Dark-mode hero with gradient accents. Feature cards with glassmorphism borders. Animated stats counter. Pricing cards with highlighted recommended plan. Modern, credible, high-energy.",
    };
  }

  if (ind.includes("plumb") || ind.includes("electr") || ind.includes("hvac") || ind.includes("contrac") || ind.includes("roofing") || ind.includes("construct") || ind.includes("handyman")) {
    return {
      palette: "#003049 (deep navy), #fcbf49 (amber accent), #f5f5f5 (light bg), #d62828 (emergency red)",
      fonts: "Barlow+Condensed:wght@500;600;700&family=Barlow:wght@400;500;600",
      headingFont: "Barlow Condensed",
      bodyFont: "Barlow",
      style: "Bold, reliable local trades. Large emergency phone number in hero. Service grid with bold icons. Trust badge row. 5-star review count. Strong amber CTA buttons.",
    };
  }

  if (ind.includes("salon") || ind.includes("beauty") || ind.includes("spa") || ind.includes("hair") || ind.includes("nail") || ind.includes("wellness") || ind.includes("skincare")) {
    return {
      palette: "#2d1b33 (deep plum), #c77dff (soft lavender), #fff8fe (blush white bg), #9b5de5 (mid purple)",
      fonts: "Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@300;400;600",
      headingFont: "Cormorant Garamond",
      bodyFont: "Montserrat",
      style: "Luxe, feminine spa feel. Soft lavender and blush sections. Elegant serif headings. Treatment menu cards. Team profiles. Booking flow prominently featured.",
    };
  }

  if (ind.includes("educat") || ind.includes("school") || ind.includes("tutor") || ind.includes("academy") || ind.includes("training") || ind.includes("coaching")) {
    return {
      palette: "#1b4332 (rich green), #52b788 (mint accent), #f0fff4 (light mint bg), #d8f3dc (card bg)",
      fonts: "Nunito:wght@400;600;700;800&family=Open+Sans:wght@400;600",
      headingFont: "Nunito",
      bodyFont: "Open Sans",
      style: "Inspiring, approachable, credible. Green gradients. Course/program cards with ratings. Student testimonials. Stats celebrating student outcomes. Enrollment CTA.",
    };
  }

  if (ind.includes("financ") || ind.includes("account") || ind.includes("invest") || ind.includes("insur") || ind.includes("banking") || ind.includes("mortgage")) {
    return {
      palette: "#14213d (corporate navy), #0099cc (trust blue), #f5f9fc (clean bg), #e8f4f8 (card bg)",
      fonts: "Raleway:wght@400;500;600;700&family=Source+Sans+3:wght@400;600",
      headingFont: "Raleway",
      bodyFont: "Source Sans 3",
      style: "Authoritative, data-driven, professional. Clean navy/blue palette. Service cards with icons. Stats emphasizing scale and reliability. Client logos or certification badges.",
    };
  }

  return {
    palette: "#1a1a2e (dark primary), #0099cc (blue accent), #f5f9fc (light bg), #e8f0f8 (card bg)",
    fonts: "Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500",
    headingFont: "Plus Jakarta Sans",
    bodyFont: "Inter",
    style: `Modern, polished, high-conversion design for the ${normalize(industry)} industry. Strong hero, feature cards, social proof section, and prominent CTA.`,
  };
}

function buildPrompt({ businessName, industry, address, email, phone }) {
  const style = getIndustryStyle(industry);

  return `You are an elite UI/UX designer and senior front-end developer. Generate a PREMIUM, AGENCY-QUALITY static website — it must look like it cost $5,000 to build.

BUSINESS DETAILS:
- Name: ${normalize(businessName)}
- Industry: ${normalize(industry)}
- Address: ${normalize(address)}
- Email: ${normalize(email)}
- Phone: ${normalize(phone)}

=== DESIGN SYSTEM ===
Color Palette: ${style.palette}
Google Fonts: ${style.fonts}
Heading Font: ${style.headingFont}
Body Font: ${style.bodyFont}
Visual Direction: ${style.style}

=== MANDATORY SECTIONS — build ALL 7, no exceptions ===
1. STICKY NAV: business name/logo left; nav links (Home, Services, About, Contact) center/right; phone number + CTA button far right. Transparent default, gains solid background + box-shadow on scroll (.scrolled class via JS).
2. HERO: min-height 100vh, gradient background using the palette's darkest color. Large bold h1 (clamp(2.8rem, 6vw, 5rem)), persuasive subheadline, 2 CTA buttons (gradient pill primary + ghost outline secondary), a floating trust badge/ribbon (e.g. "⭐ Rated #1 in [City]" or "✔ 500+ Happy Clients").
3. SERVICES/FEATURES: 3–4 column responsive card grid. Each card: large emoji or unicode icon, bold title, 2-line description. Hover: card lifts (translateY -6px) with deeper shadow.
4. STATS BAND: full-width dark-background section (use palette primary). 4 metrics with animated counters (count from 0 on scroll into view): e.g. years in business, clients served, satisfaction %, a relevant metric. Numbers font-size 3.5rem font-weight 800, colored in the accent color.
5. TESTIMONIALS: 3 cards. Each: large ❝ opening quote pseudo-element (::before, accent color, 5rem, opacity 0.15), italic quote text, ★★★★★ star rating, client first name + role or city.
6. CONTACT SECTION: two-column layout — left: business info (address, phone, email, business hours) each with a small icon emoji; right: contact form (Name, Email, Phone, Message). Form validates all fields on submit → shows red inline error under each invalid field → on success replace form with a green confirmation banner.
7. FOOTER: business name + tagline; 3 link columns (Services, Company, Contact with actual anchor links); social row (use 𝕏 ▶ ◾ as unicode icons); copyright line with current year.

=== CSS REQUIREMENTS — these make it look PROFESSIONAL ===
Start the CSS with:
@import url('https://fonts.googleapis.com/css2?family=${style.fonts}&display=swap');

Then define CSS custom properties — extract hex values from the palette above:
:root {
  --primary: [darkest palette hex];
  --accent: [accent color hex];
  --accent-dark: [5-10% darker accent];
  --bg: [light bg hex];
  --surface: [card/surface hex, slightly off-white];
  --text: #111827;
  --muted: #6b7280;
  --border: rgba(0,0,0,0.07);
  --shadow-sm: 0 2px 8px rgba(0,0,0,0.06);
  --shadow-md: 0 8px 32px rgba(0,0,0,0.10);
  --shadow-lg: 0 24px 64px rgba(0,0,0,0.16);
  --radius: 16px;
  --radius-sm: 8px;
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { font-family: '${style.bodyFont}', sans-serif; background: var(--bg); color: var(--text); line-height: 1.65; }
h1,h2,h3,h4 { font-family: '${style.headingFont}', sans-serif; line-height: 1.15; letter-spacing: -0.025em; }
.container { max-width: 1160px; margin: 0 auto; padding: 0 24px; }
section { padding: 100px 0; }

Must-have styles:
- Navigation: position sticky; top 0; z-index 1000; default transparent; .scrolled: background rgba(var(--primary-rgb, 10,14,40), 0.97) backdrop-filter blur(12px) box-shadow var(--shadow-md)
- Hero: background gradient using palette primary; headings white; large clamp h1; CTA buttons with gap; floating badge: position absolute or inline, with border-radius 50px, padding 8px 20px, background rgba(255,255,255,0.15), backdrop-filter blur(8px), border 1px solid rgba(255,255,255,0.25) — this is glassmorphism
- Buttons (pill shape): border-radius 50px; padding 14px 36px; font-weight 600; letter-spacing 0.03em; .btn-primary: background linear-gradient using accent colors, box-shadow 0 8px 24px rgba(accent, 0.35); .btn-ghost: background transparent border 2px solid currentColor; both: hover transform scale(1.03) transition 0.2s
- Section headings: centered; .eyebrow = small-caps accent-color letter-spacing 0.12em font-size 0.8rem; h2 = 2.5rem–3rem; subtext = muted color max-width 560px margin auto
- Cards: background var(--surface); border-radius var(--radius); padding 32px 28px; border 1px solid var(--border); box-shadow var(--shadow-sm); transition 0.25s; hover: transform translateY(-6px) box-shadow var(--shadow-lg)
- Stats band: background var(--primary); section padding 80px 0; text white; counter value 3.5rem 800 weight accent color; label below in muted white
- Testimonials: position relative; overflow hidden; card ::before content "❝" position absolute top -4px left 16px font-size 5rem color var(--accent) opacity 0.15 font-family serif; quote italic; stars color #f59e0b letter-spacing 2px; author name bold
- Contact form: input/textarea full-width border 1px solid var(--border) border-radius var(--radius-sm) padding 12px 16px background white; focus border-color var(--accent) box-shadow 0 0 0 3px rgba(accent, 0.12); .field-error = red border + small red error text below; .form-success = green band with ✓ icon
- Scroll reveal: .reveal { opacity:0; transform:translateY(28px); transition: opacity 0.65s ease, transform 0.65s ease; } .reveal.visible { opacity:1; transform:translateY(0); }
- Responsive: 3-col → 2-col at 900px → 1-col at 600px for all card grids; nav links collapse to hamburger on mobile; hero stack vertically on mobile

=== JS REQUIREMENTS ===
- Sticky nav: window scroll listener, add/remove .scrolled class on the <nav> element at scrollY > 50
- Mobile hamburger: toggle button shows/hides nav links with a smooth transition; aria-expanded attribute updated
- Scroll reveal: IntersectionObserver({ threshold: 0.12 }) on every .reveal element; add .visible when intersecting
- Stats counter: IntersectionObserver on the stats section → when it enters view, animate each counter from 0 to its target value using requestAnimationFrame over ~1800ms; parse target from a data-target attribute
- Contact form: on submit, iterate required fields; for each empty: add class .error to its parent .form-group, insert/update a <span class="field-error"> message below the input; if all valid → POST simulation: hide form, show <div class="form-success"> with success message
- Smooth scroll: all anchor href="#..." nav links call e.preventDefault() + scrollIntoView({ behavior:'smooth' })

=== ABSOLUTE RULES ===
1) Output ONLY plain HTML, CSS, JS. Zero React, JSX, imports, ES modules, or require().
2) HTML value = body markup only (no <html>/<head>/<body> tags).
3) CSS value = complete CSS, starting with @import for Google Fonts, then :root, then all rules.
4) JS value = complete vanilla JS, no imports/exports.
5) Return ONLY raw JSON — zero markdown fences, zero explanation, no text before or after the JSON object.
6) All business details (name, phone, email, address) MUST appear in the HTML.

Return ONLY this exact JSON shape:
{
  "pageName": "String",
  "html": "String",
  "css": "String",
  "js": "String"
}`;
}

function extractJson(text) {
  const raw = normalize(text);

  if (!raw) {
    throw new Error("AI returned empty output.");
  }

  const cleaned = raw
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const first = cleaned.indexOf("{");
    const last = cleaned.lastIndexOf("}");

    if (first === -1 || last === -1 || first >= last) {
      throw new Error("AI response was not valid JSON.");
    }

    return JSON.parse(cleaned.slice(first, last + 1));
  }
}

function validateOutput(output) {
  if (!output || typeof output !== "object") {
    throw new Error("Generated payload is not a JSON object.");
  }

  const keys = ["pageName", "html", "css", "js"];
  for (const key of keys) {
    if (typeof output[key] !== "string" || !output[key].trim()) {
      throw new Error(`Missing required field: ${key}`);
    }
  }

  if (!/<(section|main|header|footer|form)/i.test(output.html)) {
    throw new Error("Generated HTML does not appear to be a complete page layout.");
  }

  return output;
}

export async function generateWebsiteComponent({
  businessName,
  industry,
  address,
  email,
  phone,
  endpoint = DEFAULT_ENDPOINT,
  model = DEFAULT_MODEL,
  temperature = 0.7,
  timeoutMs = 600000,
  fetchImpl = fetch,
}) {
  if (!normalize(businessName)) {
    throw new Error("Business name is required.");
  }

  if (!normalize(industry)) {
    throw new Error("Industry is required.");
  }

  if (!normalize(address) || !normalize(email) || !normalize(phone)) {
    throw new Error("Address, contact email, and phone are required.");
  }

  if (typeof fetchImpl !== "function") {
    throw new Error("A valid fetch implementation is required.");
  }

  // Get API key from environment variables (for testing)
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  console.log("[DEBUG] VITE_OPENAI_API_KEY exists?", !!apiKey, "starts with sk-?", apiKey?.startsWith("sk-"));
  if (!apiKey) {
    throw new Error("OpenAI API key not found. Add VITE_OPENAI_API_KEY to .env.local");
  }

  const abortController = new AbortController();
  const timeoutHandle = setTimeout(() => abortController.abort(), timeoutMs);

  let response;
  try {
    response = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature,
        messages: [
          {
            role: "system",
            content:
              "You are an elite UI/UX designer and front-end developer. Return ONLY strict JSON with keys pageName, html, css, js. Your website must look like a premium $5,000 agency build — professional Google Fonts typography, CSS custom properties, rich gradients, polished card components, glassmorphism accents, and smooth scroll-reveal animations. No markdown, no explanation, only the JSON object.",
          },
          {
            role: "user",
            content: buildPrompt({ businessName, industry, address, email, phone }),
          },
        ],
      }),
      signal: abortController.signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error(
        `Generation timed out after ${Math.round(timeoutMs / 1000)} seconds. Please try again.`,
      );
    }
    throw error;
  } finally {
    clearTimeout(timeoutHandle);
  }

  if (!response.ok) {
    const details = await response.text();
    throw new Error(
      `AI request failed with ${response.status} ${response.statusText}: ${details}`,
    );
  }

  const json = await response.json();
  const content = json?.choices?.[0]?.message?.content;
  return validateOutput(extractJson(content));
}

export async function refineSiteWithInstruction({
  currentHtml,
  currentCss,
  currentJs,
  instruction,
  endpoint = DEFAULT_ENDPOINT,
  model = DEFAULT_MODEL,
  temperature = 0.7,
  timeoutMs = 600000,
  fetchImpl = fetch,
}) {
  if (!normalize(instruction)) {
    throw new Error("Instruction is required.");
  }

  if (!normalize(currentHtml)) {
    throw new Error("No current site to refine. Generate a site first.");
  }

  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OpenAI API key not found. Add VITE_OPENAI_API_KEY to .env.local");
  }

  const abortController = new AbortController();
  const timeoutHandle = setTimeout(() => abortController.abort(), timeoutMs);

  const refinePrompt = `You are an elite UI/UX designer refining an existing premium website.

Apply this change requested by the client:
"${normalize(instruction)}"

Preserve ALL existing sections, the professional Google Fonts imports, CSS custom properties, animations, scroll-reveal logic, and responsive layouts. Only modify what is directly needed for the requested change. Do NOT simplify or remove any styling.

Current HTML:
${currentHtml}

Current CSS:
${currentCss}

Current JS:
${currentJs}

Rules:
1) Output only plain HTML, CSS, and JS. No React, JSX, imports, or ES modules.
2) Apply ONLY the requested change — keep every existing section intact.
3) Preserve Google Fonts @import, :root CSS variables, animations, and all responsive rules.
4) Return ONLY raw JSON — no markdown fences, no explanation text.

Return ONLY this exact JSON:
{
  "pageName": "String",
  "html": "String",
  "css": "String",
  "js": "String"
}`;

  let response;
  try {
    response = await fetchImpl(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature,
        messages: [
          {
            role: "system",
            content: "You are an elite UI/UX designer. Return ONLY strict JSON with keys pageName, html, css, js. Preserve all professional styling, Google Fonts, CSS custom properties, and animations from the current site. No markdown, no explanation.",
          },
          {
            role: "user",
            content: refinePrompt,
          },
        ],
      }),
      signal: abortController.signal,
    });
  } catch (error) {
    if (error?.name === "AbortError") {
      throw new Error(
        `Refinement timed out after ${Math.round(timeoutMs / 1000)} seconds. Please try again.`,
      );
    }
    throw error;
  } finally {
    clearTimeout(timeoutHandle);
  }

  if (!response.ok) {
    const details = await response.text();
    throw new Error(
      `AI request failed with ${response.status} ${response.statusText}: ${details}`,
    );
  }

  const json = await response.json();
  const content = json?.choices?.[0]?.message?.content;
  return validateOutput(extractJson(content));
}
