export type Category = 'Dress Shoes' | 'Boots' | 'Sneakers'

export type Material = 'dark-brown' | 'tan' | 'cream' | 'black'

export interface Product {
  id: number
  name: string
  description: string
  price: number
  category: Category
  material: Material
  badge?: string | null
  query: string
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Classic Oxford',
    description: 'Hand-burnished Italian calfskin with a Goodyear welt.',
    price: 380,
    category: 'Dress Shoes',
    material: 'tan',
    badge: null,
    query: 'oxford dress shoes men',
  },
  {
    id: 2,
    name: 'Linear Trainer',
    description: 'Architectural silhouette with technical mesh and suede.',
    price: 295,
    category: 'Sneakers',
    material: 'cream',
    badge: null,
    query: 'luxury sneakers men white',
  },
  {
    id: 3,
    name: 'Studio Chelsea',
    description: 'Water-resistant suede with a lightweight Vibram sole.',
    price: 420,
    category: 'Boots',
    material: 'tan',
    badge: null,
    query: 'chelsea boots men suede',
  },
  {
    id: 4,
    name: 'Urban Derby',
    description: 'Polished box leather with a contemporary lug sole.',
    price: 350,
    category: 'Dress Shoes',
    material: 'black',
    badge: null,
    query: 'derby shoes men black leather',
  },
  {
    id: 5,
    name: 'Atelier Low',
    description: 'Premium nappa leather with artisanal hand-stitching.',
    price: 275,
    category: 'Sneakers',
    material: 'cream',
    badge: null,
    query: 'white leather sneakers men luxury',
  },
  {
    id: 6,
    name: 'Monk Strap II',
    description: 'Rare textured hides with hand-poured brass buckles.',
    price: 1450,
    category: 'Dress Shoes',
    material: 'dark-brown',
    badge: 'LIMITED EDITION',
    query: 'monk strap shoes men luxury',
  },
  {
    id: 7,
    name: 'Heritage Boot',
    description: 'Full grain leather with a storm welt construction.',
    price: 520,
    category: 'Boots',
    material: 'dark-brown',
    badge: null,
    query: 'heritage boots men leather',
  },
  {
    id: 8,
    name: 'The Penny Loafer',
    description: 'Sleek silhouette with a hand-sewn penny slot.',
    price: 310,
    category: 'Dress Shoes',
    material: 'tan',
    badge: null,
    query: 'penny loafer men brown',
  },
  {
    id: 9,
    name: 'Suede Chukka',
    description: 'Desert-ready suede with a crepe rubber sole.',
    price: 290,
    category: 'Boots',
    material: 'tan',
    badge: null,
    query: 'chukka boots men suede',
  },
]