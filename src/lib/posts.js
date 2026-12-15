import { configured, getDb } from './fb.js';
import { samplePosts } from '../data/samplePosts.js';

export const norm = (id, x) => ({
  id,
  title: String(x.title || ''),
  body: String(x.body || ''),
  pinned: Boolean(x.pinned),
  imageUrl: typeof x.imageUrl === 'string' ? x.imageUrl : '',
  imageW: Number(x.imageW) || 0,
  imageH: Number(x.imageH) || 0,
  createdAt: x.createdAt?.toDate ? x.createdAt.toDate() : new Date(x.createdAt || Date.now()),
});
// Pinned first, then newest first.
export const sortPosts = (a) => [...a].sort((x, y) => (y.pinned - x.pinned) || (y.createdAt - x.createdAt));

export async function fetchPosts(n = 20) {
  if (!configured) return sortPosts(samplePosts.map((p) => norm(p.id, p))).slice(0, n);
  const { collection, query, orderBy, limit, getDocs } = await import('firebase/firestore');
  const snap = await getDocs(query(collection(await getDb(), 'posts'), orderBy('createdAt', 'desc'), limit(50)));
  return sortPosts(snap.docs.map((d) => norm(d.id, d.data()))).slice(0, n);
}

export async function fetchPost(id) {
  if (!configured) {
    const p = samplePosts.find((s) => s.id === id);
    return p ? norm(p.id, p) : null;
  }
  const { doc, getDoc } = await import('firebase/firestore');
  const s = await getDoc(doc(await getDb(), 'posts', id));
  return s.exists() ? norm(s.id, s.data()) : null;
}
