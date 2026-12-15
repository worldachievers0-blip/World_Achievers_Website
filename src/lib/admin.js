import { getApp, getDb } from './fb.js';
import { norm, sortPosts } from './posts.js';
import { site } from '../config/site.js';

const toEmail = (u) => (u.includes('@') ? u.trim() : `${u.trim().toLowerCase()}@${site.adminEmailDomain}`);
let authMod;
async function auth() {
  authMod ||= await import('firebase/auth');
  return { m: authMod, a: authMod.getAuth(await getApp()) };
}
export async function login(username, password) {
  const { m, a } = await auth();
  await m.signInWithEmailAndPassword(a, toEmail(username), password);
}
export async function logout() { const { m, a } = await auth(); await m.signOut(a); }
export async function onUser(cb) { const { m, a } = await auth(); return m.onAuthStateChanged(a, cb); }

export async function listAll() {
  const f = await import('firebase/firestore');
  const snap = await f.getDocs(f.query(f.collection(await getDb(), 'posts'), f.orderBy('createdAt', 'desc'), f.limit(100)));
  return sortPosts(snap.docs.map((d) => norm(d.id, d.data())));
}
export async function getPost(id) {
  const f = await import('firebase/firestore');
  const s = await f.getDoc(f.doc(await getDb(), 'posts', id));
  return s.exists() ? norm(s.id, s.data()) : null;
}

export async function removePost(id) {
  const f = await import('firebase/firestore');
  await f.deleteDoc(f.doc(await getDb(), 'posts', id));
}
export async function savePost(id, { title, body, pinned, image }) {
  // image: undefined = leave as is, null = remove photo, { url, w, h } = new photo
  const f = await import('firebase/firestore');
  const db = await getDb();
  const img = image ? { imageUrl: image.url, imageW: image.w, imageH: image.h } : {};
  if (id) {
    const gone = image === null ? { imageUrl: f.deleteField(), imageW: f.deleteField(), imageH: f.deleteField() } : {};
    await f.updateDoc(f.doc(db, 'posts', id), { title, body, pinned, ...img, ...gone });
  } else {
    await f.addDoc(f.collection(db, 'posts'), { title, body, pinned, ...img, createdAt: f.serverTimestamp() });
  }
}
