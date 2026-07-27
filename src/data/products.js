// =============================================================
// Deca Microns product range — Calcite & Dolomite.
// Both available uncoated or stearic-acid coated.
// Particle size: D97 selectable from 8 to 25 microns.
// (Placeholder specs — edit freely.)
// =============================================================

import images from '../config/images.js'

export const products = [
  {
    slug: 'calcite',
    name: 'Calcite Powder',
    formula: 'CaCO\u2083',
    mineral: 'Ground Calcium Carbonate',
    image: images.powderWhite,
    intro:
      'A naturally white, chemically inert ground calcium carbonate prized for its brightness, low oil absorption and consistent particle geometry.',
    description:
      'Calcite powder is finely crushed calcium carbonate (CaCO₃). Prized for its exceptional brightness, this high-purity white mineral is a versatile, cost-cutting industrial filler. It boosts opacity in paints and improves strength in plastics, paper, and rubber. It also acts as a melting flux in ceramics, serves as a vital calcium supplement in animal feed, and raises pH in acidic soils.',
    highlights: [
      { label: 'Whiteness', value: '96%' },
      { label: 'D97 Range', value: '8\u201324 \u00b5m' },
      { label: 'CaCO\u2083', value: '92%' },
    ],
    specs: {
      'Chemical Formula': 'CaCO\u2083',
      'CaCO\u2083 Content': '\u2265 92%',
      Whiteness: '94 \u2013 96%',
      'Brightness (ISO)': '92 \u2013 96%',
      'Particle Size (D97)': '8 \u2013 24 \u00b5m (selectable)',
      'Oil Absorption': '14 \u2013 20 g/100g',
      Moisture: '\u2264 0.2%',
      'Specific Gravity': '2.7 g/cm\u00b3',
      'Mohs Hardness': '3.0',
      'pH (10% slurry)': '9.0 \u2013 9.5',
    },
    packaging: ['25 kg bags','30 kg bags', '40 kg bags', '50 kg bags', '500 Kg jumbo bags'],
  },
  {
    slug: 'dolomite',
    name: 'Dolomite Powder',
    formula: 'CaMg(CO\u2083)\u2082',
    mineral: 'Calcium Magnesium Carbonate',
    image: images.texture,
    intro:
      'A double carbonate of calcium and magnesium offering higher hardness, good whiteness and a valuable magnesium contribution.',
    description:
      'Dolomite powder is crushed calcium magnesium carbonate (CaMg(CO₃)₂). This fine, white mineral is a cost-effective, stable functional filler. It boosts durability and opacity in paints, while improving strength and lowering costs in plastics and rubber. In glass and ceramics, it acts as a melting flux. It strengthens construction materials and serves as an agricultural soil conditioner, raising pH and supplying essential nutrients.',
    highlights: [
      { label: 'MgO', value: '19\u201321%' },
      { label: 'D97 Range', value: '8\u201325 \u00b5m' },
      { label: 'Whiteness', value: '97%+' },
    ],
    specs: {
      'Chemical Formula': 'CaMg(CO\u2083)\u2082',
      'CaO Content': '30 \u2013 32%',
      'MgO Content': '19 \u2013 21%',
      Whiteness: '95 \u2013 97%',
      'Particle Size (D97)': '8 \u2013 25 \u00b5m (selectable)',
      'Acid Insolubles': '< 1%',
      Moisture: '\u2264 0.2%',
      'Specific Gravity': '2.85 g/cm\u00b3',
      'Mohs Hardness': '3.5 \u2013 4.0',
      'pH (10% slurry)': '9.0 \u2013 9.5',
    },
    packaging: ['25 kg bags','30 kg bags', '40 kg bags', '50 kg bags', '500 Kg jumbo bags'],
  },
]

// Both products can be supplied with a stearic-acid surface coating.
export const coatingNote = 'Available uncoated or surface-coated with 0.5\u20131.5% stearic acid.'

export const getProduct = (slug) => products.find((p) => p.slug === slug)

export default products
