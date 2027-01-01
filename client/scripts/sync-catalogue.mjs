import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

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
  VOILET: 'VIOLET',
  TREMDING: 'TRENDING',
  BOTTEL: 'BOTTLE',
  BUDHA: 'BUDDHA',
  PREMIUIM: 'PREMIUM',
};

const ACRONYMS = new Set([
  'BMW',
  'E30',
  'M4',
  'GTR',
  'GT-R',
  'JDM',
  'SRT',
  'LED',
  '3D',
  'UV',
  'RC',
  'CCA',
  'F1',
  'R34',
  'MK4',
  'XUV',
  'GT3',
  'RS',
  'GT',
]);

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
  SANDAL: { name: 'Sandal', hex: '#E6C79C' },
};

// Explicit visual metadata for multi-price or dual-tone items whose filenames omit colour
const SPECIAL_VARIANT_OVERRIDES = {
  'MUSTANG DRIFT RC CAR - 1599RS.png': {
    colour: { name: 'Blue', hex: '#2563EB' },
    groupKey: 'mustang-drift-rc-car',
    displayModel: 'Mustang Drift RC Car',
  },
  'MUSTANG DRIFT RC CAR - 1800RS.png': {
    colour: { name: 'Purple Phantom', hex: '#7E22CE' },
    groupKey: 'mustang-drift-rc-car',
    displayModel: 'Mustang Drift RC Car',
  },
  'BMW E30 BLACK - 1800RS.png': {
    colour: { name: 'Black', hex: '#141414' },
    groupKey: 'bmw-e30-collector',
    displayModel: 'BMW E30 Collector',
  },
  'BMW M4 GREEN - 1599RS.png': {
    colour: { name: 'Green', hex: '#16A34A' },
    groupKey: 'bmw-m4-green',
    displayModel: 'BMW M4 Green',
  },
  'BMW M4 BLUE - 1800RS.png': {
    colour: { name: 'Blue', hex: '#2563EB' },
    groupKey: 'bmw-m4-gt-edition',
    displayModel: 'BMW M4 GT Edition',
  },
  'BUDGET METAL CARS - 199RS.png': {
    colour: { name: 'Yellow', hex: '#EAB308' },
    groupKey: 'budget-metal-cars',
    displayModel: 'Budget Metal Cars',
  },
  'BUDHA - 270 RS.png': {
    colour: { name: 'Red & Gold', hex: '#DC2626' },
    groupKey: 'buddha',
    displayModel: 'Buddha',
  },
  'DEFENDER BOTH BLACK AND GREEN - 999 RS.png': {
    colour: { name: 'Black & Green', hex: '#1F2937' },
    groupKey: 'defender',
    displayModel: 'Defender',
  },
  'DODGE CHALLENGER BLACK - 850RS.png': {
    colour: { name: 'Black', hex: '#141414' },
    groupKey: 'dodge-challenger-srt',
    displayModel: 'Dodge Challenger SRT',
  },
  'DODGE CHALLENGER RED - 850RS.png': {
    colour: { name: 'Red', hex: '#DC2626' },
    groupKey: 'dodge-challenger-srt',
    displayModel: 'Dodge Challenger SRT',
  },
  'Bmw M4 DRIFT RC Car black - 1700rs.png': {
    colour: { name: 'Black', hex: '#141414' },
    groupKey: 'bmw-m4-drift-rc-car',
    displayModel: 'BMW M4 DRIFT RC Car',
  },
  'Bmw M4 DRIFT RC Car white - 1700rs.png': {
    colour: { name: 'White', hex: '#FAFAFA' },
    groupKey: 'bmw-m4-drift-rc-car',
    displayModel: 'BMW M4 DRIFT RC Car',
  },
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

async function readImageDimensions(filePath) {
  try {
    const meta = await sharp(filePath).metadata();
    if (meta.width && meta.height) {
      return { width: meta.width, height: meta.height };
    }
  } catch {
    // Fallback to binary header parsing below
  }
  try {
    const handle = await fs.open(filePath, 'r');
    try {
      const buf = Buffer.alloc(65536);
      const { bytesRead } = await handle.read(buf, 0, buf.length, 0);
      const slice = buf.subarray(0, bytesRead);

      // PNG signature: 89 50 4E 47 0D 0A 1A 0A, IHDR width/height at offset 16..23
      if (
        slice.length >= 24 &&
        slice[0] === 0x89 &&
        slice[1] === 0x50 &&
        slice[2] === 0x4e &&
        slice[3] === 0x47
      ) {
        return {
          width: slice.readUInt32BE(16),
          height: slice.readUInt32BE(20),
        };
      }

      // JPEG SOF marker parsing
      if (slice.length >= 4 && slice[0] === 0xff && slice[1] === 0xd8) {
        let offset = 2;
        while (offset + 8 < slice.length) {
          if (slice[offset] !== 0xff) {
            offset++;
            continue;
          }
          const marker = slice[offset + 1];
          const isSof =
            (marker >= 0xc0 && marker <= 0xc3) ||
            (marker >= 0xc5 && marker <= 0xc7) ||
            (marker >= 0xc9 && marker <= 0xcb) ||
            (marker >= 0xcd && marker <= 0xcf);
          if (isSof && offset + 9 <= slice.length) {
            return {
              height: slice.readUInt16BE(offset + 5),
              width: slice.readUInt16BE(offset + 7),
            };
          }
          if (offset + 4 > slice.length) break;
          const blockLen = slice.readUInt16BE(offset + 2);
          if (blockLen < 2) break;
          offset += 2 + blockLen;
        }
      }
    } finally {
      await handle.close();
    }
  } catch {
    // Fallback below
  }
  return { width: 1000, height: 1000 };
}

function parseProductFilename(filename, publicUrl, dimensions) {
  const posterMatch = filename.match(
    /^Car Wall posters\s*\(10pcs Mix\)\s*-\s*(\d+)\s*(?:RS\.?|INR|₹)\s*-(\d+)\.(png|jpe?g|webp|avif)$/i
  );
  if (posterMatch) {
    const price = parsePrice(posterMatch[1]);
    const galleryOrder = Number.parseInt(posterMatch[2], 10);
    return {
      filename,
      imageUrl: publicUrl,
      modelKey: 'car-wall-posters-10pcs-mix',
      displayModel: 'Car Wall Posters (10pcs Mix)',
      colour: null,
      price,
      width: dimensions.width,
      height: dimensions.height,
      isPackGallery: true,
      galleryOrder,
    };
  }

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

  const special = SPECIAL_VARIANT_OVERRIDES[filename];
  if (special) {
    return {
      filename,
      imageUrl: publicUrl,
      modelKey: special.groupKey,
      displayModel: special.displayModel,
      colour: special.colour,
      price,
      width: dimensions.width,
      height: dimensions.height,
    };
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
    width: dimensions.width,
    height: dimensions.height,
  };
}

function inferCategory(name) {
  const upper = name.toUpperCase();
  if (upper.includes('POSTER')) return 'Car Accessories / Wall Decor';
  if (upper.includes('FRAME')) return 'Wall Frames';
  if (upper.includes('RC')) return 'RC Cars';
  if (upper.includes('BULLET') || upper.includes('HAYABUSA') || upper.includes('BIKE')) {
    return 'Scale Bikes';
  }
  if (
    upper.includes('DOLL') ||
    upper.includes('TEDDY') ||
    upper.includes('PLUSH') ||
    upper.includes('BUDDHA') ||
    upper.includes('GANAPATHY')
  ) {
    return 'Dolls & Plush';
  }
  if (
    upper.includes('LAMP') ||
    upper.includes('FLOATING') ||
    upper.includes('BOTTLE') ||
    upper.includes('GAMES')
  ) {
    return 'Gifts & Decor';
  }
  if (
    upper.includes('BMW') ||
    upper.includes('DODGE') ||
    upper.includes('DOGE') ||
    upper.includes('SKYLINE') ||
    upper.includes('GTR') ||
    upper.includes('AUDI') ||
    upper.includes('PORSCHE') ||
    upper.includes('LAMBORGHINI') ||
    upper.includes('DEFENDER') ||
    upper.includes('SUPRA') ||
    upper.includes('THAR') ||
    upper.includes('XUV') ||
    upper.includes('CRUISER') ||
    upper.includes('LANCER') ||
    upper.includes('CAR')
  ) {
    return 'Diecast Cars';
  }
  return 'Gifts & Decor';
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

  if (upper.includes('BMW M4 DRAGON FRAME')) {
    return {
      shortDescription:
        '3D shadow-box wall frame uniting a metallic BMW M4 centerpiece with striking dragon artwork.',
      description:
        'A bold collector shadow-box piece pairing precision BMW M4 diecast detailing with dramatic dragon backdrop illustration inside a crisp gallery frame.',
      specs: [
        { label: 'Collection', value: 'Framed Motorsport Art' },
        { label: 'Frame Finish', value: 'Gallery Shadow Box Frame' },
        { label: 'Mounting', value: 'Wall Hook & Tabletop Display' },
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

  if (upper.includes('PORSCHE FRAME')) {
    return {
      shortDescription:
        'Minimalist collector wall frame featuring a sculpted Porsche coupe mounted on a clean studio backdrop.',
      description:
        'Designed for clean study desks and living spaces, the Porsche Frame combines a detailed diecast Porsche centerpiece with a crisp gallery border.',
      specs: [
        { label: 'Collection', value: 'Framed Motorsport Art' },
        { label: 'Mounting', value: 'Wall & Desk Display' },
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

  if (upper === 'BMW M4 DRIFT RC CAR') {
    return {
      shortDescription:
        'High-speed 4WD BMW M4 DRIFT RC Car featuring responsive remote control drifting, aggressive M-sport styling, and LED headlights.',
      description: `Built for indoor and smooth-surface drifting, the BMW M4 DRIFT RC Car delivers snappy throttle response, wide M4 body styling, and dedicated drift control. Offered in ${variantCount} signature finishes (Black & White) with All-India dispatch via WhatsApp.`,
      specs: [
        { label: 'Model', value: 'BMW M4 DRIFT RC Car' },
        { label: 'Category', value: 'RC Cars' },
        { label: 'Drive & Control', value: 'High-Response Remote Drift Control' },
        { label: 'Finishes', value: `${variantCount} Colour Variants` },
      ],
    };
  }

  if (upper.includes('LAND CRUISER')) {
    return {
      shortDescription:
        'Rugged off-road Premium Land Cruiser scale diecast SUV with roof rack spotlights, front bull bar, and detailed overland livery.',
      description:
        'Crafted for 4x4 collectors and enthusiasts, the Premium Land Cruiser diecast model features heritage retro tri-colour overland stripes, rooftop light bar rack, snorkel intake, and chunky off-road tires.',
      specs: [
        { label: 'Model', value: 'Premium Land Cruiser Overland' },
        { label: 'Material', value: 'Diecast Alloy Body & Off-Road Rubber Tires' },
        { label: 'Highlights', value: 'Roof Rack Spotlights & Retro Overland Livery' },
        { label: 'Availability', value: 'In Stock' },
      ],
    };
  }

  if (upper.includes('CAR WALL POSTERS')) {
    return {
      shortDescription:
        '10 Pieces – Mixed Designs automotive & motorsport wall poster pack for bedrooms, desks, and garages.',
      description:
        'Upgrade your room, study corner, or garage display with Car Wall Posters (10pcs Mix). Each ₹99 pack includes 10 Pieces – Mixed Designs featuring iconic JDM cars, Formula 1 drivers, and motorsport artwork.',
      specs: [
        { label: 'Category', value: 'Car Accessories / Wall Decor' },
        { label: 'Pack', value: '10 Pieces – Mixed Designs' },
        { label: 'Quantity', value: '10 Posters (Mixed Designs)' },
        { label: 'Availability', value: 'In Stock' },
      ],
    };
  }

  if (upper === 'DODGE CHALLENGER') {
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

  if (upper === 'SKYLINE GTR') {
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

  if (upper === 'BMW E30') {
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

  if (upper.includes('PORSCHE 911 DRIFT RC CAR')) {
    return {
      shortDescription:
        'High-response Porsche 911 GT-style drift RC car in signature racing yellow with pistol-grip controller and drift cone.',
      description:
        'Built for responsive indoor and smooth-surface drifting, the Porsche 911 Drift RC Car features bright racing-yellow GT styling, gold multi-spoke wheels, rear aero wing, and an ergonomic pistol-grip remote controller.',
      specs: [
        { label: 'Model', value: 'Porsche 911 Drift RC Car' },
        { label: 'Category', value: 'RC Cars' },
        { label: 'Controller', value: 'Pistol-Grip Remote Controller' },
        { label: 'Availability', value: 'In Stock' },
      ],
    };
  }

  if (upper.includes('PREMIUM F1 RC CAR')) {
    return {
      shortDescription:
        'Precision 2.4GHz Formula 1 remote-control race car with aggressive front aero wing, slick racing tires, and pistol-grip transmitter.',
      description:
        'Experience Grand Prix styling with the Premium F1 RC Car. Featuring a sleek black, red, and yellow Formula race livery, sculpted front and rear wings, wide racing slicks, and 2.4GHz pistol-grip control.',
      specs: [
        { label: 'Model', value: 'Premium F1 RC Car' },
        { label: 'Category', value: 'RC Cars' },
        { label: 'Control Band', value: '2.4GHz Pistol-Grip Transmitter' },
        { label: 'Availability', value: 'In Stock' },
      ],
    };
  }

  if (upper.includes('PREMIUM LANCER MODIFIED')) {
    return {
      shortDescription:
        'Tuned red Lancer Evolution street-spec diecast with opening doors, detailed engine bay under carbon-patterned hood, and racing wing.',
      description:
        'Crafted for JDM and street-tuner collectors, the Premium Lancer Modified scale diecast showcases a gloss red wide-body finish, opening hood revealing a detailed twin-turbo engine bay, opening doors, RALLIART side graphics, front splitter, and white racing wheels.',
      specs: [
        { label: 'Model', value: 'Premium Lancer Modified (Evo Street Spec)' },
        { label: 'Material', value: 'Diecast Metal Body & Rubber Tires' },
        { label: 'Features', value: 'Opening Hood, Doors & Detailed Engine Bay' },
        { label: 'Availability', value: 'In Stock' },
      ],
    };
  }

  const variantNote =
    variantCount > 1 ? ` Available in ${variantCount} curated variants.` : '';

  return {
    shortDescription: `Curated ${category.toLowerCase()} piece from GIFT AND GEAR, crafted for display and memorable gifting.${variantNote}`,
    description: `${name} is part of the curated GIFT AND GEAR collection, photographed directly from our store inventory with faithful colour finishes and gift-ready presentation.${variantNote}`,
    specs: [
      { label: 'Category', value: category },
      { label: 'Availability', value: 'In Stock' },
      ...(variantCount > 1 ? [{ label: 'Options', value: `${variantCount} Variants` }] : []),
    ],
  };
}

function getFeaturedPriority(name, variantCount) {
  const upper = name.toUpperCase();
  if (upper === 'BMW M4 DRIFT RC CAR') return 1;
  if (upper === 'DODGE CHALLENGER') return 2;
  if (upper === 'TRENDING PREMIUM BMW M4') return 3;
  if (upper === 'PREMIUM LAND CRUISER') return 4;
  if (upper === 'PORSCHE 911 DRIFT RC CAR') return 5;
  if (upper === 'PREMIUM F1 RC CAR') return 6;
  if (upper.startsWith('CAR WALL POSTERS')) return 7;
  if (upper === 'BMW E30') return 8;
  if (upper === 'SKYLINE GTR') return 9;
  if (upper === 'ANGEL DOLL SMALL') return 10;
  if (upper === 'BMW M4 GREEN') return 11;
  if (upper === 'CUTE TEDDY WITH RING') return 12;
  if (upper === 'BMW M4 FRAME') return 13;
  if (upper === 'BMW M4 FRAME DOOR OPEN') return 14;
  if (upper === 'DEFENDER') return 15;
  if (upper === 'PORSCHE') return 16;
  if (upper === 'BMW M4') return 17;
  if (upper === 'LAMBORGHINI') return 18;
  if (upper === 'MUSTANG DRIFT RC CAR') return 19;
  if (upper === 'PREMIUM LANCER MODIFIED') return 99;
  return variantCount > 1 ? 20 : 29;
}

async function walkDirectory(rootDir, currentDir, results = []) {
  const entries = await fs.readdir(currentDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      await walkDirectory(rootDir, fullPath, results);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (IMAGE_EXTENSIONS.has(ext)) {
        const relativePath = path.relative(rootDir, fullPath).split(path.sep).join('/');
        results.push({ fullPath, filename: entry.name, relativePath });
      }
    }
  }
  return results;
}

async function run() {
  await fs.mkdir(publicProductsDir, { recursive: true });
  await fs.mkdir(path.dirname(outputTsFile), { recursive: true });

  // Scan public folder recursively AND check repo root for any uncopied images
  const publicImages = await walkDirectory(publicDir, publicDir);
  const rootImages = await walkDirectory(repoRoot, repoRoot);

  const combinedByRelPath = new Map();
  for (const file of publicImages) {
    combinedByRelPath.set(file.relativePath, file);
  }
  for (const file of rootImages) {
    const isLogo = /\blogo\b/i.test(file.filename);
    const targetRel = isLogo ? file.filename : `products/${file.filename}`;
    if (!combinedByRelPath.has(targetRel)) {
      const destPath = path.join(publicDir, targetRel);
      await fs.mkdir(path.dirname(destPath), { recursive: true });
      await fs.copyFile(file.fullPath, destPath);
      combinedByRelPath.set(targetRel, {
        fullPath: destPath,
        filename: file.filename,
        relativePath: targetRel,
      });
    }
  }

  let brandLogoPublicPath = '/GIFT AND GEAR LOGO.jpeg';
  let developerLogoPublicPath = '/piyrowarelogo.jpeg';
  const heroShowcaseEntries = [];
  const productFiles = [];

  for (const file of combinedByRelPath.values()) {
    const lowerName = file.filename.toLowerCase();
    if (lowerName.includes('piyroware')) {
      developerLogoPublicPath = `/${file.relativePath}`;
      continue;
    }
    if (/\blogo\b/i.test(file.filename)) {
      brandLogoPublicPath = `/${file.relativePath}`;
      continue;
    }
    const fspMatch = file.filename.match(/^fsp(\d*)\.(png|jpe?g|webp|avif)$/i);
    if (fspMatch) {
      const dims = await readImageDimensions(file.fullPath);
      heroShowcaseEntries.push({
        order: fspMatch[1] ? Number.parseInt(fspMatch[1], 10) : 0,
        src: `/${file.relativePath}`,
        width: dims.width,
        height: dims.height,
      });
      continue;
    }

    const dimensions = await readImageDimensions(file.fullPath);
    productFiles.push({
      filename: file.filename,
      relativePath: file.relativePath,
      publicUrl: `/${file.relativePath}`,
      dimensions,
    });
  }

  heroShowcaseEntries.sort((a, b) => a.order - b.order);
  const heroShowcaseImages =
    heroShowcaseEntries.length > 0
      ? heroShowcaseEntries.map(({ src, width, height }) => ({ src, width, height }))
      : [{ src: '/products/fsp1.jpeg', width: 900, height: 1600 }];

  const parsedItems = productFiles.map((file) =>
    parseProductFilename(file.filename, file.publicUrl, file.dimensions)
  );

  // Group by modelKey; if any items in the same group share a colorSlug at different price tiers,
  // isolate the non-primary price tier only when needed without losing any image.
  const initialGroups = new Map();
  for (const item of parsedItems) {
    if (!initialGroups.has(item.modelKey)) {
      initialGroups.set(item.modelKey, []);
    }
    initialGroups.get(item.modelKey).push(item);
  }

  const finalGroups = new Map();
  for (const [modelKey, items] of initialGroups.entries()) {
    // Check if there's a duplicate colorSlug inside this group
    const seenColorPrices = new Map();
    let hasCollision = false;
    for (const item of items) {
      const colorSlug = slugify(item.colour ? item.colour.name : 'Standard');
      const prev = seenColorPrices.get(colorSlug);
      if (prev && prev !== item.price) {
        hasCollision = true;
        break;
      }
      seenColorPrices.set(colorSlug, item.price);
    }

    if (!hasCollision) {
      finalGroups.set(modelKey, items);
    } else {
      // Split cleanly by price tier so every image remains represented
      const byPrice = new Map();
      for (const item of items) {
        if (!byPrice.has(item.price)) byPrice.set(item.price, []);
        byPrice.get(item.price).push(item);
      }
      const sortedPrices = Array.from(byPrice.keys()).sort((a, b) => a - b);
      sortedPrices.forEach((price, idx) => {
        const tierKey = idx === 0 ? modelKey : `${modelKey}-${price}`;
        const tierItems = byPrice.get(price).map((it) => ({
          ...it,
          modelKey: tierKey,
          displayModel: idx === 0 ? it.displayModel : `${it.displayModel} (${price})`,
        }));
        finalGroups.set(tierKey, tierItems);
      });
    }
  }

  const products = [];
  let totalVariantsOutput = 0;
  let totalMappedImages = 0;

  for (const [modelKey, items] of finalGroups.entries()) {
    const isPackGalleryGroup = items.every((it) => it.isPackGallery);
    if (isPackGalleryGroup) {
      const sortedPosterItems = [...items].sort(
        (a, b) => (a.galleryOrder || 0) - (b.galleryOrder || 0)
      );
      const lead = sortedPosterItems[0];
      const productName = lead.displayModel;
      const slug = slugify(productName);
      const category = inferCategory(productName);
      const packInfo = '10 Pieces – Mixed Designs';
      const content = buildDescription(productName, category, 1);

      const galleryImages = sortedPosterItems.map((it) => ({
        imageUrl: it.imageUrl,
        width: it.width,
        height: it.height,
        label: `Design ${it.galleryOrder || 1}`,
      }));

      totalVariantsOutput += 1;
      totalMappedImages += galleryImages.length;

      products.push({
        slug,
        modelKey,
        name: productName,
        category,
        basePrice: lead.price,
        minPrice: lead.price,
        maxPrice: lead.price,
        currency: 'INR',
        hasMultipleVariants: false,
        defaultVariantColor: 'standard',
        packInfo,
        galleryImages,
        shortDescription: content.shortDescription,
        description: content.description,
        specs: content.specs,
        variants: [
          {
            colorName: packInfo,
            colorSlug: 'standard',
            colorHex: '#171717',
            imageUrl: lead.imageUrl,
            relativePath: lead.filename,
            filename: lead.filename,
            price: lead.price,
            width: lead.width,
            height: lead.height,
            available: true,
            stock: 12,
          },
        ],
        featuredOrder: getFeaturedPriority(productName, 1),
      });
      continue;
    }

    const isMultiVariantGroup = items.length > 1;
    const singleItem = items[0];

    const productName =
      !isMultiVariantGroup &&
      singleItem.colour &&
      !SPECIAL_VARIANT_OVERRIDES[singleItem.filename]
        ? `${singleItem.displayModel} ${singleItem.colour.name}`
        : singleItem.displayModel;

    const slug = slugify(productName);
    const category = inferCategory(productName);

    const variantsMap = new Map();
    for (const item of items) {
      const colorName = item.colour ? item.colour.name : 'Standard';
      const colorHex = item.colour ? item.colour.hex : '#171717';
      let colorSlug = slugify(colorName);

      // Ensure zero collisions even if two identical-colour files ever existed
      if (variantsMap.has(colorSlug)) {
        colorSlug = `${colorSlug}-${variantsMap.size + 1}`;
      }

      const outOfStockVariants = new Set([
        'bmw-m4-drift-rc-car:black',
        'bmw-m4-drift-rc-car:white',
        'bmw-m4-green:green',
      ]);
      const isOutOfStock = outOfStockVariants.has(`${slug}:${colorSlug}`);

      variantsMap.set(colorSlug, {
        colorName,
        colorSlug,
        colorHex,
        imageUrl: item.imageUrl,
        relativePath: item.filename,
        filename: item.filename,
        price: item.price,
        width: item.width,
        height: item.height,
        available: !isOutOfStock,
        stock: isOutOfStock ? 0 : 12,
      });
    }

    const variants = Array.from(variantsMap.values()).sort((a, b) =>
      a.colorName.localeCompare(b.colorName)
    );
    totalVariantsOutput += variants.length;
    totalMappedImages += variants.length;

    const firstAvailable = variants.find((v) => v.available) || variants[0];
    const preferredDefault =
      slug === 'dodge-challenger'
        ? variants.find((v) => v.colorSlug === 'purple' && v.available) || firstAvailable
        : slug === 'bmw-m4-drift-rc-car'
          ? variants.find((v) => v.colorSlug === 'black') || firstAvailable
          : firstAvailable;
    const isHotSale =
      slug === 'dodge-challenger' || slug === 'porsche-911-drift-rc-car';
    const isFastMoving =
      slug === 'bmw-m4-drift-rc-car' || slug === 'trending-premium-bmw-m4';
    const minPrice = Math.min(...variants.map((v) => v.price));
    const maxPrice = Math.max(...variants.map((v) => v.price));
    const content = buildDescription(productName, category, variants.length);

    products.push({
      slug,
      modelKey,
      name: productName,
      category,
      basePrice: preferredDefault.price,
      minPrice,
      maxPrice,
      currency: 'INR',
      hasMultipleVariants: variants.length > 1,
      defaultVariantColor: preferredDefault.colorSlug,
      ...(isHotSale ? { isHotSale: true } : {}),
      ...(isFastMoving ? { isFastMoving: true } : {}),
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
  const orderedCategoryNames = [
    'Diecast Cars',
    'RC Cars',
    'Scale Bikes',
    'Wall Frames',
    'Car Accessories / Wall Decor',
    'Dolls & Plush',
    'Gifts & Decor',
  ];
  const categories = [
    { name: 'All', count: products.length },
    ...orderedCategoryNames
      .filter((cat) => categoryCountsMap.has(cat))
      .map((name) => ({ name, count: categoryCountsMap.get(name) })),
  ];

  if (totalMappedImages !== productFiles.length) {
    throw new Error(
      `Image accounting mismatch: ${productFiles.length} files vs ${totalMappedImages} mapped images`
    );
  }

  const fileBanner = `// Auto-generated from local product assets by scripts/sync-catalogue.mjs\n// Do not hardcode product variants manually.\n\nimport { CategoryCount, HeroShowcaseImage, Product } from '@/types/product';\n\nexport const BRAND_LOGO_PATH = ${JSON.stringify(brandLogoPublicPath)};\nexport const DEVELOPER_LOGO_PATH = ${JSON.stringify(developerLogoPublicPath)};\nexport const HERO_SHOWCASE_IMAGES: HeroShowcaseImage[] = ${JSON.stringify(heroShowcaseImages, null, 2)};\nexport const HERO_SHOWCASE_IMAGE: HeroShowcaseImage = HERO_SHOWCASE_IMAGES[0];\n\nexport const PRODUCTS: Product[] = ${JSON.stringify(products, null, 2)};\n\nexport const CATEGORIES: CategoryCount[] = ${JSON.stringify(categories, null, 2)};\n\nexport function getProductBySlug(slug: string): Product | undefined {\n  return PRODUCTS.find((p) => p.slug === slug);\n}\n\nexport function getRelatedProducts(slug: string, limit = 4): Product[] {\n  const current = getProductBySlug(slug);\n  if (!current) return PRODUCTS.slice(0, limit);\n  return PRODUCTS.filter((p) => p.slug !== slug)\n    .sort((a, b) => {\n      const sameCatA = a.category === current.category ? 0 : 1;\n      const sameCatB = b.category === current.category ? 0 : 1;\n      if (sameCatA !== sameCatB) return sameCatA - sameCatB;\n      return a.featuredOrder - b.featuredOrder;\n    })\n    .slice(0, limit);\n}\n`;

  await fs.writeFile(outputTsFile, fileBanner, 'utf8');
  console.log(
    `[Catalogue Sync] Scanned ${productFiles.length} product images + logos (${brandLogoPublicPath}, ${developerLogoPublicPath}) -> ${products.length} grouped products (${totalVariantsOutput} variants).`
  );
}

run();
