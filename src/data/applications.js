import {
  Paintbrush,
  Boxes,
  Newspaper,
  Disc,
  Layers,
  Building2,
  Pill,
  Sprout,
} from 'lucide-react'

// Industry-wise applications (placeholder copy — edit freely)
export const applications = [
  {
    slug: 'paints-coatings',
    name: 'Paints & Coatings',
    icon: Paintbrush,
    summary: 'Used in decorative and industrial coatings to improve brightness, opacity, sheen control and cost efficiency.',
    benefits: ['Improved opacity & whiteness', 'Sheen & matting control', 'TiO\u2082 extension', 'Better film build'],
    grades: ['calcite', 'dolomite'],
  },
  {
    slug: 'plastics-polymers',
    name: 'Plastics & Polymers',
    icon: Boxes,
    summary: 'Used in masterbatch, PVC, PP and PE to improve stiffness, processability, dimensional stability and production economics.',
    benefits: ['Higher filler loading', 'Improved impact strength', 'Better dimensional stability', 'Lower cost per part'],
    grades: ['calcite', 'dolomite'],
  },
  {
    slug: 'paper',
    name: 'Paper',
    icon: Newspaper,
    summary: 'Used as a high-brightness filler and coating pigment in writing, printing and packaging papers for smoother, more printable surfaces.',
    benefits: ['Higher brightness & opacity', 'Improved printability', 'Smooth surface finish', 'Cost reduction'],
    grades: ['calcite'],
  },
  {
    slug: 'rubber',
    name: 'Rubber',
    icon: Disc,
    summary: 'Used in technical rubber goods, footwear and compounds as a consistent reinforcing and semi-reinforcing filler.',
    benefits: ['Improved tensile properties', 'Cost-effective bulking', 'Consistent dispersion', 'Good processing'],
    grades: ['calcite', 'dolomite'],
  },
  {
    slug: 'adhesives-sealants',
    name: 'Adhesives & Sealants',
    icon: Layers,
    summary: 'Used in sealants, putties and construction adhesives to control rheology, improve sag resistance and add reinforcement.',
    benefits: ['Thixotropy control', 'Sag resistance', 'Reinforcement', 'Cost optimization'],
    grades: ['calcite', 'dolomite'],
  },
  {
    slug: 'construction',
    name: 'Construction',
    icon: Building2,
    summary: 'Used in wall putty, tile adhesives, dry-mix mortars and joint compounds to improve workability, whiteness and crack resistance.',
    benefits: ['Workability', 'Whiteness', 'Crack resistance', 'High-volume economics'],
    grades: ['calcite', 'dolomite'],
  },
  {
    slug: 'pharma-food',
    name: 'Pharma & Food',
    icon: Pill,
    summary: 'Used in nutraceutical, pharmaceutical and food-contact applications where high purity and consistent quality are essential.',
    benefits: ['High purity', 'Low heavy metals', 'Consistent quality', 'Regulatory compliance'],
    grades: ['calcite'],
  },
  {
    slug: 'agriculture',
    name: 'Agriculture',
    icon: Sprout,
    summary: 'Used for soil conditioning, animal-feed supplementation and pH correction through dependable calcium and magnesium delivery.',
    benefits: ['Soil pH correction', 'Calcium & magnesium supplementation', 'Free-flowing', 'Cost-effective'],
    grades: ['calcite', 'dolomite'],
  },
]

export default applications
