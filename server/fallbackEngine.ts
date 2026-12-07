/**
 * In-process TypeScript fallback culinary engine used ONLY when the container
 * runtime (e.g. a Node-only Cloud Run image) does not have Python installed.
 * Mirrors backend/app/catalog.py and backend/app/services.py identically.
 */

export const KITCHEN_HOURS_DISPLAY = '7:00 AM – 9:30 PM';
export const KITCHEN_TIMEZONE = 'America/Los_Angeles';
export const KITCHEN_ADDRESS = 'Punjab Law Gate';
export const KITCHEN_NEIGHBORHOOD = 'Law Gate, Punjab';
export const KITCHEN_PHONE = '9687472796';
export const KITCHEN_EMAIL = 'prokumaripreeti@mail.com';

const MAX_TOPPINGS = 4;
const MAX_DRESSINGS = 2;

export const SHOWCASE_ITEMS = [
  {
    index: '01 / 06',
    id: 'charred-paneer-tikka-bowl',
    title: 'Charred Paneer Tikka Bowl',
    category: 'Bowls',
    price: 420,
    description:
      'Small-batch artisanal paneer seared in our clay tandoor over turmeric-jeera quinoa, baby spinach, blistered heirloom tomatoes, pickled red onions, and stone-ground mint-coriander chutney.',
    protein_g: 32,
    calories: 590,
    carbs_g: 46,
    fat_g: 29,
    image_url: '/src/assets/images/dish_paneer_tikka_bowl_1796665337469.jpg',
    highlight_note: 'House-pressed paneer · Clay tandoor sear',
    spice_level: 'Medium Smoke',
  },
  {
    index: '02 / 06',
    id: 'spiced-moong-avocado-bowl',
    title: 'Spiced Moong & Avocado Bowl',
    category: 'Bowls',
    price: 390,
    description:
      '24-hour sprouted green moong tempered with crackling curry leaves and black mustard seeds, ripe avocado, caramelized sweet potato, sesame ragi crisps, and bright tamarind-ginger vinaigrette.',
    protein_g: 24,
    calories: 520,
    carbs_g: 54,
    fat_g: 22,
    image_url: '/src/assets/images/dish_moong_avocado_bowl_1796665338518.jpg',
    highlight_note: 'Live-tempered curry leaf tadka · 100% Plant-forward',
    spice_level: 'Warm & Bright',
  },
  {
    index: '03 / 06',
    id: 'tandoori-chicken-harvest-bowl',
    title: 'Tandoori Chicken Harvest Bowl',
    category: 'Bowls',
    price: 460,
    description:
      'Free-range chicken thighs marinated in hung yogurt and Kashmiri chili, brushed with grass-fed A2 ghee over forbidden black rice and foxtail millet, charred broccoli, pomegranate, and cucumber raita.',
    protein_g: 42,
    calories: 610,
    carbs_g: 48,
    fat_g: 25,
    image_url: '/src/assets/images/dish_tandoori_chicken_bowl_1796665338164.jpg',
    highlight_note: '42g clean protein · Brushed with A2 cultured ghee',
    spice_level: 'Balanced Heat',
  },
  {
    index: '04 / 06',
    id: 'alphonso-chia-smoothie-bowl',
    title: 'Alphonso Chia Smoothie Bowl',
    category: 'Smoothie Bowls',
    price: 340,
    description:
      'Velvety Ratnagiri Alphonso mango puree layered over coconut-chia pudding, finished with ghee-toasted makhana, crushed pistachios, Kashmiri saffron strands, fresh figs, and cardamom granola.',
    protein_g: 16,
    calories: 430,
    carbs_g: 58,
    fat_g: 15,
    image_url: '/src/assets/images/dish_alphonso_chia_bowl_1796665337461.jpg',
    highlight_note: 'Ratnagiri Alphonso · Zero refined sugar',
    spice_level: 'Sweet Botanical',
  },
  {
    index: '05 / 06',
    id: 'black-chana-millet-bowl',
    title: 'Black Chana & Millet Bowl',
    category: 'Bowls',
    price: 360,
    description:
      'Slow-simmered desi kala chana in roasted cumin and dried mango masala over warm ragi and sorghum millet, crispy caramelized shallots, charred lacinato kale, and ruby kokum-garlic emulsion.',
    protein_g: 26,
    calories: 540,
    carbs_g: 62,
    fat_g: 19,
    image_url: '/src/assets/images/dish_black_chana_millet_1796665338740.jpg',
    highlight_note: 'Heirloom ragi & sorghum · Coastal kokum tang',
    spice_level: 'Earthy Masala',
  },
  {
    index: '06 / 06',
    id: 'amla-mint-cold-pressed-elixir',
    title: 'Amla Mint Cold-Pressed Elixir',
    category: 'Cold-Pressed',
    price: 180,
    description:
      'Hydraulic cold-pressed wild Indian gooseberry (amla), crushed garden mint, young ginger root, and kala namak pressed fresh every morning for raw vitamin C and clean hydration.',
    protein_g: 2,
    calories: 75,
    carbs_g: 17,
    fat_g: 0,
    image_url: '/src/assets/images/dish_amla_mint_elixir_1796665338307.jpg',
    highlight_note: 'Pressed at 38°F · Never pasteurized',
    spice_level: 'Crisp Ginger',
  },
];

export const STATION_STEPS = [
  {
    step: '01',
    title: 'Warm Grains & Living Sprouts',
    subtitle: 'Foundation',
    description:
      'Steamed in small 45-minute batches: whole-grain ragi millet, jeera-turmeric quinoa, black forbidden rice, or 24-hour sprouted green moong.',
    station_tag: 'Steamer & Sprout Bar',
  },
  {
    step: '02',
    title: 'Tandoor Fire & Tadka Proteins',
    subtitle: 'Core Protein',
    description:
      'Charred artisanal paneer, free-range tandoori chicken, or slow-braised kala chana finished with live-fire smoke and grass-fed A2 ghee.',
    station_tag: 'Clay Tandoor',
  },
  {
    step: '03',
    title: 'Dawn-Prepped Greens & Roots',
    subtitle: 'Harvest Produce',
    description:
      'Crisp baby spinach, charred lacinato kale, blistered heirloom tomatoes, and roasted sweet potato chopped fresh before service—never held overnight.',
    station_tag: 'Cold Produce Prep',
  },
  {
    step: '04',
    title: 'Heritage Crunch & Botanicals',
    subtitle: 'Texture Layer',
    description:
      'Ghee-toasted Mithila makhana, sesame-ragi crisps, crispy shallots, pepitas, and ruby pomegranate jewels for crisp contrast in every forkful.',
    station_tag: 'Dry Pantry',
  },
  {
    step: '05',
    title: 'Stone-Ground Chutneys & Dressings',
    subtitle: 'Finishing Pour',
    description:
      'Cold-blended mint-coriander chutney, tangy kokum-garlic emulsion, tamarind-ginger vinaigrette, and whipped cucumber raita.',
    station_tag: 'Silbatta Finish',
  },
];

export const SUPER_INGREDIENTS = [
  {
    id: 'moong-sprouts',
    name: 'Moong Sprouts',
    origin: '24-Hour Soaked & Germinated',
    category: 'Living Legume',
    tagline: 'Living plant enzymes tempered with mustard and curry leaf.',
    description:
      'Whole green mung beans soaked in filtered water and sprouted in cotton cloths for 24 hours, boosting bioavailable protein while keeping digestion effortless.',
    key_benefit: 'High-bioavailability plant protein & prebiotic fiber',
    pairing_note: 'Tempered to order in crackling curry leaf & black mustard oil',
    nutrition_highlight: '14g protein · 180 kcal per serving',
    botanical_code: 'VIGNA RADIATA',
  },
  {
    id: 'ragi-finger-millet',
    name: 'Ragi / Finger Millet',
    origin: 'Deccan Dryland Harvest',
    category: 'Ancient Grain',
    tagline: 'Earth-grown, gluten-free millet rich in natural calcium.',
    description:
      'Naturally drought-resilient heirloom finger millet stone-milled for our crisps and steamed whole as a nutty, low-glycemic grain base.',
    key_benefit: '3x the calcium of wheat with slow-release complex carbs',
    pairing_note: 'Pairs with slow-simmered black chana & kokum dressing',
    nutrition_highlight: 'Low GI · Rich in iron & calcium',
    botanical_code: 'ELEUSINE CORACANA',
  },
  {
    id: 'cold-pressed-amla',
    name: 'Cold-Pressed Amla',
    origin: 'Pratapgarh Orchard Harvest',
    category: 'Immunity Fruit',
    tagline: 'Wild Indian gooseberry pressed cold before sunrise.',
    description:
      'Tart, tannin-rich wild amla hydraulic-pressed with fresh mint and young ginger so heat-sensitive polyphenols and vitamin C stay intact.',
    key_benefit: 'Concentrated natural vitamin C & cellular antioxidants',
    pairing_note: 'Bottled raw in our Amla Mint Elixir and citrus tonics',
    nutrition_highlight: '600mg natural Vit-C equivalent per 100g',
    botanical_code: 'PHYLLANTHUS EMBLICA',
  },
  {
    id: 'artisanal-paneer',
    name: 'Artisanal Paneer',
    origin: 'Pasture-Raised Milk',
    category: 'Cultured Dairy',
    tagline: 'Pressed warm in-house with lime and whey—never rubbery.',
    description:
      'Coagulated each morning from whole grass-fed milk using fresh lemon juice, pressed under granite weights, and marinated in turmeric and ajwain.',
    key_benefit: 'Complete slow-digesting dairy protein with clean fats',
    pairing_note: 'Seared over white-hot clay coals for blistered edges',
    nutrition_highlight: '22g protein · Zero stabilizers',
    botanical_code: 'FRESH CURD CHEESE',
  },
  {
    id: 'roasted-makhana',
    name: 'Roasted Makhana',
    origin: 'Mithila Wetland Fox Nuts',
    category: 'Puffed Seed',
    tagline: 'Crisp popped lotus seeds toasted gently in cultured A2 ghee.',
    description:
      'Harvested from lotus ponds and popped over cast iron before a light toss in cultured A2 ghee, pink Himalayan salt, and Tellicherry pepper.',
    key_benefit: 'Light, airy crunch rich in magnesium and trace minerals',
    pairing_note: 'Crowns both our Alphonso Chia Bowl and savory grain bowls',
    nutrition_highlight: 'Low calorie crunch · Zero seed oils',
    botanical_code: 'EURYALE FEROX',
  },
  {
    id: 'chia-and-flax',
    name: 'Chia & Flax',
    origin: 'Cold-Milled Seed Blend',
    category: 'Omega Seeds',
    tagline: 'Hydrated chia pearls and golden flax for sustained mornings.',
    description:
      'Black chia soaked overnight in single-origin coconut milk alongside cold-ground flaxseed, delivering clean omega-3 fatty acids and silkiness.',
    key_benefit: 'Plant-based omega-3 ALA and soluble mucilage fiber',
    pairing_note: 'Base of our Alphonso Chia & Rose Pistachio Smoothie Bowls',
    nutrition_highlight: '5g omega-3 & 10g fiber per bowl',
    botanical_code: 'SALVIA HISPANICA',
  },
  {
    id: 'curry-leaf-mustard',
    name: 'Curry Leaf & Mustard',
    origin: 'South Indian Aromatic Tadka',
    category: 'Tempering Spice',
    tagline: 'Fresh green leaves bloomed in hot ghee to unlock aromatics.',
    description:
      'Freshly stripped kari patta leaves and brown rai mustard seeds bloomed for seconds in hot A2 ghee—our kitchen’s signature aromatic finish.',
    key_benefit: 'Essential volatile oils that aid digestion & nutrient uptake',
    pairing_note: 'Finished tableside over Spiced Moong & Avocado Bowls',
    nutrition_highlight: 'Fresh leaf infusion · Zero artificial extracts',
    botanical_code: 'MURRAYA KOENIGII',
  },
  {
    id: 'kokum-and-jeera',
    name: 'Kokum & Jeera',
    origin: 'Konkan Coast & Unjha Cumin',
    category: 'Coastal Tang',
    tagline: 'Sun-dried purple kokum rinds steeped with toasted cumin.',
    description:
      'Wild Konkan kokum imparts a bright ruby acidity far gentler than vinegar, balanced by dry-toasted, mortar-crushed Unjha cumin seeds.',
    key_benefit: 'Cooling coastal acidity rich in garcinol & digestive warmth',
    pairing_note: 'Emulsified into our Kokum-Garlic Dressing & Solkadhi',
    nutrition_highlight: 'Ferment-friendly · No refined vinegar',
    botanical_code: 'GARCINIA INDICA',
  },
  {
    id: 'saffron-and-cardamom',
    name: 'Saffron & Cardamom',
    origin: 'Pampore & Idukki Estates',
    category: 'Aromatic Spice',
    tagline: 'Hand-picked red stigmas and freshly cracked green pods.',
    description:
      'Mongra-grade Kashmiri saffron bloomed in warm coconut cream meets fragrant green Malabar cardamom ground daily for smoothie bowls and sweets.',
    key_benefit: 'Mood-brightening crocins and gentle aromatic warmth',
    pairing_note: 'Infused into Alphonso Chia Bowls and Date-Nut Laddoos',
    nutrition_highlight: 'Single-estate whole spice · Milled daily',
    botanical_code: 'CROCUS SATIVUS',
  },
];

export const MENU_CATEGORIES = [
  'Bowls',
  'Wraps',
  'Smoothie Bowls',
  'Cold-Pressed',
  'Sweets',
];

export const MENU_ITEMS = [
  {
    id: 'menu-charred-paneer-tikka-bowl',
    name: 'Charred Paneer Tikka Bowl',
    category: 'Bowls',
    price: 420,
    calories: 590,
    protein_g: 32,
    description:
      'Tandoor-seared paneer, turmeric-jeera quinoa, baby spinach, blistered tomatoes & mint-coriander chutney.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    image_url: '/src/assets/images/dish_paneer_tikka_bowl_1796665337469.jpg',
  },
  {
    id: 'menu-spiced-moong-avocado-bowl',
    name: 'Spiced Moong & Avocado Bowl',
    category: 'Bowls',
    price: 390,
    calories: 520,
    protein_g: 24,
    description:
      'Sprouted green moong with curry leaf tadka, avocado, roasted sweet potato, ragi crisps & tamarind vinaigrette.',
    dietary: ['Vegan', 'Gluten-Free'],
    image_url: '/src/assets/images/dish_moong_avocado_bowl_1796665338518.jpg',
  },
  {
    id: 'menu-tandoori-chicken-harvest-bowl',
    name: 'Tandoori Chicken Harvest Bowl',
    category: 'Bowls',
    price: 460,
    calories: 610,
    protein_g: 42,
    description:
      'A2-ghee glazed tandoori chicken, forbidden black rice & millet, charred broccoli, pomegranate & cucumber raita.',
    dietary: ['High-Protein', 'Gluten-Free'],
    image_url: '/src/assets/images/dish_tandoori_chicken_bowl_1796665338164.jpg',
  },
  {
    id: 'menu-black-chana-millet-bowl',
    name: 'Black Chana & Millet Bowl',
    category: 'Bowls',
    price: 360,
    calories: 540,
    protein_g: 26,
    description:
      'Roasted cumin kala chana, warm ragi-sorghum millet, charred kale, crispy shallots & kokum-garlic dressing.',
    dietary: ['Vegan', 'Gluten-Free'],
    image_url: '/src/assets/images/dish_black_chana_millet_1796665338740.jpg',
  },
  {
    id: 'menu-paneer-kathi-roll',
    name: 'Smoked Paneer & Mint Kathi Wrap',
    category: 'Wraps',
    price: 320,
    calories: 530,
    protein_g: 27,
    description:
      'Whole-grain bajra & wheat paratha wrapped around charred paneer, pickled shallots, cabbage slaw & green chutney.',
    dietary: ['Vegetarian'],
    image_url: '/src/assets/images/wrap_paneer_kathi_1796666207881.jpg',
  },
  {
    id: 'menu-tandoori-chicken-roti-wrap',
    name: 'Charred Chicken & Raita Roti Wrap',
    category: 'Wraps',
    price: 350,
    calories: 560,
    protein_g: 36,
    description:
      'Tandoor chicken strips, crunchy cucumber-mint raita, baby arugula, and pickled red onion in warm multigrain roti.',
    dietary: ['High-Protein'],
    image_url: '/src/assets/images/wrap_tandoori_chicken_1796666208658.jpg',
  },
  {
    id: 'menu-moong-masala-wrap',
    name: 'Sprouted Moong & Sweet Potato Wrap',
    category: 'Wraps',
    price: 290,
    calories: 470,
    protein_g: 20,
    description:
      'Tempered moong sprouts, spiced roasted sweet potato, avocado smash, and tamarind-ginger drizzle in ragi flatbread.',
    dietary: ['Vegan'],
    image_url: '/src/assets/images/wrap_paneer_kathi_1796666207881.jpg',
  },
  {
    id: 'menu-alphonso-chia-smoothie-bowl',
    name: 'Alphonso Chia Smoothie Bowl',
    category: 'Smoothie Bowls',
    price: 340,
    calories: 430,
    protein_g: 16,
    description:
      'Ratnagiri Alphonso mango puree, coconut-chia pudding, ghee-roasted makhana, pistachios, saffron & fresh figs.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    image_url: '/src/assets/images/dish_alphonso_chia_bowl_1796665337461.jpg',
  },
  {
    id: 'menu-rose-pistachio-berry-bowl',
    name: 'Damask Rose & Jamun Chia Bowl',
    category: 'Smoothie Bowls',
    price: 350,
    calories: 410,
    protein_g: 15,
    description:
      'Blackberry-jamun & coconut chia base topped with rosewater cashew cream, toasted flax, cardamom granola & berries.',
    dietary: ['Vegan', 'Gluten-Free'],
    image_url: '/src/assets/images/smoothie_rose_jamun_1796666209503.jpg',
  },
  {
    id: 'menu-cacao-ashwagandha-bowl',
    name: 'Cacao, Date & Almond Butter Bowl',
    category: 'Smoothie Bowls',
    price: 360,
    calories: 465,
    protein_g: 18,
    description:
      'Raw cacao & Medjool date smoothie bowl with roasted almond butter, puffed amaranth, cacao nibs & sea salt.',
    dietary: ['Vegan', 'Gluten-Free'],
    image_url: '/src/assets/images/smoothie_cacao_date_1796666209462.jpg',
  },
  {
    id: 'menu-amla-mint-elixir',
    name: 'Amla Mint Cold-Pressed Elixir',
    category: 'Cold-Pressed',
    price: 180,
    calories: 75,
    protein_g: 2,
    description:
      'Wild Indian gooseberry, fresh garden mint, young ginger root & Himalayan pink salt pressed cold each morning.',
    dietary: ['Vegan', 'Raw'],
    image_url: '/src/assets/images/dish_amla_mint_elixir_1796665338307.jpg',
  },
  {
    id: 'menu-kokum-jeera-cooler',
    name: 'Kokum & Roasted Jeera Cooler',
    category: 'Cold-Pressed',
    price: 160,
    calories: 65,
    protein_g: 1,
    description:
      'Steeped Konkan kokum petals, toasted cumin infusion, lime juice & sparkling mineral water over crushed ice.',
    dietary: ['Vegan', 'Zero Added Sugar'],
    image_url: '/src/assets/images/drink_kokum_chaas_1796666210871.jpg',
  },
  {
    id: 'menu-haldi-ginger-tonic',
    name: 'Raw Turmeric & Black Pepper Shot',
    category: 'Cold-Pressed',
    price: 120,
    calories: 40,
    protein_g: 1,
    description:
      'Cold-pressed heirloom turmeric root, Peruvian ginger, Meyer lemon, and cracked Tellicherry black pepper.',
    dietary: ['Vegan', 'Raw'],
    image_url: '/src/assets/images/dish_amla_mint_elixir_1796665338307.jpg',
  },
  {
    id: 'menu-spiced-buttermilk-chaas',
    name: 'Heirloom Mint & Curry Leaf Chaas',
    category: 'Cold-Pressed',
    price: 150,
    calories: 110,
    protein_g: 6,
    description:
      'Probiotic cultured yogurt whipped light with roasted cumin, fresh cilantro, curry leaf, and ginger.',
    dietary: ['Vegetarian', 'Probiotic'],
    image_url: '/src/assets/images/drink_kokum_chaas_1796666210871.jpg',
  },
  {
    id: 'menu-saffron-date-laddoo',
    name: 'Saffron Pistachio Date Laddoo (2 pcs)',
    category: 'Sweets',
    price: 140,
    calories: 210,
    protein_g: 6,
    description:
      'Hand-rolled Medjool dates, roasted cashews, pistachios, green cardamom, and Kashmiri saffron dusted in coconut.',
    dietary: ['Vegan', 'Refined-Sugar-Free'],
    image_url: '/src/assets/images/sweet_saffron_laddoo_1796666210882.jpg',
  },
  {
    id: 'menu-besan-ghee-barfi',
    name: 'Cultured Ghee & Ragi Besan Bite',
    category: 'Sweets',
    price: 150,
    calories: 230,
    protein_g: 7,
    description:
      'Slow-roasted chickpea & ragi flour folded into golden A2 ghee, organic jaggery, and toasted almonds.',
    dietary: ['Vegetarian', 'Gluten-Free'],
    image_url: '/src/assets/images/sweet_saffron_laddoo_1796666210882.jpg',
  },
  {
    id: 'menu-cardamom-makhana-kheer',
    name: 'Chilled Makhana & Almond Kheer Cup',
    category: 'Sweets',
    price: 190,
    calories: 260,
    protein_g: 8,
    description:
      'Slow-simmered lotus seeds in spiced almond-coconut milk sweetened lightly with palm jaggery and saffron.',
    dietary: ['Vegan', 'Gluten-Free'],
    image_url: '/src/assets/images/dish_alphonso_chia_bowl_1796665337461.jpg',
  },
];

interface BowlOption {
  id: string;
  name: string;
  group: 'base' | 'protein' | 'topping' | 'dressing';
  price: number;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  note: string;
}

export const BOWL_OPTIONS: BowlOption[] = [
  {
    id: 'base-jeera-quinoa',
    name: 'Turmeric Jeera Quinoa',
    group: 'base',
    price: 160,
    calories: 210,
    protein_g: 8,
    carbs_g: 36,
    fat_g: 4,
    note: 'Fluffy heirloom quinoa toasted with cumin & turmeric',
  },
  {
    id: 'base-ragi-millet',
    name: 'Ragi & Foxtail Millet',
    group: 'base',
    price: 150,
    calories: 195,
    protein_g: 7,
    carbs_g: 38,
    fat_g: 2,
    note: 'Mineral-rich ancient Indian millet steamed light',
  },
  {
    id: 'base-moong-greens',
    name: 'Sprouted Moong & Baby Spinach',
    group: 'base',
    price: 170,
    calories: 165,
    protein_g: 12,
    carbs_g: 24,
    fat_g: 2,
    note: '24-hour germinated mung beans on crisp spinach',
  },
  {
    id: 'base-forbidden-rice',
    name: 'Forbidden Black Rice & Kale',
    group: 'base',
    price: 175,
    calories: 225,
    protein_g: 6,
    carbs_g: 42,
    fat_g: 3,
    note: 'Nutty heirloom black rice tossed with charred kale',
  },
  {
    id: 'prot-charred-paneer',
    name: 'Charred Artisanal Paneer',
    group: 'protein',
    price: 160,
    calories: 240,
    protein_g: 22,
    carbs_g: 4,
    fat_g: 15,
    note: 'House-pressed paneer seared in clay tandoor',
  },
  {
    id: 'prot-tandoori-chicken',
    name: 'Free-Range Tandoori Chicken',
    group: 'protein',
    price: 190,
    calories: 235,
    protein_g: 32,
    carbs_g: 3,
    fat_g: 10,
    note: 'Yogurt & Kashmiri chili marinated, A2 ghee glazed',
  },
  {
    id: 'prot-kala-chana',
    name: 'Masala Black Chana',
    group: 'protein',
    price: 120,
    calories: 195,
    protein_g: 15,
    carbs_g: 29,
    fat_g: 3,
    note: 'Slow-simmered desi chickpeas with roasted amchur',
  },
  {
    id: 'prot-tempeh-tikka',
    name: 'Tempered Tofu & Moong Tikka',
    group: 'protein',
    price: 145,
    calories: 205,
    protein_g: 19,
    carbs_g: 8,
    fat_g: 11,
    note: 'Organic sprouted tofu grilled with ajwain & ginger',
  },
  {
    id: 'top-makhana',
    name: 'Ghee-Roasted Makhana',
    group: 'topping',
    price: 45,
    calories: 55,
    protein_g: 2,
    carbs_g: 7,
    fat_g: 2,
    note: 'Crisp Mithila lotus seeds with Tellicherry pepper',
  },
  {
    id: 'top-ragi-crisps',
    name: 'Sesame Ragi Crisps',
    group: 'topping',
    price: 35,
    calories: 65,
    protein_g: 2,
    carbs_g: 9,
    fat_g: 3,
    note: 'Baked finger-millet crackers with toasted sesame',
  },
  {
    id: 'top-avocado',
    name: 'Fanned California Avocado',
    group: 'topping',
    price: 75,
    calories: 110,
    protein_g: 2,
    carbs_g: 6,
    fat_g: 10,
    note: 'Half ripe avocado with flaky sea salt',
  },
  {
    id: 'top-blistered-tomatoes',
    name: 'Blistered Heirloom Tomatoes',
    group: 'topping',
    price: 35,
    calories: 35,
    protein_g: 1,
    carbs_g: 6,
    fat_g: 1,
    note: 'Tandoor-kissed cherry tomatoes with thyme',
  },
  {
    id: 'top-pomegranate',
    name: 'Ruby Pomegranate Jewels',
    group: 'topping',
    price: 45,
    calories: 45,
    protein_g: 1,
    carbs_g: 10,
    fat_g: 0,
    note: 'Bright sweet-tart arils for fresh pop',
  },
  {
    id: 'top-pickled-onions',
    name: 'Kokum-Pickled Red Onions',
    group: 'topping',
    price: 25,
    calories: 20,
    protein_g: 0,
    carbs_g: 4,
    fat_g: 0,
    note: 'Quick-cured in Konkan kokum & pink salt',
  },
  {
    id: 'top-sweet-potato',
    name: 'Roasted Jeera Sweet Potato',
    group: 'topping',
    price: 45,
    calories: 85,
    protein_g: 2,
    carbs_g: 18,
    fat_g: 1,
    note: 'Caramelized cubes dusted with toasted cumin',
  },
  {
    id: 'top-crispy-shallots',
    name: 'Crispy Caramelized Shallots',
    group: 'topping',
    price: 30,
    calories: 60,
    protein_g: 1,
    carbs_g: 7,
    fat_g: 3,
    note: 'Savory golden birista shallots',
  },
  {
    id: 'dr-mint-coriander',
    name: 'Stone-Ground Mint Chutney',
    group: 'dressing',
    price: 25,
    calories: 45,
    protein_g: 1,
    carbs_g: 4,
    fat_g: 3,
    note: 'Fresh mint, cilantro, green chili & lemon',
  },
  {
    id: 'dr-tamarind-ginger',
    name: 'Tamarind-Ginger Vinaigrette',
    group: 'dressing',
    price: 25,
    calories: 60,
    protein_g: 0,
    carbs_g: 8,
    fat_g: 3,
    note: 'Sweet-tangy tamarind pulp with cold-pressed olive oil',
  },
  {
    id: 'dr-kokum-garlic',
    name: 'Kokum-Garlic Emulsion',
    group: 'dressing',
    price: 35,
    calories: 65,
    protein_g: 1,
    carbs_g: 5,
    fat_g: 5,
    note: 'Coastal ruby kokum blended with roasted garlic',
  },
  {
    id: 'dr-cucumber-raita',
    name: 'Whipped Cucumber & Mint Raita',
    group: 'dressing',
    price: 35,
    calories: 55,
    protein_g: 3,
    carbs_g: 4,
    fat_g: 3,
    note: 'Cooling probiotic yogurt with toasted jeera',
  },
  {
    id: 'dr-a2-ghee-tadka',
    name: 'Warm A2 Ghee & Curry Leaf Drizzle',
    group: 'dressing',
    price: 50,
    calories: 95,
    protein_g: 0,
    carbs_g: 0,
    fat_g: 11,
    note: 'Grass-fed cultured ghee infused with mustard & curry leaf',
  },
];

const OPTION_MAP = new Map<string, BowlOption>(BOWL_OPTIONS.map((o) => [o.id, o]));

export function getKitchenStatus() {
  const now = new Date();
  const fmtTime = new Intl.DateTimeFormat('en-US', {
    timeZone: KITCHEN_TIMEZONE,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: KITCHEN_TIMEZONE,
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '12') % 24;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
  const totalMinutes = hour * 60 + minute;

  const isOpen = totalMinutes >= 7 * 60 && totalMinutes < 21 * 60 + 30;
  const nextTransition = isOpen
    ? 'Closes today at 9:30 PM'
    : totalMinutes < 7 * 60
      ? 'Opens today at 7:00 AM'
      : 'Opens tomorrow at 7:00 AM';

  return {
    is_open: isOpen,
    status_label: isOpen ? 'OPEN NOW' : 'CLOSED',
    hours_display: KITCHEN_HOURS_DISPLAY,
    current_time_display: fmtTime,
    next_transition: nextTransition,
    timezone: KITCHEN_TIMEZONE,
    address: KITCHEN_ADDRESS,
    neighborhood: KITCHEN_NEIGHBORHOOD,
    phone: KITCHEN_PHONE,
    email: KITCHEN_EMAIL,
  };
}

export function getBuilderOptions() {
  return {
    bases: BOWL_OPTIONS.filter((o) => o.group === 'base'),
    proteins: BOWL_OPTIONS.filter((o) => o.group === 'protein'),
    toppings: BOWL_OPTIONS.filter((o) => o.group === 'topping'),
    dressings: BOWL_OPTIONS.filter((o) => o.group === 'dressing'),
    limits: {
      max_toppings: MAX_TOPPINGS,
      max_dressings: MAX_DRESSINGS,
    },
  };
}

export function calculateCustomBowl(payload: {
  base_id?: string;
  protein_id?: string;
  topping_ids?: string[];
  dressing_ids?: string[];
}) {
  const base = payload.base_id ? OPTION_MAP.get(payload.base_id) : undefined;
  if (!base || base.group !== 'base') {
    throw new Error(`Invalid bowl base selection: '${payload.base_id ?? ''}'.`);
  }

  const protein = payload.protein_id ? OPTION_MAP.get(payload.protein_id) : undefined;
  if (!protein || protein.group !== 'protein') {
    throw new Error(`Invalid bowl protein selection: '${payload.protein_id ?? ''}'.`);
  }

  const uniqueToppings = Array.from(new Set(payload.topping_ids ?? []));
  if (uniqueToppings.length > MAX_TOPPINGS) {
    throw new Error(`Please select at most ${MAX_TOPPINGS} crunch or produce toppings.`);
  }
  const toppings = uniqueToppings.map((id) => {
    const opt = OPTION_MAP.get(id);
    if (!opt || opt.group !== 'topping') {
      throw new Error(`Invalid bowl topping selection: '${id}'.`);
    }
    return opt;
  });

  const uniqueDressings = Array.from(new Set(payload.dressing_ids ?? []));
  if (uniqueDressings.length > MAX_DRESSINGS) {
    throw new Error(`Please select at most ${MAX_DRESSINGS} stone-ground dressings.`);
  }
  const dressings = uniqueDressings.map((id) => {
    const opt = OPTION_MAP.get(id);
    if (!opt || opt.group !== 'dressing') {
      throw new Error(`Invalid bowl dressing selection: '${id}'.`);
    }
    return opt;
  });

  const chosen = [base, protein, ...toppings, ...dressings];
  const total_price = chosen.reduce((s, item) => s + item.price, 0);
  const calories = chosen.reduce((s, item) => s + item.calories, 0);
  const protein_g = chosen.reduce((s, item) => s + item.protein_g, 0);
  const carbs_g = chosen.reduce((s, item) => s + item.carbs_g, 0);
  const fat_g = chosen.reduce((s, item) => s + item.fat_g, 0);

  return {
    base,
    protein,
    toppings,
    dressings,
    total_price,
    calories,
    protein_g,
    carbs_g,
    fat_g,
    item_count: chosen.length,
    summary_label: `${base.name} · ${protein.name}`,
  };
}

export function getBootstrapPayload() {
  return {
    showcase: SHOWCASE_ITEMS,
    stations: STATION_STEPS,
    supers: SUPER_INGREDIENTS,
    menu: {
      categories: MENU_CATEGORIES,
      items: MENU_ITEMS,
    },
    builder: getBuilderOptions(),
    status: getKitchenStatus(),
  };
}

export function getFilteredMenu(category?: string | null) {
  const normalized = category?.trim();
  const items =
    !normalized || normalized.toLowerCase() === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter(
          (item) => item.category.toLowerCase() === normalized.toLowerCase(),
        );
  return {
    categories: MENU_CATEGORIES,
    active_category: normalized || 'All',
    items,
  };
}
