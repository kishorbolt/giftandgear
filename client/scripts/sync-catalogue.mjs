import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDir = path.resolve(__dirname, '..');
const repoRoot = path.resolve(clientDir, '..');
const publicDir = path.join(clientDir, 'public');
const publicProductsDir = path.join(publicDir, 'products');
const outputTsFile = path.join(clientDir, 'src', 'data', 'catalogue.ts');

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.avif']);
const IGNORED_DIRS = new Set([
  'node_modules',
  '.next',
  '.git',
  'out',
  'client',
  'server',
  'dist',
  'build',
  '.vscode',
  '.gemini',
]);

const TYPO_MAP = {
  ANGLE: 'ANGEL',
  VOLIET: 'VIOLET',
};

const ACRONYMS = new Set(['BMW', 'E30', 'M4', 'GTR', 'GT-R', 'JDM', 'SRT', 'LED', '3D', 'UV']);

const COLOUR_MAP = {
  BLACK: { name: 'Black', hex: '#141414' },
  RED: { name: 'Red', hex: '#DC2626' },
  WHITE: { name: 'White', hex: '#FAFAFA' },
  BLUE: { name: 'Blue', hex: '#2563EB' },
  GREEN: { name: 'Green', hex: '#16A34A' },
  ORANGE: { name: 'Orange', hex: '#EA580C' },
  PURPLE: { name: 'Purple', hex: '#7E22CE' },
  PINK: { name: 'Pink', hex: '#F472B6' },
  VIOLET: { name: 'Violet', hex: '#8B5CF6' },
  YELLOW: { name: 'Yellow', hex: '#EAB308' },
  SILVER: { name: 'Silver', hex: '#CBD5E1' },
  GREY: { name: 'Grey', hex: '#6B7280' },
  GRAY: { name: 'Grey', hex: '#6B7280' },
  GOLD: { name: 'Gold', hex: '#D97706' },
  ROSE: { name: 'Rose', hex: '#FB7185' },
  CYAN: { name: 'Cyan', hex: '#06B6D4' },
  NAVY: { name: 'Navy', hex: '#1E3A8A' },
  MAROON: { name: 'Maroon', hex: '#881337' },
  BROWN: { name: 'Brown', hex: '#78350F' },
  BEIGE: { name: 'Beige', hex: '#D6D3D1' },
};

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeToken(word) {
  const upper = word.toUpperCase();
  return TYPO_MAP[upper] || upper;
}

function formatWords(tokens) {
  return tokens
    .map((token) => {
      const normalized = normalizeToken(token);
      if (ACRONYMS.has(normalized)) return normalized;
      return normalized.charAt(0) + normalized.slice(1).toLowerCase();
    })
    .join(' ');
}

function parsePrice(priceSegment) {
  if (!priceSegment) return 0;
  const cleaned = priceSegment
    .toUpperCase()
    .replace(/RS\.?$|INR|₹/g, '')
    .trim()
    .replace(/O/g, '0')
    .replace(/[^0-9.]/g, '');

  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? Math.round(parsed) : 0;
}

function parseProductFilename(filename, publicUrl) {
  const ext = path.extname(filename);
  const stem = path.basename(filename, ext).trim();

  let titlePart = stem;
  let price = 0;

  const priceMatch = stem.match(/^(.*?)\s*-\s*([0-9O.,]+\s*(?:RS\.?|INR|₹)?)$/i);
  if (priceMatch) {
    titlePart = priceMatch[1].trim();
    price = parsePrice(priceMatch[2]);
  } else {
    const fallbackMatch = stem.match(/^(.*?)\s+([0-9O.,]+\s*(?:RS\.?|INR))$/i);
    if (fallbackMatch) {
      titlePart = fallbackMatch[1].trim();
      price = parsePrice(fallbackMatch[2]);
    }
  }

  titlePart = titlePart.replace(/\s+(?:COLOUR|COLOR)$/i, '').trim();

  const rawTokens = titlePart.split(/\s+/).filter(Boolean);
  const normalizedTokens = rawTokens.map(normalizeToken);

  let colour = null;
  let modelTokens = normalizedTokens;

  if (normalizedTokens.length >= 2) {
    const lastToken = normalizedTokens[normalizedTokens.length - 1];
    if (COLOUR_MAP[lastToken]) {
      colour = COLOUR_MAP[lastToken];
      modelTokens = normalizedTokens.slice(0, -1);
    }
  }

  const displayModel = formatWords(modelTokens);
  const modelKey = slugify(displayModel);

  return {
    filename,
    imageUrl: publicUrl,
    modelKey,
    displayModel,
    colour,
    price,
  };
}

function inferCategory(name) {
  const upper = name.toUpperCase();
  if (upper.includes('FRAME')) return 'Wall Frames';
  if (
    upper.includes('BMW') ||
    upper.includes('DODGE') ||
    upper.includes('CHALLENGER') ||
    upper.includes('SKYLINE') ||
    upper.includes('GTR') ||
    upper.includes('CAR')
  ) {
    return 'Diecast Cars';
  }
  if (upper.includes('DOLL') || upper.includes('TEDDY') || upper.includes('PLUSH')) {
    return 'Dolls & Plush';
  }
  return 'Collectibles & Gifts';
}

function buildDescription(name, category, variantCount) {
  const upper = name.toUpperCase();

  if (upper.includes('BMW M4 FRAME DOOR OPEN')) {
    return {
      shortDescription:
        'Signature collector wall frame featuring an articulated BMW M4 centerpiece mounted on a crisp diagonal M-Power motorsport backdrop.',
      description:
        'Crafted for enthusiasts and architectural interiors alike, the BMW M4 Frame Door Open pairs a precision diecast M4 silhouette with an elevated gallery-grade white shadow-box frame. Designed to stand on a desk or hang effortlessly as a statement wall piece.',
      specs: [
        { label: 'Collection', value: 'Framed Motorsport Art' },
        { label: 'Frame Finish', value: 'Matte Gallery White Shadow Box' },
        { label: 'Edition', value: 'M-Power Diagonal Edition' },
        { label: 'Mounting', value: 'Wall Hook & Tabletop Stand' },
      ],
    };
  }

  if (upper.includes('BMW M4 FRAME')) {
    return {
      shortDescription:
        'Botanical-meets-motorsport 3D shadow-box frame showcasing an emerald BMW M4 with open gull-style doors and classic badge artwork.',
      description:
        'A refined blend of automotive engineering and contemporary wall decor. The BMW M4 Frame sets a detailed metallic-green M4 coupe with open doors inside a crisp white gallery frame accented by botanical linework and authentic M insignia.',
      specs: [
        { label: 'Collection', value: 'Framed Motorsport Art' },
        { label: 'Frame Finish', value: 'Crisp White Gallery Frame' },
        { label: 'Detail', value: 'Open-Door 3D Diecast Centerpiece' },
        { label: 'Mounting', value: 'Ready to Hang or Shelf Display' },
      ],
    };
  }

  if (upper.includes('BMW M4 GREEN')) {
    return {
      shortDescription:
        'High-impact neon-green BMW M4 scale diecast model with detailed kidney grille, carbon roof contrast, and display finish.',
      description:
        'Finished in a striking motorsport neon-green coat with gloss black aerodynamic trim, the BMW M4 Green brings sharp M-series presence to any desk, shelf, or automotive collection. Built with weighty diecast construction and crisp interior detailing.',
      specs: [
        { label: 'Series', value: 'BMW M4 Performance Coupe' },
        { label: 'Material', value: 'Diecast Alloy Body & Rubber Tires' },
        { label: 'Finish', value: 'High-Gloss Signature Green' },
        { label: 'Packaging', value: 'Gift-Ready Collector Presentation' },
      ],
    };
  }

  if (upper.includes('DODGE CHALLENGER')) {
    return {
      shortDescription:
        'Widebody Dodge Challenger SRT scale diecast with functional scissor doors, matte-black hood scoop, and illuminated-style twin headlights.',
      description: `An aggressive American muscle centerpiece featuring widebody fenders, detailed interior cabin, multi-spoke alloy wheels, and dramatic upward-opening doors. Available in ${variantCount} bold factory finishes so you can match your desk aesthetic or gift someone their dream build.`,
      specs: [
        { label: 'Model', value: 'Dodge Challenger SRT Widebody' },
        { label: 'Material', value: 'Heavy Diecast Metal & ABS Trim' },
        { label: 'Features', value: 'Opening Scissor Doors & Rolling Wheels' },
        { label: 'Finishes', value: `${variantCount} Colour Variants` },
      ],
    };
  }

  if (upper.includes('SKYLINE GTR')) {
    return {
      shortDescription:
        'Iconic R34 Skyline GT-R JDM diecast model featuring a vented black carbon-style hood, rear GT wing, and race-spec wheels.',
      description: `A tribute to Japan's most celebrated street legend. The Skyline GTR scale model pairs crisp body lines with a contrasting vented hood, rear aero wing, and detailed bucket seats. Choose from ${variantCount} signature colourways.`,
      specs: [
        { label: 'Model', value: 'Nissan Skyline GT-R (R34 Style)' },
        { label: 'Material', value: 'Diecast Metal Body & Rubber Tires' },
        { label: 'Highlights', value: 'Carbon-Look Hood & GT Rear Wing' },
        { label: 'Finishes', value: `${variantCount} Colour Variants` },
      ],
    };
  }

  if (upper.includes('BMW E30')) {
    return {
      shortDescription:
        'Timeless BMW E30 classic coupe diecast with signature boxy arches, twin round headlights, and rear decklid spoiler.',
      description: `Celebrate golden-era touring car heritage with the BMW E30 collector scale model. Featuring clean period-correct proportions, five-spoke alloy wheels, and a detailed cockpit, offered in ${variantCount} classic finishes.`,
      specs: [
        { label: 'Model', value: 'BMW E30 Classic Coupe' },
        { label: 'Material', value: 'Diecast Alloy & Precision Moulded Trim' },
        { label: 'Details', value: 'Period Grille, Rear Wing & Interior' },
        { label: 'Finishes', value: `${variantCount} Colour Variants` },
      ],
    };
  }

  if (upper.includes('ANGEL DOLL')) {
    return {
      shortDescription:
        'Warm glowing angel figurine night-lamp doll with sculpted feathered wings, golden crown, and gentle ambient illumination.',
      description: `Designed as a serene bedside keepsake and thoughtful gift, the Angel Doll Small casts a soft warm glow from within its sculpted dress and feathered wings. Compact enough for nightstands, study desks, and gift hampers—available in ${variantCount} pastel tones.`,
      specs: [
        { label: 'Category', value: 'Ambient Keepsake & Gift' },
        { label: 'Lighting', value: 'Soft Warm Internal Glow' },
        { label: 'Design', value: 'Gold Crown & Sculpted Angel Wings' },
        { label: 'Finishes', value: `${variantCount} Pastel Variants` },
      ],
    };
  }

  if (upper.includes('CUTE TEDDY WITH RING')) {
    return {
      shortDescription:
        'Keepsake velvet-finish bear cradling a crystal dome eternal rose with a golden ring-presentation turn-key accent.',
      description:
        'Made for unforgettable proposals, anniversaries, and milestone gifting. The Cute Teddy With Ring showcases a sculpted velvet-finish bear holding an eternal preserved rose inside a clear dome, complete with a golden side key accent for presenting a ring or keepsake.',
      specs: [
        { label: 'Occasion', value: 'Anniversaries, Proposals & Luxury Gifting' },
        { label: 'Centerpiece', value: 'Crystal Dome Eternal Rose' },
        { label: 'Accent', value: 'Metallic Gold Presentation Key' },
        { label: 'Presentation', value: 'Display-Ready Collectible Figurine' },
      ],
    };
  }

  return {
    shortDescription: `Curated ${category.toLowerCase()} piece from GIFT AND GEAR, crafted for display and memorable gifting.`,
    description: `${name} is part of the curated GIFT AND GEAR collection, photographed directly from our store inventory with faithful colour finishes and gift-ready presentation.`,
    specs: [
      { label: 'Category', value: category },
      { label: 'Availability', value: 'In Stock' },
    ],
  };
}

function getFeaturedPriority(name, variantCount) {
  const upper = name.toUpperCase();
  if (upper === 'BMW E30') return 1;
  if (upper === 'DODGE CHALLENGER') return 2;
  if (upper === 'SKYLINE GTR') return 3;
  if (upper === 'ANGEL DOLL SMALL') return 4;
  if (upper === 'BMW M4 GREEN') return 5;
  if (upper === 'CUTE TEDDY WITH RING') return 6;
  if (upper === 'BMW M4 FRAME') return 7;
  if (upper === 'BMW M4 FRAME DOOR OPEN') return 8;
  return variantCount > 1 ? 10 : 20;
}

async function walkDirectory(currentDir, results = []) {
  const entries = await fs.readdir(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      await walkDirectory(fullPath, results);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXTENSIONS.has(ext)) {
        results.push({ fullPath, filename: entry.name });
      }
    }
  }
  return results;
}

async function run() {
  await fs.mkdir(publicProductsDir, { recursive: true });
  await fs.mkdir(path.dirname(outputTsFile), { recursive: true });

  // If root holds product images, mirror them cleanly (removing stale filenames in public/products);
  // otherwise scan client/public/products directly.
  const rootImages = await walkDirectory(repoRoot);
  const existingPublicImages = await walkDirectory(publicProductsDir).catch(() => []);

  const rootProductFiles = rootImages.filter((f) => !/\blogo\b/i.test(f.filename));
  const combinedMap = new Map();

  if (rootProductFiles.length > 0) {
    const activeNames = new Set(rootProductFiles.map((f) => f.filename));
    for (const stale of existingPublicImages) {
      if (!activeNames.has(stale.filename)) {
        await fs.unlink(stale.fullPath).catch(() => {});
      }
    }
    for (const file of rootImages) {
      combinedMap.set(file.filename, file);
    }
  } else {
    for (const file of existingPublicImages) {
      combinedMap.set(file.filename, file);
    }
    for (const file of rootImages) {
      combinedMap.set(file.filename, file);
    }
  }

  let brandLogoPublicPath = '/GIFT AND GEAR LOGO.jpeg';
  const productFiles = [];

  for (const file of combinedMap.values()) {
    if (/\blogo\b/i.test(file.filename)) {
      const destLogo = path.join(publicDir, file.filename);
      if (path.resolve(file.fullPath) !== path.resolve(destLogo)) {
        await fs.copyFile(file.fullPath, destLogo);
      }
      brandLogoPublicPath = `/${file.filename}`;
      continue;
    }

    const destProduct = path.join(publicProductsDir, file.filename);
    if (path.resolve(file.fullPath) !== path.resolve(destProduct)) {
      await fs.copyFile(file.fullPath, destProduct);
    }
    productFiles.push({
      filename: file.filename,
      publicUrl: `/products/${file.filename}`,
    });
  }

  const parsedItems = productFiles.map((file) =>
    parseProductFilename(file.filename, file.publicUrl)
  );

  const groups = new Map();
  for (const item of parsedItems) {
    if (!groups.has(item.modelKey)) {
      groups.set(item.modelKey, []);
    }
    groups.get(item.modelKey).push(item);
  }

  const products = [];
  for (const [modelKey, items] of groups.entries()) {
    const isMultiVariantGroup = items.length > 1;
    const singleItem = items[0];

    const productName =
      !isMultiVariantGroup && singleItem.colour
        ? `${singleItem.displayModel} ${singleItem.colour.name}`
        : singleItem.displayModel;

    const slug = slugify(productName);
    const category = inferCategory(productName);

    const variantsMap = new Map();
    for (const item of items) {
      const colorName = item.colour ? item.colour.name : 'Standard';
      const colorHex = item.colour ? item.colour.hex : '#171717';
      const colorSlug = slugify(colorName);

      if (!variantsMap.has(colorSlug)) {
        variantsMap.set(colorSlug, {
          colorName,
          colorSlug,
          colorHex,
          imageUrl: item.imageUrl,
          relativePath: item.filename,
          filename: item.filename,
          price: item.price,
          available: true,
          stock: 12,
        });
      }
    }

    const variants = Array.from(variantsMap.values()).sort((a, b) =>
      a.colorName.localeCompare(b.colorName)
    );
    const firstAvailable = variants.find((v) => v.available) || variants[0];
    const minPrice = Math.min(...variants.map((v) => v.price));
    const maxPrice = Math.max(...variants.map((v) => v.price));
    const content = buildDescription(productName, category, variants.length);

    products.push({
      slug,
      modelKey,
      name: productName,
      category,
      basePrice: firstAvailable.price,
      minPrice,
      maxPrice,
      currency: 'INR',
      hasMultipleVariants: variants.length > 1,
      defaultVariantColor: firstAvailable.colorSlug,
      shortDescription: content.shortDescription,
      description: content.description,
      specs: content.specs,
      variants,
      featuredOrder: getFeaturedPriority(productName, variants.length),
    });
  }

  products.sort((a, b) => {
    if (a.featuredOrder !== b.featuredOrder) return a.featuredOrder - b.featuredOrder;
    return a.name.localeCompare(b.name);
  });

  const categoryCountsMap = new Map();
  for (const p of products) {
    categoryCountsMap.set(p.category, (categoryCountsMap.get(p.category) || 0) + 1);
  }
  const categories = [
    { name: 'All', count: products.length },
    ...Array.from(categoryCountsMap.entries()).map(([name, count]) => ({ name, count })),
  ];

  const fileBanner = `// Auto-generated from local product assets by scripts/sync-catalogue.mjs\n// Do not hardcode product variants manually.\n\nimport { CategoryCount, Product } from '@/types/product';\n\nexport const BRAND_LOGO_PATH = ${JSON.stringify(brandLogoPublicPath)};\n\nexport const PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const CATEGORIES: CategoryCount[] = ${JSON.stringify(categories, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return PRODUCTS.find((p) => p.slug === slug);\n}\n\nexport function getRelatedProducts(slug: string, limit = 4): Product[] {\n  const current = getProductBySlug(slug);\n  if (!current) return PRODUCTS.slice(0, limit);\n  return PRODUCTS.filter((p) => p.slug !== slug)\n    .sort((a, b) => {\n      const sameCatA = a.category === current.category ? 0 : 1;\n      const sameCatB = b.category === current.category ? 0 : 1;\n      if (sameCatA !== sameCatB) return sameCatA - sameCatB;\n      return a.featuredOrder - b.featuredOrder;\n    })\n    .slice(0, limit);\n}\n`;

  await fs.writeFile(outputTsFile, fileBanner, 'utf8');
  console.log(
    `[Catalogue Sync] Copied ${productFiles.length} product images + logo (${brandLogoPublicPath}) into client/public and generated ${products.length} grouped products.`
  );
}

run();
