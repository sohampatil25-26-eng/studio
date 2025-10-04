import type { Scent, ScentFamily } from '@/lib/types';
import { scentFamiliesList } from '@/lib/types';

export const scentFamilies: ScentFamily[] = [...scentFamiliesList];

export const scents: Scent[] = [
  // Top Notes
  { id: '1', name: 'Bergamot', type: 'top', family: 'Citrus', description: 'A fresh, bright, and slightly floral citrus scent.' },
  { id: '2', name: 'Lemon', type: 'top', family: 'Citrus', description: 'Classic, sharp, and zesty citrus aroma.' },
  { id: '3', name: 'Eucalyptus', type: 'top', family: 'Green', description: 'A sharp, medicinal, and camphoraceous scent.' },
  { id: '4', name: 'Peppermint', type: 'top', family: 'Green', description: 'A cool, sharp, and minty fragrance.' },
  { id: '5', name: 'Grapefruit', type: 'top', family: 'Citrus', description: 'A tangy, bittersweet citrus aroma.' },
  { id: '6', name: 'Blackcurrant', type: 'top', family: 'Fruity', description: 'A sharp, tangy, and fruity scent with a green edge.' },

  // Middle Notes
  { id: '7', name: 'Lavender', type: 'middle', family: 'Floral', description: 'A classic floral, herbaceous, and calming aroma.' },
  { id: '8', name: 'Rose', type: 'middle', family: 'Floral', description: 'A timeless, rich, and romantic floral scent.' },
  { id: '9', name: 'Jasmine', type: 'middle', family: 'Floral', description: 'An intoxicatingly sweet, warm, and exotic floral.' },
  { id: '10', name: 'Ylang-Ylang', type: 'middle', family: 'Floral', description: 'A rich, sweet, and slightly fruity floral scent.' },
  { id: '11', name: 'Geranium', type: 'middle', family: 'Floral', description: 'A rosy, slightly minty floral aroma.' },
  { id: '12', name: 'Cinnamon', type: 'middle', family: 'Spicy', description: 'A warm, sweet, and comforting spicy scent.' },
  { id: '13', name: 'Cardamom', type: 'middle', family: 'Spicy', description: 'A sweet, spicy, and slightly woody aroma.' },
  { id: '14', name: 'Neroli', type: 'middle', family: 'Citrus', description: 'A sweet, honeyed floral with green and spicy facets.' },
  { id: '15', name: 'Sea Salt', type: 'middle', family: 'Aquatic', description: 'Fresh, clean, and reminiscent of the ocean breeze.' },
  { id: '16', name: 'Apple', type: 'middle', family: 'Fruity', description: 'Crisp, sweet, and refreshing fruity note.' },

  // Base Notes
  { id: '17', name: 'Sandalwood', type: 'base', family: 'Woody', description: 'A creamy, soft, and rich woody scent.' },
  { id: '18', name: 'Cedarwood', type: 'base', family: 'Woody', description: 'A dry, smoky, and pencil-shavings-like woody aroma.' },
  { id: '19', name: 'Vanilla', type: 'base', family: 'Oriental', description: 'A sweet, cozy, and comforting gourmand scent.' },
  { id: '20', name: 'Patchouli', type: 'base', family: 'Woody', description: 'An earthy, dark, and slightly sweet aroma.' },
  { id: '21', name: 'Vetiver', type: 'base', family: 'Woody', description: 'A dry, earthy, woody, and smoky scent.' },
  { id: '22', name: 'Amber', type: 'base', family: 'Oriental', description: 'A warm, resinous, and slightly sweet scent.' },
  { id: '23', name: 'Musk', type: 'base', family: 'Oriental', description: 'A clean, soft, and skin-like scent that adds longevity.' },
  { id: '24', name: 'Oakmoss', type: 'base', family: 'Green', description: 'An earthy, mossy and rich scent, reminiscent of a forest floor.' },
];
