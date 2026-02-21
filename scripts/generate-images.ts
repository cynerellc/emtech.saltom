import * as fs from "fs";
import * as path from "path";

// Load .env file manually (no dotenv dependency needed)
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

// Support both env variable names
const REPLICATE_API_TOKEN =
  process.env.REPLICATE_API_TOKEN || process.env.REPLICATE_API_KEY;

if (!REPLICATE_API_TOKEN) {
  console.error(
    "Error: REPLICATE_API_TOKEN or REPLICATE_API_KEY not set in .env"
  );
  process.exit(1);
}

// -------------------------------------------------------------------
// Types & config
// -------------------------------------------------------------------

interface ImageConfig {
  prompt: string;
  outputPath: string;
  model: "nano-banana" | "nano-banana-pro";
  page: "about" | "home" | "products" | "contact" | "shared";
  aspectRatio?: string;
}

const MODEL_IDS: Record<string, string> = {
  "nano-banana": "google/nano-banana",
  "nano-banana-pro": "google/nano-banana-pro",
};

let nanoBananaCount = 0;
let nanoBananaProCount = 0;
const MAX_NANO_BANANA = 20;
const MAX_NANO_BANANA_PRO = 10;

// -------------------------------------------------------------------
// All images — ordered by priority (about page first)
// -------------------------------------------------------------------

const IMAGES: ImageConfig[] = [
  // =============================================
  // ABOUT PAGE (priority — user's current focus)
  // =============================================

  // About hero — used by AboutHero + AboutCTA
  {
    prompt:
      "Professional medical team in white coats walking through modern hospital corridor, diverse group of healthcare professionals, bright clinical environment, cinematic lighting, editorial photography, 8k",
    outputPath: "public/images/hero/about-hero.jpg",
    model: "nano-banana-pro",
    page: "about",
  },

  // Warehouse — used by CompanyStory + Infrastructure
  {
    prompt:
      "Modern medical equipment warehouse interior, organized steel shelving with labeled boxes of medical supplies, clean concrete floor, LED overhead lighting, temperature controlled industrial space, professional photography",
    outputPath: "public/images/about/warehouse.jpg",
    model: "nano-banana-pro",
    page: "about",
  },

  // Office — used by CompanyStory
  {
    prompt:
      "Modern corporate office building exterior in Middle East, glass and concrete architecture, palm trees, Ajman UAE commercial district, golden hour sunlight, architectural photography",
    outputPath: "public/images/about/office.jpg",
    model: "nano-banana-pro",
    page: "about",
  },

  // Team portraits
  {
    prompt:
      "Professional portrait of middle-aged Middle Eastern businessman in navy blue suit and tie, corporate headshot, warm smile, soft gray studio background, professional studio lighting, sharp focus",
    outputPath: "public/images/about/team-1.jpg",
    model: "nano-banana-pro",
    page: "about",
    aspectRatio: "1:1",
  },
  {
    prompt:
      "Professional portrait of Middle Eastern businesswoman wearing elegant blazer, corporate headshot, confident expression, soft gray studio background, studio lighting, sharp focus",
    outputPath: "public/images/about/team-2.jpg",
    model: "nano-banana-pro",
    page: "about",
    aspectRatio: "1:1",
  },
  {
    prompt:
      "Professional portrait of South Asian businessman in charcoal business suit, corporate headshot, approachable smile, soft gray studio background, studio lighting, sharp focus",
    outputPath: "public/images/about/team-3.jpg",
    model: "nano-banana-pro",
    page: "about",
    aspectRatio: "1:1",
  },
  {
    prompt:
      "Professional portrait of Middle Eastern businesswoman in formal corporate attire with hijab, corporate headshot, warm expression, soft gray studio background, studio lighting, sharp focus",
    outputPath: "public/images/about/team-4.jpg",
    model: "nano-banana-pro",
    page: "about",
    aspectRatio: "1:1",
  },

  // =============================================
  // HOME PAGE
  // =============================================

  {
    prompt:
      "Modern hospital corridor with floor-to-ceiling windows, pristine white walls, medical equipment along the sides, natural light flooding in, wide angle architectural photography, ultra clean, 8k",
    outputPath: "public/images/hero/home-hero.jpg",
    model: "nano-banana-pro",
    page: "home",
  },

  // About preview on homepage
  {
    prompt:
      "Medical warehouse manager in white coat inspecting organized shelves of medical supplies, clean modern facility, professional corporate photography",
    outputPath: "public/images/about/about-preview.jpg",
    model: "nano-banana",
    page: "home",
  },

  // CTA banner background
  {
    prompt:
      "Clean medical workspace overhead view, stethoscope on white desk next to medical forms and laptop, modern healthcare office, flat lay photography, soft shadows",
    outputPath: "public/images/hero/cta-banner.jpg",
    model: "nano-banana",
    page: "home",
  },

  // =============================================
  // PRODUCTS PAGE
  // =============================================

  {
    prompt:
      "Aerial view of modern medical supply warehouse interior, neatly organized rows of shelving filled with medical product boxes, temperature controlled facility, industrial overhead LED lighting, wide angle",
    outputPath: "public/images/hero/products-hero.jpg",
    model: "nano-banana-pro",
    page: "products",
  },

  // =============================================
  // CONTACT PAGE
  // =============================================

  {
    prompt:
      "Modern medical office reception with clean minimalist design, white reception desk, glass partitions, professional healthcare reception environment, warm lighting",
    outputPath: "public/images/hero/contact-hero.jpg",
    model: "nano-banana-pro",
    page: "contact",
  },

  // =============================================
  // CATEGORY IMAGES (nano-banana)
  // =============================================

  {
    prompt:
      "Medical syringes and hypodermic needles arranged on sterile white surface, various sizes, medical disposables product photography, clean studio lighting",
    outputPath: "public/images/categories/syringes-and-needles.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "IV infusion set with transparent IV bag, tubing and drip chamber, medical product on white background, clinical product photography",
    outputPath: "public/images/categories/iv-infusion.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Dental instruments and disposable supplies arranged on stainless steel tray, mirror probe scaler, professional dental equipment photography",
    outputPath: "public/images/categories/dental-items.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Respiratory equipment including oxygen mask, nebulizer set and airway tube, medical products on white background, studio product photography",
    outputPath: "public/images/categories/respiratory-airway.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Anesthesia spinal needle kit and epidural set, medical anesthesia products arranged on sterile drape, professional medical photography",
    outputPath: "public/images/categories/anesthesia.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Surgical stainless steel instruments, scissors forceps and clamps arranged on surgical tray, sterile operating instruments, studio shot",
    outputPath: "public/images/categories/stainless-steel-instruments.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Wound care supplies, sterile gauze pads adhesive bandages and medical tape arranged on white surface, medical dressing products",
    outputPath: "public/images/categories/wound-care-dressing.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Medical autoclave sterilization machine in hospital CSSD department, sterilization pouches and indicator strips, clinical equipment",
    outputPath: "public/images/categories/sterilization-cssd.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Surgical instruments and disposable surgical drapes laid out for operation, scalpel blades retractors, operating theatre products",
    outputPath: "public/images/categories/surgery-products.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Surgical sutures of various types and sizes with curved needles, absorbable and non-absorbable suture materials on white background",
    outputPath: "public/images/categories/sutures.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Orthopedic knee brace wrist support and ankle wrap, rehabilitation and orthopedic support products, medical product photography",
    outputPath: "public/images/categories/orthopaedic.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Patient monitoring equipment, ECG machine with electrodes and pulse oximeter, diagnostic medical devices on white background",
    outputPath: "public/images/categories/diagnostics.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Laboratory test tubes, specimen containers and vacutainer tubes in a rack, clinical laboratory consumables, medical lab photography",
    outputPath: "public/images/categories/laboratory.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Open first aid kit showing organized contents, bandages antiseptic emergency supplies, professional first aid equipment photography",
    outputPath: "public/images/categories/first-aid.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Hospital bed with adjustable backrest and IV stand, medical examination couch, hospital room furniture on white background",
    outputPath: "public/images/categories/medical-furniture.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Personal protective equipment for healthcare, surgical masks N95 respirator nitrile gloves face shield, PPE products arranged neatly",
    outputPath: "public/images/categories/ppe-protective.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Gastroenterology medical equipment, endoscopy accessories and GI tract supplies, medical devices on clinical background",
    outputPath: "public/images/categories/gastroenterology.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Urology catheters and urinary drainage products, Foley catheter and urine collection bag, medical products on white background",
    outputPath: "public/images/categories/urology.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Gynecology medical instruments and disposables, speculum and examination supplies, clinical medical product photography",
    outputPath: "public/images/categories/gynecology.jpg",
    model: "nano-banana",
    page: "products",
  },
  {
    prompt:
      "Medical equipment including infusion pump, suction machine and examination lamp, hospital medical devices, clinical photography",
    outputPath: "public/images/categories/medical-equipment.jpg",
    model: "nano-banana",
    page: "products",
  },
];

// -------------------------------------------------------------------
// API functions
// -------------------------------------------------------------------

async function createPrediction(
  model: string,
  prompt: string,
  aspectRatio: string
): Promise<string | null> {
  try {
    // Use model-specific endpoint: /v1/models/{owner}/{name}/predictions
    const url = `https://api.replicate.com/v1/models/${model}/predictions`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${REPLICATE_API_TOKEN}`,
        "Content-Type": "application/json",
        Prefer: "wait",
      },
      body: JSON.stringify({
        input: {
          prompt,
          aspect_ratio: aspectRatio,
          output_format: "jpg",
        },
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      console.error(`  API error ${response.status}: ${text.slice(0, 200)}`);
      return null;
    }

    const prediction = await response.json();

    // With "Prefer: wait", the response may already contain the output
    if (prediction.status === "succeeded") {
      const output = prediction.output;
      if (typeof output === "string") return `DONE:${output}`;
      if (Array.isArray(output) && output.length > 0) return `DONE:${output[0]}`;
    }

    return prediction.id;
  } catch (error) {
    console.error("  Error creating prediction:", error);
    return null;
  }
}

async function waitForPrediction(id: string): Promise<string | null> {
  const maxAttempts = 120;
  for (let i = 0; i < maxAttempts; i++) {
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

      if (
        prediction.status === "failed" ||
        prediction.status === "canceled"
      ) {
        console.error(
          `  Prediction ${prediction.status}: ${prediction.error || "unknown error"}`
        );
        return null;
      }

      // Show progress dot every 10 seconds
      if (i > 0 && i % 5 === 0) process.stdout.write(".");

      await new Promise((r) => setTimeout(r, 2000));
    } catch (error) {
      console.error("  Error polling:", error);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
  console.error(`  Prediction timed out after ${maxAttempts * 2}s`);
  return null;
}

async function downloadImage(
  url: string,
  outputPath: string
): Promise<boolean> {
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
// Image generation
// -------------------------------------------------------------------

async function generateImage(
  config: ImageConfig,
  index: number,
  total: number
): Promise<boolean> {
  // Check model limits
  if (
    config.model === "nano-banana" &&
    nanoBananaCount >= MAX_NANO_BANANA
  ) {
    console.log(
      `  [${index}/${total}] SKIP (nano-banana limit): ${config.outputPath}`
    );
    return false;
  }
  if (
    config.model === "nano-banana-pro" &&
    nanoBananaProCount >= MAX_NANO_BANANA_PRO
  ) {
    console.log(
      `  [${index}/${total}] SKIP (nano-banana-pro limit): ${config.outputPath}`
    );
    return false;
  }

  // Skip if already exists
  if (fs.existsSync(config.outputPath)) {
    console.log(
      `  [${index}/${total}] EXISTS: ${config.outputPath}`
    );
    return true;
  }

  const modelId = MODEL_IDS[config.model];
  const aspectRatio = config.aspectRatio || "16:9";
  console.log(
    `  [${index}/${total}] GENERATING [${config.model}] ${config.outputPath}`
  );

  // Increment counter before calling API
  if (config.model === "nano-banana") nanoBananaCount++;
  else nanoBananaProCount++;

  const result = await createPrediction(modelId, config.prompt, aspectRatio);
  if (!result) return false;

  let imageUrl: string | null;
  if (result.startsWith("DONE:")) {
    // Synchronous completion via "Prefer: wait"
    imageUrl = result.slice(5);
    console.log("  Completed synchronously");
  } else {
    process.stdout.write("  Waiting");
    imageUrl = await waitForPrediction(result);
    console.log(); // newline after dots
  }
  if (!imageUrl) return false;

  const success = await downloadImage(imageUrl, config.outputPath);
  if (success) {
    console.log(`  SAVED: ${config.outputPath}`);
  }
  return success;
}

// -------------------------------------------------------------------
// Main
// -------------------------------------------------------------------

async function main() {
  // Parse CLI args
  const args = process.argv.slice(2);
  const pageFilter = args.find((a) => a.startsWith("--page="))?.split("=")[1];
  const dryRun = args.includes("--dry-run");

  let images = IMAGES;
  if (pageFilter) {
    images = IMAGES.filter((img) => img.page === pageFilter);
  }

  const proImages = images.filter((i) => i.model === "nano-banana-pro");
  const stdImages = images.filter((i) => i.model === "nano-banana");

  console.log(`\n  Saltom Medical — Image Generation`);
  console.log(`  ==================================`);
  if (pageFilter) console.log(`  Page filter: ${pageFilter}`);
  console.log(`  Total images: ${images.length}`);
  console.log(`  nano-banana-pro: ${proImages.length} (limit ${MAX_NANO_BANANA_PRO})`);
  console.log(`  nano-banana:     ${stdImages.length} (limit ${MAX_NANO_BANANA})`);
  console.log();

  if (dryRun) {
    console.log("  DRY RUN — listing images:\n");
    images.forEach((img, i) => {
      const exists = fs.existsSync(img.outputPath) ? "EXISTS" : "MISSING";
      console.log(
        `  ${String(i + 1).padStart(2)}. [${img.model}] ${img.outputPath} — ${exists}`
      );
    });
    console.log();
    return;
  }

  let successCount = 0;
  let failCount = 0;
  let skipCount = 0;

  // Process sequentially for reliable rate limiting
  for (let i = 0; i < images.length; i++) {
    const result = await generateImage(images[i], i + 1, images.length);
    if (result) {
      if (fs.existsSync(images[i].outputPath)) successCount++;
    } else {
      if (
        (images[i].model === "nano-banana" &&
          nanoBananaCount > MAX_NANO_BANANA) ||
        (images[i].model === "nano-banana-pro" &&
          nanoBananaProCount > MAX_NANO_BANANA_PRO)
      ) {
        skipCount++;
      } else {
        failCount++;
      }
    }

    // Brief pause between requests
    if (i < images.length - 1) {
      await new Promise((r) => setTimeout(r, 500));
    }
  }

  console.log(`\n  ========== RESULTS ==========`);
  console.log(`  Succeeded: ${successCount}`);
  console.log(`  Failed:    ${failCount}`);
  console.log(`  Skipped:   ${skipCount}`);
  console.log(`  nano-banana-pro used: ${nanoBananaProCount}/${MAX_NANO_BANANA_PRO}`);
  console.log(`  nano-banana used:     ${nanoBananaCount}/${MAX_NANO_BANANA}`);
  console.log();
}

main().catch(console.error);
