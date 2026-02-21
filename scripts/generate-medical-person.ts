import * as fs from "fs";
import * as path from "path";

// Load .env
function loadEnv() {
  const envPath = path.resolve(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf-8").split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnv();

const REPLICATE_API_TOKEN =
  process.env.REPLICATE_API_TOKEN || process.env.REPLICATE_API_KEY;

if (!REPLICATE_API_TOKEN) {
  console.error("Error: REPLICATE_API_TOKEN or REPLICATE_API_KEY not set in .env");
  process.exit(1);
}

// -------------------------------------------------------------------
// Constants
// -------------------------------------------------------------------

const P_IMAGE_MODEL = "prunaai/p-image";
const BG_REMOVER_VERSION = "a029dff38972b5fda4ec5d75d7d1cd25aeff621d2cf4946a41055d7db66b80bc";

const RAW_OUTPUT_PATH = "public/images/home/raw/medical-person-cutout.jpg";
const FINAL_OUTPUT_PATH = "public/images/home/medical-person-cutout.png";

const PROMPT =
  "Professional female doctor in white lab coat standing confidently, stethoscope around neck, arms crossed, three-quarter body shot from waist up, clean modern clinical appearance, warm natural skin tones, soft directional studio lighting from the left, neutral confident expression, high-end editorial medical photography, shot on pure white background, sharp focus, 8k resolution";

// -------------------------------------------------------------------
// Replicate API helpers
// -------------------------------------------------------------------

async function callReplicateModel(
  model: string,
  input: Record<string, unknown>
): Promise<string | null> {
  try {
    const url = `https://api.replicate.com/v1/models/${model}/predictions`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${REPLICATE_API_TOKEN}`,
        "Content-Type": "application/json",
        Prefer: "wait",
      },
      body: JSON.stringify({ input }),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`  API error ${response.status}: ${text.slice(0, 300)}`);
      return null;
    }

    const prediction = await response.json();

    if (prediction.status === "succeeded") {
      const output = prediction.output;
      if (typeof output === "string") return output;
      if (Array.isArray(output) && output.length > 0) return output[0];
    }

    if (prediction.id) {
      return await pollPrediction(prediction.id);
    }

    console.error("  No prediction ID returned");
    return null;
  } catch (error) {
    console.error("  Error calling model:", error);
    return null;
  }
}

async function callReplicateVersioned(
  version: string,
  input: Record<string, unknown>
): Promise<string | null> {
  try {
    const url = "https://api.replicate.com/v1/predictions";
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${REPLICATE_API_TOKEN}`,
        "Content-Type": "application/json",
        Prefer: "wait",
      },
      body: JSON.stringify({ version, input }),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`  API error ${response.status}: ${text.slice(0, 300)}`);
      return null;
    }

    const prediction = await response.json();

    if (prediction.status === "succeeded") {
      const output = prediction.output;
      if (typeof output === "string") return output;
      if (Array.isArray(output) && output.length > 0) return output[0];
    }

    if (prediction.id) {
      return await pollPrediction(prediction.id);
    }

    console.error("  No prediction ID returned");
    return null;
  } catch (error) {
    console.error("  Error calling versioned model:", error);
    return null;
  }
}

async function pollPrediction(id: string): Promise<string | null> {
  for (let i = 0; i < 120; i++) {
    try {
      const response = await fetch(
        `https://api.replicate.com/v1/predictions/${id}`,
        { headers: { Authorization: `Bearer ${REPLICATE_API_TOKEN}` } }
      );
      const prediction = await response.json();

      if (prediction.status === "succeeded") {
        const output = prediction.output;
        if (typeof output === "string") return output;
        if (Array.isArray(output) && output.length > 0) return output[0];
        return null;
      }

      if (prediction.status === "failed" || prediction.status === "canceled") {
        console.error(`  Prediction ${prediction.status}: ${prediction.error || "unknown"}`);
        return null;
      }

      if (i > 0 && i % 5 === 0) process.stdout.write(".");
      await new Promise((r) => setTimeout(r, 2000));
    } catch {
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  console.error("  Timed out");
  return null;
}

async function downloadFile(url: string, outputPath: string): Promise<boolean> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`  Download failed: ${response.status}`);
      return false;
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    const dir = path.dirname(outputPath);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(outputPath, buffer);
    return true;
  } catch (error) {
    console.error(`  Download error:`, error);
    return false;
  }
}

// -------------------------------------------------------------------
// Main
// -------------------------------------------------------------------

async function main() {
  console.log(`\n  Medical Person Cutout — Image Generation`);
  console.log(`  =========================================`);
  console.log(`  Model: ${P_IMAGE_MODEL} (generation)`);
  console.log(`  Model: 851-labs/background-remover (bg removal)`);
  console.log();

  // Skip if final output already exists
  if (fs.existsSync(FINAL_OUTPUT_PATH)) {
    console.log(`  EXISTS: ${FINAL_OUTPUT_PATH}`);
    console.log(`  Delete the file to regenerate.`);
    return;
  }

  // Create directories
  fs.mkdirSync(path.dirname(RAW_OUTPUT_PATH), { recursive: true });
  fs.mkdirSync(path.dirname(FINAL_OUTPUT_PATH), { recursive: true });

  // Step 1: Generate image
  console.log(`  GENERATING image...`);
  console.log(`  Prompt: "${PROMPT.substring(0, 80)}..."`);

  const rawImageUrl = await callReplicateModel(P_IMAGE_MODEL, {
    prompt: PROMPT,
    aspect_ratio: "3:4",
  });

  if (!rawImageUrl) {
    console.error(`  FAILED: Image generation returned no URL`);
    process.exit(1);
  }

  // Save raw image
  const rawSaved = await downloadFile(rawImageUrl, RAW_OUTPUT_PATH);
  if (rawSaved) {
    console.log(`  Raw saved: ${RAW_OUTPUT_PATH}`);
  }

  // Step 2: Remove background
  console.log(`  REMOVING BACKGROUND...`);
  const bgRemovedUrl = await callReplicateVersioned(BG_REMOVER_VERSION, {
    image: rawImageUrl,
    format: "png",
    background_type: "rgba",
    threshold: 0,
  });

  if (!bgRemovedUrl) {
    console.error(`  FAILED: Background removal returned no URL`);
    process.exit(1);
  }

  // Step 3: Download final PNG
  const saved = await downloadFile(bgRemovedUrl, FINAL_OUTPUT_PATH);

  if (saved) {
    console.log(`  SAVED: ${FINAL_OUTPUT_PATH}`);
    console.log(`\n  Done!`);
  } else {
    console.error(`  FAILED: Could not download final image`);
    process.exit(1);
  }
}

main().catch(console.error);
