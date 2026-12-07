export type MenuCategory =
  | 'Bowls'
  | 'Wraps'
  | 'Smoothie Bowls'
  | 'Cold-Pressed'
  | 'Sweets';

export interface ShowcaseItem {
  index: string;
  id: string;
  title: string;
  category: string;
  price: number;
  description: string;
  protein_g: number;
  calories: number;
  carbs_g: number;
  fat_g: number;
  image_url: string;
  highlight_note: string;
  spice_level: string;
}

export interface StationStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  station_tag: string;
}

export interface SuperIngredient {
  id: string;
  name: string;
  origin: string;
  category: string;
  tagline: string;
  description: string;
  key_benefit: string;
  pairing_note: string;
  nutrition_highlight: string;
  botanical_code: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  calories: number;
  protein_g: number;
  description: string;
  dietary: string[];
  image_url?: string | null;
}

export interface BowlOption {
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

export interface BowlBuilderOptions {
  bases: BowlOption[];
  proteins: BowlOption[];
  toppings: BowlOption[];
  dressings: BowlOption[];
  limits: {
    max_toppings: number;
    max_dressings: number;
  };
}

export interface BowlSelectionPayload {
  base_id: string;
  protein_id: string;
  topping_ids: string[];
  dressing_ids: string[];
}

export interface BowlCalculationResult {
  base: BowlOption;
  protein: BowlOption;
  toppings: BowlOption[];
  dressings: BowlOption[];
  total_price: number;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  item_count: number;
  summary_label: string;
}

export interface KitchenStatus {
  is_open: boolean;
  status_label: 'OPEN NOW' | 'CLOSED';
  hours_display: string;
  current_time_display: string;
  next_transition: string;
  timezone: string;
  address: string;
  neighborhood: string;
  phone: string;
  email: string;
}

export interface BootstrapPayload {
  showcase: ShowcaseItem[];
  stations: StationStep[];
  supers: SuperIngredient[];
  menu: {
    categories: MenuCategory[];
    items: MenuItem[];
  };
  builder: BowlBuilderOptions;
  status: KitchenStatus;
}

export interface CartItem {
  key: string;
  name: string;
  subtitle: string;
  price: number;
  calories: number;
  protein_g: number;
  quantity: number;
  image_url?: string | null;
}
export interface TimeSlotStatus {
  slot: string;
  status: 'green' | 'yellow' | 'red';
  label: string;
  available_tables: number;
}

export interface LiveCrowdStatus {
  occupancy_pct: number;
  seated_guests: number;
  max_capacity: number;
  state: 'green' | 'yellow' | 'red';
  status_label: string;
  wait_time: string;
  queue_count: number;
  time_slots: TimeSlotStatus[];
}

export interface TableReservationPayload {
  name: string;
  phone: string;
  party_size: number;
  time_slot: string;
  seating_preference: string;
  note?: string;
}
