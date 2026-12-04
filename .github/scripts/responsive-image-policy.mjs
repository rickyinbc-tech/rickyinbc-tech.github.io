import { readFileSync } from "node:fs";

// Phones at 3x density get files for about 2.1x (still sharper than the eye resolves
// at arm's length); the opening photograph then is not starved by the rest of the page.

export const FEATURE_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 979px) calc(100vw - 64px), (max-width: 1284px) 64vw, 773px";
// Artwork pages stage the photograph across the content width, fitted to the
// viewport height (landscape frames are at most ~1.6:1, so height bounds width).
export const ARTWORK_FIGURE_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 60px) * 0.7), (max-width: 640px) calc(100vw - 60px), (max-width: 900px) calc(96vw - 64px), min(calc(96vw - 64px), 1164px, calc((100vh - 380px) * 1.6))";
export const HERO_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 979px) calc(100vw - 64px), (max-width: 1464px) calc(66vw - 69px), 860px";
// The homepage opening gives the photograph about two-thirds of the screen: the
// image column is 2.4 of 3.4 parts beside the name, capped by viewport height
// and by the photograph's own 1280px source width.
export const HOME_HERO_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 979px) calc(100vw - 64px), (max-width: 1823px) calc(70.6vw - 74px), 1214px";
export function heroImageSizes(html) {
  return /<body\b[^>]*class=["'][^"']*\bhome\b/i.test(html) ? HOME_HERO_IMAGE_SIZES : HERO_IMAGE_SIZES;
}
// The homepage milestone photograph hangs across the content width.
export const MILESTONE_PLATE_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 1284px) calc(100vw - 64px), 1220px";
export const GALLERY_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 1284px) calc((100vw - 96px) / 2), 594px";
// Homepage series frames render two per row (one per row on phones).
export const HOME_SERIES_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 1284px) calc((100vw - 96px) / 2), 594px";
export const WORK_CARD_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 1099px) calc((100vw - 88px) / 2), (max-width: 1284px) calc((100vw - 112px) / 3), 391px";
// Homepage selection: an editorial sequence whose card roles set the rendered
// width (lead plates ~70%, the portrait ~30%, collision pair half-width on phones,
// and a closing pair at half width each).
export const HOME_PLATE_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 1284px) calc((100vw - 88px) * 0.7), 834px";
export const HOME_PORTRAIT_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 1284px) calc((100vw - 88px) * 0.31), 364px";
export const HOME_HALF_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 1284px) calc((100vw - 88px) / 2), 598px";
export const HOME_PAIR_IMAGE_SIZES = "(max-width: 379px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 379px) calc(100vw - 36px), (max-width: 640px) and (min-resolution: 2.5dppx) calc(((100vw - 52px) / 2) * 0.7), (max-width: 640px) calc((100vw - 52px) / 2), (max-width: 1099px) calc((100vw - 88px) / 2), (max-width: 1284px) calc((100vw - 112px) / 3), 391px";
export function workCardImageSizes(html, block) {
  if (/class="gallery-page"/.test(html)) return GALLERY_IMAGE_SIZES;
  if (/<body\b[^>]*class=["'][^"']*\bhome\b/i.test(html)) {
    const classes = block.match(/\bclass=["']([^"']*)["']/i)?.[1] || "";
    if (/\bplate\b/.test(classes)) return HOME_PLATE_IMAGE_SIZES;
    if (/\bportrait\b/.test(classes)) return HOME_PORTRAIT_IMAGE_SIZES;
    if (/\bpair\b/.test(classes)) return HOME_PAIR_IMAGE_SIZES;
    if (/\bhalf\b/.test(classes)) return HOME_HALF_IMAGE_SIZES;
  }
  return WORK_CARD_IMAGE_SIZES;
}
export const SUPPORT_CARD_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 1099px) calc((100vw - 88px) / 2), (max-width: 1284px) calc((100vw - 112px) / 3), 391px";
export const ARCHIVE_IMAGE_SIZES = "(max-width: 640px) and (min-resolution: 2.5dppx) calc((100vw - 36px) * 0.7), (max-width: 640px) calc(100vw - 36px), (max-width: 900px) calc((100vw - 88px) / 2), (max-width: 1284px) calc((100vw - 112px) / 3), 391px";
export const MODAL_IMAGE_SIZES = "(max-width: 900px) calc(100vw - 56px), (max-width: 1236px) calc(100vw - 360px), 876px";

export const PHOTO_RESOLUTION_MANIFEST = JSON.parse(
  readFileSync(new URL("../data/photo-resolution-manifest.json", import.meta.url), "utf8"),
);

const photos = PHOTO_RESOLUTION_MANIFEST.photos || [];
const displayDerivativeByPath = new Map(
  (PHOTO_RESOLUTION_MANIFEST.displayDerivatives || []).map((record) => [record.output.path, record]),
);

function publicPath(relative) {
  return `/${relative.replace(/^\/+/, "")}`;
}

function escaped(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function pathnameFromReference(reference) {
  try {
    return new URL(reference, "https://rickykwok.com").pathname.replace(/^\/+/, "");
  } catch {
    return reference.replace(/^\/+/, "").split("?")[0];
  }
}

export function photoForReference(reference) {
  const pathname = pathnameFromReference(reference);
  const displayRecord = displayDerivativeByPath.get(pathname);
  if (displayRecord) return photos.find(({ source }) => source === displayRecord.source.path);
  return photos.find((photo) => {
    if (pathname === photo.source) return true;
    const optimizedPrefix = photo.source
      .replace(/^assets\//, "assets/optimized-v2/")
      .replace(/\.jpe?g$/i, "-");
    return pathname.startsWith(optimizedPrefix);
  });
}

function candidateRecords(photo, format) {
  const candidates = (photo?.responsiveCandidates || [])
    .filter((candidate) => candidate.format === format);
  if (format === "webp" && photo?.displayDerivative) {
    const derivative = displayDerivativeByPath.get(photo.displayDerivative);
    if (derivative) candidates.push(derivative.output);
  }
  return candidates.sort((a, b) => a.width - b.width);
}

function srcsetFor(photo, format) {
  return candidateRecords(photo, format)
    .map((candidate) => `${publicPath(candidate.path)} ${candidate.width}w`)
    .join(", ");
}

function normalizedSrcset(current, photo) {
  const existing = current
    .split(",")
    .map((candidate) => candidate.trim())
    .filter(Boolean);
  const existingFormat = pathnameFromReference(existing[0]?.split(/\s+/)[0] || "").split(".").pop()?.toLowerCase();
  if (!["avif", "webp"].includes(existingFormat)) return current;
  const governed = candidateRecords(photo, existingFormat);
  if (!governed.length) return current;

  const byWidth = new Map();
  for (const candidate of existing) {
    const [reference, descriptor = ""] = candidate.split(/\s+/);
    const width = Number.parseInt(descriptor, 10);
    if (reference && Number.isFinite(width)) byWidth.set(width, `${reference} ${width}w`);
  }
  for (const candidate of governed) {
    byWidth.set(candidate.width, `${publicPath(candidate.path)} ${candidate.width}w`);
  }
  return [...byWidth]
    .sort(([left], [right]) => left - right)
    .map(([, candidate]) => candidate)
    .join(", ");
}

function setAttribute(tag, name, value) {
  const pattern = new RegExp(`\\b${name}=(["'])[^"']*\\1`, "i");
  if (pattern.test(tag)) return tag.replace(pattern, `${name}="${value}"`);
  return tag.replace(/\s*\/?>$/, (ending) => ` ${name}="${value}"${ending}`);
}

function normalizeImageDimensions(tag) {
  const reference = tag.match(/\b(?:src|srcset)=(["'])([^"']+)\1/i)?.[2]?.split(",")[0]?.trim()?.split(/\s+/)[0] || "";
  const photo = photoForReference(reference);
  if (!photo) return tag;
  return setAttribute(setAttribute(tag, "width", photo.width), "height", photo.height);
}

function normalizeTagSrcset(tag) {
  const attributeName = tag.startsWith("<link") ? "imagesrcset" : "srcset";
  const match = tag.match(new RegExp(`\\b${attributeName}=(["'])([^"']*)\\1`, "i"));
  if (!match) return tag;
  const photo = photoForReference(match[2].split(",")[0]?.trim()?.split(/\s+/)[0] || "");
  if (!photo) return tag;
  return tag.replace(
    new RegExp(`\\b${attributeName}=(["'])[^"']*\\1`, "i"),
    `${attributeName}="${normalizedSrcset(match[2], photo)}"`,
  );
}

function normalizeContextSizes(html, blockPattern, sizes) {
  return html.replace(blockPattern, (block) => block.replace(
    /<img\b[^>]*>/i,
    (tag) => setAttribute(tag, "sizes", sizes),
  ));
}

function archivePicture(photo, imageTag) {
  return `<picture class="archive-responsive">`
    + `<source type="image/webp" srcset="${srcsetFor(photo, "webp")}" sizes="${ARCHIVE_IMAGE_SIZES}">`
    + `${setAttribute(normalizeImageDimensions(imageTag), "sizes", ARCHIVE_IMAGE_SIZES)}`
    + "</picture>";
}

function normalizeArchivePictures(html) {
  let normalized = html.replace(
    /<picture\b[^>]*class=["'][^"']*\barchive-responsive\b[^"']*["'][^>]*>[\s\S]*?<\/picture>/gi,
    (block) => {
      const imageTag = block.match(/<img\b[^>]*>/i)?.[0] || "";
      const photo = photoForReference(imageTag.match(/\bsrc=(["'])([^"']+)\1/i)?.[2] || "");
      return photo ? archivePicture(photo, imageTag) : block;
    },
  );

  normalized = normalized.replace(
    /<img\b[^>]*\bsrc=(["'])[^"']*\/assets\/archive\/[^"']+\1[^>]*>/gi,
    (tag, _quote, offset, source) => {
      const preceding = source.slice(0, offset);
      if (preceding.lastIndexOf("<picture") > preceding.lastIndexOf("</picture>")) return tag;
      const photo = photoForReference(tag.match(/\bsrc=(["'])([^"']+)\1/i)?.[2] || "");
      return photo ? archivePicture(photo, tag) : tag;
    },
  );
  return normalized;
}

function normalizeOpenGraphDimensions(html) {
  const ogReference = html.match(/<meta\b[^>]*\bproperty=["']og:image["'][^>]*\bcontent=(["'])([^"']+)\1/i)?.[2];
  const photo = photoForReference(ogReference || "");
  if (!photo) return html;
  return html
    .replace(
      /<meta\b[^>]*\bproperty=["']og:image:width["'][^>]*>/i,
      (tag) => tag.replace(/\bcontent=(["'])[^"']*\1/i, `content="${photo.width}"`),
    )
    .replace(
      /<meta\b[^>]*\bproperty=["']og:image:height["'][^>]*>/i,
      (tag) => tag.replace(/\bcontent=(["'])[^"']*\1/i, `content="${photo.height}"`),
    );
}

function normalizeStructuredImageDimensions(html) {
  let normalized = html;
  for (const photo of photos) {
    const contentUrl = `https://rickykwok.com/${photo.source}`;
    normalized = normalized.replace(
      new RegExp(`("contentUrl":"${escaped(contentUrl)}"[\\s\\S]{0,260}?"width":)\\d+(,"height":)\\d+`, "g"),
      `$1${photo.width}$2${photo.height}`,
    );
  }
  return normalized;
}

export const NATURAL_WIDTH_AVIF_FAMILIES = photos.flatMap((photo) => {
  const natural = candidateRecords(photo, "avif").find((candidate) => candidate.width === photo.width);
  return natural ? [{
    family: photo.family,
    width: photo.width,
    relative: natural.path,
  }] : [];
});

const FEATURE_IMAGE_BLOCK = /<div\b[^>]*class=["'][^"']*\bfeature-image\b[^"']*["'][^>]*>\s*<img\b[^>]*>/gi;
const ARTWORK_FIGURE_IMAGE_BLOCK = /<figure\b[^>]*class=["'][^"']*\bartwork-figure\b[^"']*["'][^>]*>\s*<div\b[^>]*class=["'][^"']*\bfeature-image\b[^"']*["'][^>]*>\s*<img\b[^>]*>/gi;
const MILESTONE_PLATE_IMAGE_BLOCK = /<figure\b[^>]*class=["'][^"']*\bmilestone-plate\b[^"']*["'][^>]*>\s*<img\b[^>]*>/gi;
const HERO_PICTURE_BLOCK = /<picture\b[^>]*class=["'][^"']*\bhero-media\b[^"']*["'][^>]*>[\s\S]*?<\/picture>/gi;
const WORK_CARD_IMAGE_BLOCK = /<(?:article|a|button)\b[^>]*class=["'][^"']*\bwork-card\b(?!-)[^"']*["'][^>]*>[\s\S]*?<img\b[^>]*>/gi;
const SUPPORT_CARD_IMAGE_BLOCK = /<(?:article|a|figure|div)\b[^>]*class=["'][^"']*\b(?:source-card|proof-card|series)\b(?!-)[^"']*["'][^>]*>[\s\S]*?<img\b[^>]*>/gi;
const HOME_SERIES_IMAGE_BLOCK = /<a\b[^>]*class=["']series["'][^>]*>[\s\S]*?<img\b[^>]*>/gi;
const ARCHIVE_CARD_IMAGE_BLOCK = /<figure\b[^>]*class=["'][^"']*\barchive-photo\b[^"']*["'][^>]*>[\s\S]*?<img\b[^>]*>/gi;
const SOURCE_CARD_BLOCK = /<article\b[^>]*class=["'][^"']*\bsource-card\b[^"']*["'][^>]*>[\s\S]*?<\/article>/gi;

export function artworkFigureImageTags(html) {
  return [...html.matchAll(ARTWORK_FIGURE_IMAGE_BLOCK)]
    .map((match) => match[0].match(/<img\b[^>]*>/i)?.[0])
    .filter(Boolean);
}

export function milestonePlateImageTags(html) {
  return [...html.matchAll(MILESTONE_PLATE_IMAGE_BLOCK)]
    .map((match) => match[0].match(/<img\b[^>]*>/i)?.[0])
    .filter(Boolean);
}

export function featureImageSizes(html, tag) {
  return artworkFigureImageTags(html).includes(tag) ? ARTWORK_FIGURE_IMAGE_SIZES : FEATURE_IMAGE_SIZES;
}

export function featureImageTags(html) {
  return [...html.matchAll(FEATURE_IMAGE_BLOCK)]
    .map((match) => match[0].match(/<img\b[^>]*>/i)?.[0])
    .filter(Boolean);
}

export function imageFamilyFromTag(tag) {
  const source = tag.match(/\bsrcset=(["'])([^"']+)\1/i)?.[2]?.split(",")[0]?.trim()?.split(/\s+/)[0]
    || tag.match(/\bsrc=(["'])([^"']+)\1/i)?.[2]
    || "";
  return photoForReference(source)?.family || "";
}

export function repeatedArtworkSourceCards(html) {
  const featureTag = featureImageTags(html)[0] || "";
  const primaryFamily = imageFamilyFromTag(featureTag);
  if (!primaryFamily) return [];
  return [...html.matchAll(SOURCE_CARD_BLOCK)]
    .map((match) => match[0])
    .filter((block) => imageFamilyFromTag(block.match(/<img\b[^>]*>/i)?.[0] || "") === primaryFamily);
}

export function sourceCardFamilies(html) {
  return [...html.matchAll(SOURCE_CARD_BLOCK)]
    .map((match) => imageFamilyFromTag(match[0].match(/<img\b[^>]*>/i)?.[0] || ""));
}

export function adjacentRepeatedSourceCardFamilies(html) {
  const families = sourceCardFamilies(html);
  return families
    .slice(1)
    .filter((family, index) => family && family === families[index]);
}

export function repeatedSourceCardFamilies(html) {
  const seen = new Set();
  const repeated = new Set();
  for (const family of sourceCardFamilies(html)) {
    if (!family) continue;
    if (seen.has(family)) repeated.add(family);
    seen.add(family);
  }
  return [...repeated];
}

export function removeRepeatedArtworkSourceCards(html) {
  const repeated = new Set(repeatedArtworkSourceCards(html));
  if (!repeated.size) return html;
  return html.replace(
    SOURCE_CARD_BLOCK,
    (block) => repeated.has(block) ? "" : block,
  );
}

export function removeHiddenArtworkHeroMedia(html) {
  if (!/<body\b[^>]*class=["'][^"']*\bartwork-page\b/i.test(html)) return html;
  return html
    .replace(
      /(<section\b[^>]*class=["'][^"']*\bhero\b[^"']*["'][^>]*>)\s*<picture\b[^>]*class=["'][^"']*\bhero-media\b[^"']*["'][^>]*>[\s\S]*?<\/picture>\s*(?:<span\b[^>]*class=["'][^"']*\bhero-overlay\b[^"']*["'][^>]*><\/span>)?/i,
      "$1",
    )
    .replace(
      /(<section\b[^>]*class=["'][^"']*)\s+has-semantic-media([^"']*["'][^>]*>)/i,
      "$1$2",
    );
}

const HERO_PICTURE = /<picture\b[^>]*class=["'][^"']*\bhero-media\b[^"']*["'][^>]*>[\s\S]*?<\/picture>/i;

// True when the photograph after the hero is the same image family as the hero itself.
export function heroRepeatsLeadPhotograph(html) {
  const hero = html.match(HERO_PICTURE);
  if (!hero) return false;
  const heroFamily = imageFamilyFromTag(hero[0].match(/<img\b[^>]*>/i)?.[0] || "");
  const nextTag = html.slice(hero.index + hero[0].length).match(/<img\b[^>]*>/i)?.[0] || "";
  return Boolean(heroFamily) && heroFamily === imageFamilyFromTag(nextTag);
}

// A project page whose record photograph immediately repeats the hero keeps only the
// captioned record photograph, which then becomes the eager, high-priority image.
export function removeRepeatedProjectHeroMedia(html) {
  if (!heroRepeatsLeadPhotograph(html)) return html;
  const withoutHero = html
    .replace(
      /(<section\b[^>]*class=["'][^"']*\bhero\b[^"']*["'][^>]*>)\s*<picture\b[^>]*class=["'][^"']*\bhero-media\b[^"']*["'][^>]*>[\s\S]*?<\/picture>\s*(?:<span\b[^>]*class=["'][^"']*\bhero-overlay\b[^"']*["'][^>]*><\/span>)?/i,
      "$1",
    )
    .replace(
      /(<section\b[^>]*class=["'][^"']*)\s+has-semantic-media([^"']*["'][^>]*>)/i,
      "$1$2",
    );
  const mainStart = withoutHero.search(/<main\b/i);
  const leadTag = withoutHero.slice(mainStart).match(/<img\b[^>]*>/i);
  if (mainStart === -1 || !leadTag) return withoutHero;
  const promoted = leadTag[0]
    .replace(/\s+loading=["'][^"']*["']/i, "")
    .replace(/\s+fetchpriority=["'][^"']*["']/i, "")
    .replace(/<img\b/i, '<img loading="eager" fetchpriority="high"');
  const leadIndex = mainStart + leadTag.index;
  return `${withoutHero.slice(0, leadIndex)}${promoted}${withoutHero.slice(leadIndex + leadTag[0].length)}`;
}

export function normalizeResponsiveImages(html) {
  let normalized = html.replace(/<(?:img|source|link)\b[^>]*>/gi, (tag) => {
    const withSrcset = normalizeTagSrcset(tag);
    return withSrcset.startsWith("<img") ? normalizeImageDimensions(withSrcset) : withSrcset;
  });

  normalized = normalized.replace(/\bdata-full=(["'])([^"']+)\1/gi, (attribute, quote, reference) => {
    const photo = photoForReference(reference);
    return photo?.displayDerivative ? `data-full=${quote}${publicPath(photo.displayDerivative)}${quote}` : attribute;
  });

  normalized = normalizeContextSizes(normalized, FEATURE_IMAGE_BLOCK, FEATURE_IMAGE_SIZES);
  normalized = normalizeContextSizes(normalized, ARTWORK_FIGURE_IMAGE_BLOCK, ARTWORK_FIGURE_IMAGE_SIZES);
  normalized = normalizeContextSizes(normalized, MILESTONE_PLATE_IMAGE_BLOCK, MILESTONE_PLATE_IMAGE_SIZES);
  {
    const page = normalized;
    normalized = normalized.replace(WORK_CARD_IMAGE_BLOCK, (block) => block.replace(
      /<img\b[^>]*>/i,
      (tag) => setAttribute(tag, "sizes", workCardImageSizes(page, block)),
    ));
  }
  normalized = normalizeContextSizes(normalized, SUPPORT_CARD_IMAGE_BLOCK, SUPPORT_CARD_IMAGE_SIZES);
  if (/<body\b[^>]*class=["'][^"']*\bhome\b/i.test(normalized)) {
    normalized = normalizeContextSizes(normalized, HOME_SERIES_IMAGE_BLOCK, HOME_SERIES_IMAGE_SIZES);
  }
  normalized = normalizeContextSizes(normalized, ARCHIVE_CARD_IMAGE_BLOCK, ARCHIVE_IMAGE_SIZES);
  normalized = normalized.replace(/<img\b[^>]*\bid=["']modalImage["'][^>]*>/gi, (tag) => (
    setAttribute(tag, "sizes", MODAL_IMAGE_SIZES)
  ));
  normalized = normalizeArchivePictures(normalized);

  if (!/<body\b[^>]*class=["'][^"']*\bartwork-page\b/i.test(normalized)) {
    const heroSizes = heroImageSizes(normalized);
    normalized = normalized.replace(HERO_PICTURE_BLOCK, (block) => {
      let picture = block.replace(/\bsizes=(["'])[^"']*\1/gi, `sizes="${heroSizes}"`);
      const sourcePhoto = photoForReference(
        picture.match(/<img\b[^>]*\bsrc=(["'])([^"']+)\1/i)?.[2] || "",
      );
      if (sourcePhoto?.displayDerivative) {
        picture = picture.replace(/\s+source-cap-800\b/i, "");
      } else if (/<img\b[^>]*\bwidth=["']800["']/i.test(picture) && !/\bsource-cap-800\b/i.test(picture)) {
        picture = picture.replace(
          /(<picture\b[^>]*class=["'][^"']*\bhero-media)\b/i,
          "$1 source-cap-800",
        );
      }
      return picture;
    });
    normalized = normalized.replace(/<link\b[^>]*\brel=["']preload["'][^>]*\bas=["']image["'][^>]*>/gi, (tag) => (
      tag.replace(/\bimagesizes=(["'])[^"']*\1/i, `imagesizes="${heroSizes}"`)
    ));
  }

  normalized = normalizeOpenGraphDimensions(normalized);
  normalized = normalizeStructuredImageDimensions(normalized);
  return normalized;
}
