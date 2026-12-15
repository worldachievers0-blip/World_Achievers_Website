// Photo helpers: shrink in the browser, then upload straight to Cloudinary.
const CLOUD = import.meta.env.PUBLIC_CLOUDINARY_CLOUD_NAME;
const PRESET = import.meta.env.PUBLIC_CLOUDINARY_UPLOAD_PRESET;
export const imagesEnabled = Boolean(CLOUD && PRESET);

const MAX_SIDE = 1600; // longest side in pixels
const QUALITY = 0.82;

export async function prepareImage(file) {
  if (!file.type.startsWith('image/')) throw new Error('not-image');
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
  const width = Math.round(bmp.width * scale);
  const height = Math.round(bmp.height * scale);
  const c = document.createElement('canvas');
  c.width = width; c.height = height;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff'; // PNGs with transparency get a white background
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(bmp, 0, 0, width, height);
  bmp.close?.();
  const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', QUALITY));
  if (!blob) throw new Error('encode-failed');
  return { blob, width, height };
}

export async function uploadImage(blob) {
  const fd = new FormData();
  fd.append('file', blob, 'photo.jpg');
  fd.append('upload_preset', PRESET);
  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD}/image/upload`, { method: 'POST', body: fd });
  if (!res.ok) throw new Error(`upload-${res.status}`);
  const j = await res.json();
  return { url: j.secure_url, width: j.width, height: j.height };
}