// EDIT THIS FILE to make the site yours. Nothing else needs to change.
const CONFIG = {
  draft: false,                // set to false to hide the yellow "draft" strip at the top
  brand: 'Aradhana',           // your business name
  whatsapp: '94763269660',     // your number with country code, digits only, e.g. '94771234567'
  email: '',                   // optional, shown in the footer when filled
  facebook: '', instagram: '', // optional full links, shown in the footer when filled
  appUrl: '',                  // optional link to your finished invitation system; adds a "Sign in" link
  onlineMonths: 12,            // how long an invitation stays online
  // Prices in rupees
  plans: [
    { id: 'one',    name: 'One event',     price: 4000,  best: false },
    { id: 'two',    name: 'Wedding and homecoming', price: 6500, best: true },
    { id: 'custom', name: 'Custom design', price: 8000, best: false }
  ],
  // Real weddings you have done, with the couple's permission. Hidden while empty.
  // Example: { names: 'A & B', place: 'Kandy', url: 'https://...', quote: 'What they said' }
  weddings: []
};
