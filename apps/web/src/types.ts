export type EventData = {
  eventType: string;
  groomName: string;
  brideName?: string;
  city: string;
  eventDate: string;
  eventTime: string;
  guests: number;
  duration: number;
  guestsPerWaiter: number;
  country: string;
};

export type FixedCosts = {
  kitchenRent: number | '';
  insurance: number | '';
  marketing: number | '';
  technicalVisit: number | '';
  transportLoading: number | '';
  freights: number | '';
};

export type TeamMember = {
  id: number;
  role: string;
  name: string;
  quantity: number;
  cost: number;
};

export type FoodItem = {
  id: number;
  name: string;
  quantityPerPerson: number;
  unit: 'un' | 'g' | 'kg' | 'ml' | 'L';
  unitPrice: number | '';
  total: string | '';
};

export type DrinkItem = {
  id: number;
  name: string;
  consumptionPerPerson: number; // ml for non-alcoholic or units per person for alcoholic
  packageSize: number; // L for non-alcoholic or bottles per pack for alcoholic
  unit: string; // label only
  unitPrice: number | '';
  packagesNeeded: number;
  total: string | '';
  isAlcoholic?: boolean;
  isForBeer?: boolean;
};

export type GarnishItem = {
  id: number;
  name: string;
  quantityPerPerson: number; // in grams by default
  unit: 'g' | 'kg';
  unitPrice: number | '';
  total: string | '';
};

export type ConfectioneryItem = {
  id: number;
  name: string;
  quantity: number; // per person for non-cake
  unit: 'un';
  unitPrice: number | '';
  total: string | '';
  isCake?: boolean;
};

export type ThematicTableItem = {
  id: number;
  name: string;
  quantityPerPerson: number;
  unit: 'g' | 'kg' | 'ml' | 'L' | 'un';
  unitPrice: number | '';
  total: string | '';
};

export type ThematicTable = {
  id: number;
  name: string;
  items: ThematicTableItem[];
  total: string | '';
};


