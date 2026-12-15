// Post text is always inserted with textContent, never as HTML.
export const fmt = (d) =>
  d
    ? d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
// Ask Cloudinary for a smaller, auto-format copy (WebP/AVIF where supported).
export const imgSrc = (url, w) =>
  url.startsWith("https://res.cloudinary.com/")
    ? url.replace("/upload/", `/upload/f_auto,q_auto,w_${w}/`)
    : url;

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};
export function postCard(p) {
  const a = el("a", "post press");
  a.href = `/posts/view/?id=${encodeURIComponent(p.id)}`;
  if (p.imageUrl) {
    const im = el("img", "post-img");
    im.src = imgSrc(p.imageUrl, 640);
    if (p.imageW && p.imageH) {
      im.width = p.imageW;
      im.height = p.imageH;
    }
    im.alt = "";
    im.loading = "lazy";
    im.decoding = "async";
    a.append(im);
  }
  const meta = el("div", "post-meta");
  meta.append(el("span", "post-date", fmt(p.createdAt)));
  if (p.pinned) meta.append(el("span", "badge", "Pinned"));
  const preview = p.body.replace(/\s+/g, " ").slice(0, 120);
  a.append(
    meta,
    el("h3", "post-title", p.title),
    el("p", "post-text", preview + (p.body.length > 120 ? "..." : "")),
    el("span", "post-more", "Read more"),
  );
  return a;
}
export function paragraphs(text) {
  return text
    .split(/\n{2,}/)
    .map((t) => el("p", null, t.trim()))
    .filter((p) => p.textContent);
}
export { el };
