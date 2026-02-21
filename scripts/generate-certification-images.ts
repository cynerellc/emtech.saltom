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
// Types
// -------------------------------------------------------------------

interface ImageJob {
  id: string;
  prompt: string;
  outputPath: string;
  rawOutputPath: string;
}

// -------------------------------------------------------------------
// Certification seal prompts
// -------------------------------------------------------------------

const CERTIFICATION_IMAGES: ImageJob[] = [
  {
    id: "iso-9001",
    prompt:
      "A professional golden circular certification seal with laurel wreath border, embossed text ISO 9001, quality management badge, metallic gold finish, elegant engraved details, centered on pure white background, 3D render, studio lighting, sharp focus",
    outputPath: "public/images/about/certifications/iso-9001.png",
    rawOutputPath: "public/images/about/certifications/raw/iso-9001.jpg",
  },
  {
    id: "iso-13485",
    prompt:
      "A professional silver and blue circular medical certification badge with caduceus medical symbol, embossed text ISO 13485, medical device quality seal, metallic silver-blue finish, elegant engraved details, centered on pure white background, 3D render, studio lighting, sharp focus",
    outputPath: "public/images/about/certifications/iso-13485.png",
    rawOutputPath: "public/images/about/certifications/raw/iso-13485.jpg",
  },
  {
    id: "fda-registered",
    prompt:
      "A professional shield-shaped government approval badge with stars and stripes motif, embossed text FDA Registered, navy blue and silver metallic finish, official regulatory seal design, centered on pure white background, 3D render, studio lighting, sharp focus",
    outputPath: "public/images/about/certifications/fda-registered.png",
    rawOutputPath: "public/images/about/certifications/raw/fda-registered.jpg",
  },
  {
    id: "eu-compliant",
    prompt:
      "A professional circular certification badge with European Union stars in a circle border, CE marking in center, blue and gold metallic finish, official EU compliance seal, centered on pure white background, 3D render, studio lighting, sharp focus",
    outputPath: "public/images/about/certifications/eu-compliant.png",
    rawOutputPath: "public/images/about/certifications/raw/eu-compliant.jpg",
  },
  {
    id: "moh-uae",
    prompt:
      "A professional government seal badge with Arabic-inspired geometric patterns and Islamic star motifs, green and gold metallic finish, Ministry of Health UAE official approval seal, ornate border design, centered on pure white background, 3D render, studio lighting, sharp focus",
    outputPath: "public/images/about/certifications/moh-uae.png",
    rawOutputPath: "public/images/about/certifications/raw/moh-uae.jpg",
  },
];

// -------------------------------------------------------------------
// Replicate API helpers
// -------------------------------------------------------------------

const P_IMAGE_MODEL = "prunaai/p-image";
const BG_REMOVER_VERSION = "a029dff38972b5fda4ec5d75d7d1cd25aeff621d2cf4946a41055d7db66b80bc";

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
// Pipeline: Generate → Remove BG → Save
// -------------------------------------------------------------------

async function processJob(
  job: ImageJob,
  index: number,
  total: number
): Promise<boolean> {
  const label = `[${index}/${total}]`;

  // Skip if final output already exists
  if (fs.existsSync(job.outputPath)) {
    console.log(`  ${label} EXISTS: ${job.outputPath}`);
    return true;
  }

  // Step 1: Generate image with prunaai/p-image
  console.log(`  ${label} GENERATING: ${job.id}`);
  process.stdout.write(`  Prompt: "${job.prompt.substring(0, 60)}..."\n`);

  const rawImageUrl = await callReplicateModel(P_IMAGE_MODEL, {
    prompt: job.prompt,
    aspect_ratio: "1:1",
  });

  if (!rawImageUrl) {
    console.error(`  ${label} FAILED generation for ${job.id}`);
    return false;
  }

  // Save raw image
  const rawDir = path.dirname(job.rawOutputPath);
  fs.mkdirSync(rawDir, { recursive: true });
  const rawSaved = await downloadFile(rawImageUrl, job.rawOutputPath);
  if (rawSaved) {
    console.log(`  ${label} Raw saved: ${job.rawOutputPath}`);
  }

  // Step 2: Remove background
  console.log(`  ${label} REMOVING BACKGROUND...`);
  const bgRemovedUrl = await callReplicateVersioned(BG_REMOVER_VERSION, {
    image: rawImageUrl,
    format: "png",
    background_type: "rgba",
    threshold: 0,
  });

  if (!bgRemovedUrl) {
    console.error(`  ${label} FAILED bg removal for ${job.id}`);
    return false;
  }

  // Step 3: Download final PNG
  const outDir = path.dirname(job.outputPath);
  fs.mkdirSync(outDir, { recursive: true });
  const saved = await downloadFile(bgRemovedUrl, job.outputPath);

  if (saved) {
    console.log(`  ${label} SAVED: ${job.outputPath}`);
    return true;
  }

  return false;
}

// -------------------------------------------------------------------
// Main
// -------------------------------------------------------------------

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");

  const jobs = CERTIFICATION_IMAGES;

  console.log(`\n  Saltom Medical — Certification Image Generation`);
  console.log(`  ================================================`);
  console.log(`  Model: prunaai/p-image (generation)`);
  console.log(`  Model: 851-labs/background-remover (bg removal)`);
  console.log(`  Total jobs: ${jobs.length}`);
  console.log();

  if (dryRun) {
    console.log("  DRY RUN — listing jobs:\n");
    jobs.forEach((job, i) => {
      const exists = fs.existsSync(job.outputPath) ? "EXISTS" : "MISSING";
      console.log(`  ${String(i + 1).padStart(2)}. ${job.id} → ${job.outputPath} — ${exists}`);
    });
    console.log();
    return;
  }

  // Create directories
  fs.mkdirSync("public/images/about/certifications/raw", { recursive: true });

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];
    const result = await processJob(job, i + 1, jobs.length);
    if (result) successCount++;
    else failCount++;

    // Brief pause between API calls
    if (i < jobs.length - 1) {
      await new Promise((r) => setTimeout(r, 300));
    }
  }

  console.log(`\n  ========== RESULTS ==========`);
  console.log(`  Succeeded: ${successCount}`);
  console.log(`  Failed:    ${failCount}`);
  console.log(`  Total:     ${jobs.length}`);
  console.log();
}

main().catch(console.error);
