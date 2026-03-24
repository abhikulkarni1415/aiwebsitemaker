const BACKEND_BASE_URL = String(import.meta.env.VITE_BACKEND_URL || "").trim();

function normalize(value) {
  return String(value || "").trim();
}

function toApiUrl(path) {
  if (!BACKEND_BASE_URL) {
    return path;
  }

  return `${BACKEND_BASE_URL}${path}`;
}

async function requestJson(path, payload) {
  const response = await fetch(toApiUrl(path), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload || {}),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data?.message || `Request failed with status ${response.status}`);
  }

  return data;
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

  const data = await requestJson("/api/ai/generate", {
    businessName,
    industry,
    address,
    email,
    phone,
  });

  return validateOutput(data);
}

export async function refineSiteWithInstruction({
  currentHtml,
  currentCss,
  currentJs,
  instruction,
}) {
  if (!normalize(instruction)) {
    throw new Error("Instruction is required.");
  }

  if (!normalize(currentHtml)) {
    throw new Error("No current site to refine. Generate a site first.");
  }

  const data = await requestJson("/api/ai/refine", {
    currentHtml,
    currentCss,
    currentJs,
    instruction,
  });

  return validateOutput(data);
}
