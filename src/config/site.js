// Edit these once; every page and button picks them up.
export const site = {
  name: 'WorldAchievers',
  phone: '+918521051434',        // used for tel: links
  phoneLabel: '+91 8521051434',
  whatsapp: '918521051434',      // country code + number, no + or spaces
  email: 'contact@theworldachievers.com',
  hours: 'Mon to Sat, 9 AM - 9 PM',
  offices: ['Delhi', 'Gurugram', 'Kolkata'],
  // Admin signs in with a username. Firebase needs an email, so the username
  // is turned into username@<this domain> behind the scenes.
  adminEmailDomain: 'admin.worldachievers.app',
};
export const tel = `tel:${site.phone}`;
export const wa = (msg = 'Hi, I would like admission guidance.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

// Trust strip on the home page. Leave empty to hide it, or add real numbers:
// export const stats = [['500+', 'Students guided'], ['40+', 'Partner colleges'], ['8', 'Years of service']];
export const stats = [];
