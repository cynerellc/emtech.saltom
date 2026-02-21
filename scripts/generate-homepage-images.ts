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
  outputPath: string;      // Final path for bg-removed PNG
  rawOutputPath: string;   // Intermediate path for raw generated image
  type: "category" | "product";
  category?: string;
}

// -------------------------------------------------------------------
// Image generation prompts — deep analysis of each subsection
// -------------------------------------------------------------------

// CATEGORY IMAGES (8) — Representative product shots for each category
// These replace the Lucide icons in "Comprehensive Medical Solutions"
const CATEGORY_IMAGES: ImageJob[] = [
  {
    id: "syringes-and-needles",
    prompt:
      "A single medical disposable syringe 3ml with clear barrel and graduation markings, Luer Lock tip, attached hypodermic needle, realistic medical product photography, centered on pure white background, soft studio lighting, high detail, sharp focus",
    outputPath: "public/images/categories/syringes-and-needles-product.png",
    rawOutputPath: "public/images/categories/raw/syringes-and-needles.jpg",
    type: "category",
  },
  {
    id: "iv-infusion",
    prompt:
      "An IV infusion set with transparent drip chamber, roller clamp, and tubing connected to a small IV fluid bag, medical disposable product, realistic product photography, centered on pure white background, soft studio lighting, sharp focus",
    outputPath: "public/images/categories/iv-infusion-product.png",
    rawOutputPath: "public/images/categories/raw/iv-infusion.jpg",
    type: "category",
  },
  {
    id: "dental-items",
    prompt:
      "Dental instruments including a dental mirror, dental syringe, and dental probe arranged together, stainless steel dental tools, realistic medical product photography, centered on pure white background, soft studio lighting, sharp focus",
    outputPath: "public/images/categories/dental-items-product.png",
    rawOutputPath: "public/images/categories/raw/dental-items.jpg",
    type: "category",
  },
  {
    id: "respiratory-airway",
    prompt:
      "A transparent medical oxygen mask with elastic headband strap and oxygen tubing, adult size respiratory mask, realistic medical product photography, centered on pure white background, soft studio lighting, sharp focus",
    outputPath: "public/images/categories/respiratory-airway-product.png",
    rawOutputPath: "public/images/categories/raw/respiratory-airway.jpg",
    type: "category",
  },
  {
    id: "anesthesia",
    prompt:
      "A medical spinal needle for anesthesia with introducer and clear hub, epidural needle kit, realistic medical product photography, centered on pure white background, soft studio lighting, sharp focus",
    outputPath: "public/images/categories/anesthesia-product.png",
    rawOutputPath: "public/images/categories/raw/anesthesia.jpg",
    type: "category",
  },
  {
    id: "gastroenterology",
    prompt:
      "Medical gastroenterology supplies including a nasogastric feeding tube coiled neatly with connector, medical disposable product, realistic product photography, centered on pure white background, soft studio lighting, sharp focus",
    outputPath: "public/images/categories/gastroenterology-product.png",
    rawOutputPath: "public/images/categories/raw/gastroenterology.jpg",
    type: "category",
  },
  {
    id: "urology",
    prompt:
      "A Foley catheter with inflation balloon and drainage bag connector, silicone urinary catheter, medical disposable product, realistic product photography, centered on pure white background, soft studio lighting, sharp focus",
    outputPath: "public/images/categories/urology-product.png",
    rawOutputPath: "public/images/categories/raw/urology.jpg",
    type: "category",
  },
  {
    id: "gynecology",
    prompt:
      "A disposable gynecological vaginal speculum medical instrument in clear plastic, medical examination device, realistic product photography, centered on pure white background, soft studio lighting, sharp focus",
    outputPath: "public/images/categories/gynecology-product.png",
    rawOutputPath: "public/images/categories/raw/gynecology.jpg",
    type: "category",
  },
];

// PRODUCT IMAGES (16) — Individual featured products
// These are shown in "Top Products Our Clients Trust"

const PRODUCT_IMAGES: ImageJob[] = [
  // === Syringes & Needles ===
  {
    id: "3ml-luer-lock-syringe",
    prompt:
      "A single 3ml medical disposable syringe with Luer Lock tip, clear polypropylene barrel with blue graduation markings, orange rubber piston, no needle attached, realistic medical product photo, centered on pure white background, studio lighting",
    outputPath: "public/images/products/syringes-and-needles/3ml-luer-lock-syringe.png",
    rawOutputPath: "public/images/products/raw/syringes-3ml.jpg",
    type: "product",
    category: "syringes-and-needles",
  },
  {
    id: "5ml-luer-slip-syringe",
    prompt:
      "A single 5ml medical disposable syringe with Luer Slip tip, transparent barrel with bold graduation lines, medical grade polypropylene, no needle, realistic medical product photo, centered on pure white background, studio lighting",
    outputPath: "public/images/products/syringes-and-needles/5ml-luer-slip-syringe.png",
    rawOutputPath: "public/images/products/raw/syringes-5ml.jpg",
    type: "product",
    category: "syringes-and-needles",
  },
  {
    id: "10ml-syringe",
    prompt:
      "A single 10ml medical disposable syringe, large clear barrel with precise graduation markings, Luer Lock connector, medical product photography, centered on pure white background, studio lighting, sharp focus",
    outputPath: "public/images/products/syringes-and-needles/10ml-syringe.png",
    rawOutputPath: "public/images/products/raw/syringes-10ml.jpg",
    type: "product",
    category: "syringes-and-needles",
  },
  {
    id: "hypodermic-needle-21g",
    prompt:
      "A single 21-gauge hypodermic needle with green color-coded plastic hub and stainless steel shaft, medical disposable needle in sterile packaging, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/syringes-and-needles/hypodermic-needle-21g.png",
    rawOutputPath: "public/images/products/raw/needle-21g.jpg",
    type: "product",
    category: "syringes-and-needles",
  },

  // === IV Infusion Products ===
  {
    id: "cathy-iv-cannula-20g",
    prompt:
      "A single IV cannula 20G with pink color-coded hub, transparent flashback chamber, flexible catheter and protective cap, medical IV access device, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/iv-infusion/cathy-iv-cannula-20g.png",
    rawOutputPath: "public/images/products/raw/iv-cannula-20g.jpg",
    type: "product",
    category: "iv-infusion",
  },
  {
    id: "bromed-iv-infusion-set",
    prompt:
      "A complete IV infusion set with spike, drip chamber, roller clamp, long transparent tubing, and Luer Lock connector, gravity-fed medical infusion set, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/iv-infusion/bromed-iv-infusion-set.png",
    rawOutputPath: "public/images/products/raw/iv-infusion-set.jpg",
    type: "product",
    category: "iv-infusion",
  },
  {
    id: "three-way-stopcock",
    prompt:
      "A medical three-way stopcock with Luer Lock ports and blue rotation handle, transparent polycarbonate body, IV line management device, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/iv-infusion/three-way-stopcock.png",
    rawOutputPath: "public/images/products/raw/three-way-stopcock.jpg",
    type: "product",
    category: "iv-infusion",
  },
  {
    id: "cathy-iv-cannula-18g",
    prompt:
      "A single IV cannula 18G with green color-coded hub, transparent flashback chamber, large bore catheter for high-flow fluid administration, medical device, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/iv-infusion/cathy-iv-cannula-18g.png",
    rawOutputPath: "public/images/products/raw/iv-cannula-18g.jpg",
    type: "product",
    category: "iv-infusion",
  },

  // === Dental Items ===
  {
    id: "dental-cartridge-syringe",
    prompt:
      "A dental aspirating cartridge syringe, stainless steel barrel with thumb ring and finger grip, dental anesthesia instrument, realistic medical product photo, centered on pure white background, studio lighting",
    outputPath: "public/images/products/dental-items/dental-cartridge-syringe.png",
    rawOutputPath: "public/images/products/raw/dental-syringe.jpg",
    type: "product",
    category: "dental-items",
  },
  {
    id: "dental-needle-27g",
    prompt:
      "A dental needle 27G short with color-coded pre-threaded hub, ultra-fine stainless steel shaft, sterile dental anesthesia needle, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/dental-items/dental-needle-27g.png",
    rawOutputPath: "public/images/products/raw/dental-needle.jpg",
    type: "product",
    category: "dental-items",
  },
  {
    id: "saliva-ejector",
    prompt:
      "A disposable dental saliva ejector with flexible wire-reinforced transparent tip and soft suction end, dental disposable product, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/dental-items/saliva-ejector.png",
    rawOutputPath: "public/images/products/raw/saliva-ejector.jpg",
    type: "product",
    category: "dental-items",
  },
  {
    id: "dental-cotton-rolls",
    prompt:
      "A small pile of white dental cotton rolls, cylindrical absorbent cotton for dental procedures, dental consumable product, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/dental-items/dental-cotton-rolls.png",
    rawOutputPath: "public/images/products/raw/dental-cotton.jpg",
    type: "product",
    category: "dental-items",
  },

  // === Respiratory / Airway Products ===
  {
    id: "oxygen-mask-adult",
    prompt:
      "An adult medical oxygen mask with transparent body, adjustable aluminum nose clip, elastic headband, and oxygen supply tubing, respiratory product, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/respiratory-airway/oxygen-mask-adult.png",
    rawOutputPath: "public/images/products/raw/oxygen-mask.jpg",
    type: "product",
    category: "respiratory-airway",
  },
  {
    id: "nebulizer-kit",
    prompt:
      "A complete nebulizer kit with medication cup, transparent aerosol mask, and flexible tubing, respiratory therapy device set, medical product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/respiratory-airway/nebulizer-kit.png",
    rawOutputPath: "public/images/products/raw/nebulizer-kit.jpg",
    type: "product",
    category: "respiratory-airway",
  },
  {
    id: "endotracheal-tube",
    prompt:
      "A cuffed endotracheal tube with blue pilot balloon, transparent PVC tube with Murphy eye, airway management device, medical product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/respiratory-airway/endotracheal-tube.png",
    rawOutputPath: "public/images/products/raw/endo-tube.jpg",
    type: "product",
    category: "respiratory-airway",
  },
  {
    id: "suction-catheter",
    prompt:
      "A disposable medical suction catheter with smooth rounded tip, transparent flexible tube, and thumb control valve, airway suction device, product photography, centered on pure white background, studio lighting",
    outputPath: "public/images/products/respiratory-airway/suction-catheter.png",
    rawOutputPath: "public/images/products/raw/suction-catheter.jpg",
    type: "product",
    category: "respiratory-airway",
  },
];

const ALL_JOBS = [...CATEGORY_IMAGES, ...PRODUCT_IMAGES];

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
    // Use model-based endpoint for p-image, version-based for bg remover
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

    // Need to poll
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

  // Step 1: Generate image with prunaai/p-image (or use existing raw)
  let rawImageUrl: string | null = null;

  if (fs.existsSync(job.rawOutputPath)) {
    console.log(`  ${label} Raw exists, skipping generation: ${job.rawOutputPath}`);
    // We need to upload the existing raw to get a URL for bg removal
    // Instead, just regenerate and go straight to bg removal
  }

  console.log(`  ${label} GENERATING: ${job.id}`);
  process.stdout.write(`  Prompt: "${job.prompt.substring(0, 60)}..."\n`);

  rawImageUrl = await callReplicateModel(P_IMAGE_MODEL, {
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

  // Step 2: Remove background with 851-labs/background-remover (version-based endpoint)
  console.log(`  ${label} REMOVING BACKGROUND...`);
  const bgRemovedUrl = await callReplicateVersioned(BG_REMOVER_VERSION, {
    image: rawImageUrl,
    format: "png",
    background_type: "rgba",
    threshold: 0,
  });

  if (!bgRemovedUrl) {
    console.error(`  ${label} FAILED bg removal for ${job.id}`);
    // Still save the raw as fallback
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
  const typeFilter = args.find((a) => a.startsWith("--type="))?.split("=")[1];
  const dryRun = args.includes("--dry-run");
  const skipBgRemoval = args.includes("--skip-bg-removal");

  let jobs = ALL_JOBS;
  if (typeFilter) {
    jobs = ALL_JOBS.filter((j) => j.type === typeFilter);
  }

  console.log(`\n  Saltom Medical — Homepage Image Generation`);
  console.log(`  ==========================================`);
  console.log(`  Model: prunaai/p-image (generation)`);
  console.log(`  Model: 851-labs/background-remover (bg removal)`);
  console.log(`  Total jobs: ${jobs.length}`);
  console.log(`  Categories: ${jobs.filter((j) => j.type === "category").length}`);
  console.log(`  Products:   ${jobs.filter((j) => j.type === "product").length}`);
  if (typeFilter) console.log(`  Filter: ${typeFilter}`);
  if (skipBgRemoval) console.log(`  Background removal: SKIPPED`);
  console.log();

  if (dryRun) {
    console.log("  DRY RUN — listing jobs:\n");
    jobs.forEach((job, i) => {
      const exists = fs.existsSync(job.outputPath) ? "EXISTS" : "MISSING";
      console.log(`  ${String(i + 1).padStart(2)}. [${job.type}] ${job.outputPath} — ${exists}`);
    });
    console.log();
    return;
  }

  // Create directories
  fs.mkdirSync("public/images/categories/raw", { recursive: true });
  fs.mkdirSync("public/images/products/raw", { recursive: true });
  fs.mkdirSync("public/images/products/syringes-and-needles", { recursive: true });
  fs.mkdirSync("public/images/products/iv-infusion", { recursive: true });
  fs.mkdirSync("public/images/products/dental-items", { recursive: true });
  fs.mkdirSync("public/images/products/respiratory-airway", { recursive: true });

  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];

    if (skipBgRemoval) {
      // Generate only, save raw
      if (fs.existsSync(job.rawOutputPath)) {
        console.log(`  [${i + 1}/${jobs.length}] RAW EXISTS: ${job.rawOutputPath}`);
        successCount++;
        continue;
      }

      console.log(`  [${i + 1}/${jobs.length}] GENERATING: ${job.id}`);
      const url = await callReplicateModel(P_IMAGE_MODEL, {
        prompt: job.prompt,
        aspect_ratio: "1:1",
      });

      if (url) {
        const saved = await downloadFile(url, job.rawOutputPath);
        if (saved) {
          console.log(`  SAVED RAW: ${job.rawOutputPath}`);
          successCount++;
        } else {
          failCount++;
        }
      } else {
        failCount++;
      }
    } else {
      const result = await processJob(job, i + 1, jobs.length);
      if (result) successCount++;
      else failCount++;
    }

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
