// Shown only until Firebase is configured (demo mode).
const d = (n) => new Date(Date.now() - n * 864e5);
export const samplePosts = [
  { id: 'demo-1', title: 'Welcome to WorldAchievers updates', pinned: true, createdAt: d(9), body: 'This is a sample post. Once Firebase is connected, posts written in the admin page appear here.\n\nPinned posts stay at the top of the list.' },
  { id: 'demo-2', title: 'How to choose the right B.Tech branch', pinned: false, createdAt: d(3), body: 'Think about the subjects you enjoy, the jobs you want, and the colleges you can reach.\n\nTalk to a counsellor if you are unsure. It is free.' },
  { id: 'demo-3', title: 'Documents to keep ready for admission', pinned: false, createdAt: d(6), body: 'Keep your mark sheets, ID proof, passport photos and transfer certificate ready before you apply.' },
];
