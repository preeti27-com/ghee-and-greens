import type {
  BootstrapPayload,
  BowlCalculationResult,
  BowlSelectionPayload,
  KitchenStatus,
  MenuCategory,
  MenuItem,
} from '../types/kitchen';

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      typeof data?.detail === 'string'
        ? data.detail
        : `Request failed with status ${res.status}`;
    throw new Error(message);
  }
  return data as T;
}

export async function fetchBootstrap(): Promise<BootstrapPayload> {
  const res = await fetch('/api/bootstrap', {
    headers: { Accept: 'application/json' },
  });
  return parseJsonOrThrow<BootstrapPayload>(res);
}

export async function fetchKitchenStatus(): Promise<KitchenStatus> {
  const res = await fetch('/api/status', {
    headers: { Accept: 'application/json' },
  });
  return parseJsonOrThrow<KitchenStatus>(res);
}

export async function fetchMenuByCategory(
  category: MenuCategory | 'All',
): Promise<{ categories: MenuCategory[]; items: MenuItem[] }> {
  const query =
    category === 'All' ? '' : `?category=${encodeURIComponent(category)}`;
  const res = await fetch(`/api/menu${query}`, {
    headers: { Accept: 'application/json' },
  });
  return parseJsonOrThrow<{ categories: MenuCategory[]; items: MenuItem[] }>(res);
}

export async function calculateBowl(
  payload: BowlSelectionPayload,
): Promise<BowlCalculationResult> {
  const res = await fetch('/api/bowl/calculate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow<BowlCalculationResult>(res);
}
