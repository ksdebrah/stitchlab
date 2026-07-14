/* ------------------------------------------------------------------
   Content + placeholder imagery. The owner can swap any `img` URL below
   for their own studio photography — every garment shot uses apparel,
   not decorative hand-embroidery.
   Unsplash CDN photos (polos / aprons / workwear).
------------------------------------------------------------------ */

const u = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const hero = u('photo-1618354691373-d851c5c3a990', 1100)

export const stats = [
  { num: '48-hr', label: 'digitizing turnaround' },
  { num: '1–1,000', label: 'no minimum order' },
  { num: '1,500 spm', label: 'commercial machines' },
  { num: 'Nationwide', label: 'fast shipping' },
]

export const trustedBy = [
  'NORTHWIND',
  'Gr0ver',
  'FieldKit',
  'BREWHOUSE',
  'Atlas Co.',
  'Ironline',
]

export const services = [
  {
    n: '01',
    title: 'Logo digitizing',
    desc: 'We convert your artwork into a clean stitch file by hand. Free with your first order.',
  },
  {
    n: '02',
    title: 'Polos & shirts',
    desc: 'Left-chest and sleeve embroidery on performance and cotton polos, tees, and button-downs.',
  },
  {
    n: '03',
    title: 'Aprons & workwear',
    desc: 'Bib and bistro aprons, jackets, and uniforms built to survive daily service.',
  },
  {
    n: '04',
    title: 'Bulk & teams',
    desc: 'Consistent, on-file reorders for teams, franchises, and event crews at scale.',
  },
]

export const work = [
  {
    img: u('photo-1586790170083-2f9ceadc732d'),
    title: 'Left-chest crest',
    tag: 'Polo',
  },
  {
    img: u('photo-1516762689617-e1cffcef479d'),
    title: 'Bistro apron mark',
    tag: 'Apron',
  },
  {
    img: u('photo-1503342217505-b0a15ec3261c'),
    title: 'Crew uniform run',
    tag: 'Workwear',
  },
  {
    img: u('photo-1521572163474-6864f9cf17ab'),
    title: 'Stacked tee logo',
    tag: 'Apparel',
  },
  {
    img: u('photo-1571945153237-4929e783af4a'),
    title: 'Curved cap front',
    tag: 'Cap',
  },
  {
    img: u('photo-1620799140408-edc6dcb6d633'),
    title: 'Woven patch set',
    tag: 'Patch',
  },
]

export const products = [
  {
    img: u('photo-1586790170083-2f9ceadc732d', 700),
    name: 'Embroidered polo',
    desc: 'Performance piqué, left-chest logo.',
    price: 28,
  },
  {
    img: u('photo-1516762689617-e1cffcef479d', 700),
    name: 'Canvas apron',
    desc: 'Heavy cotton bib, adjustable strap.',
    price: 32,
  },
  {
    img: u('photo-1503342394128-c104d54dba01', 700),
    name: 'Team polo set',
    desc: 'Matched set, per-piece pricing.',
    price: 26,
  },
  {
    img: u('photo-1600857544200-b2f666a9a2ec', 700),
    name: 'Bistro apron',
    desc: 'Short waist apron, front pocket.',
    price: 24,
  },
]

export const aboutImg = u('photo-1556905055-8f358a7a47b2', 900)

export const aboutStats = [
  { num: '12k+', lbl: 'pieces stitched' },
  { num: '48hr', lbl: 'avg turnaround' },
  { num: '15', lbl: 'needle heads' },
]

export const reviews = [
  {
    quote:
      'Our left-chest logo finally looks the same on every polo. The digitizing was spot-on and reorders take one email.',
    name: 'Dana Reyes',
    role: 'Operations Lead, Northwind Logistics',
  },
  {
    quote:
      'Tight tolerances and honest turnaround times. STITCHLAB got our launch merch out the door two days early.',
    name: 'Marcus Bell',
    role: 'Brand Lead, Grover Outdoor',
  },
  {
    quote:
      'Aprons that survive a Friday dinner rush and still look sharp. Stitch quality is genuinely commercial-grade.',
    name: 'Sofia Marín',
    role: 'Owner, Casa Marín',
  },
]

export const quoteSteps = [
  {
    title: 'Send your logo',
    desc: 'Upload artwork in any format — we handle the cleanup and digitizing.',
  },
  {
    title: 'Approve a proof',
    desc: 'We stitch a sew-out and send photos so you sign off before production.',
  },
  {
    title: 'Get it shipped',
    desc: 'Approved files stay on record for fast, identical reorders anytime.',
  },
]
