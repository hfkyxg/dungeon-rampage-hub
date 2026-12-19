export type AppEvent =
  | { type: 'WISHLIST_ALERT'; payload: { itemName: string; action: 'added' | 'removed' } }
  | { type: 'TEAM_UPDATE'; payload: { squadSize: number; synergyScore: number } }
  | { type: 'BOSS_EVENT'; payload: { floor: number; message: string } }
  | { type: 'BUILD_SAVED'; payload: { heroName: string; buildName: string } }
  | { type: 'SHOP_RESET'; payload: { nextResetIso: string } };

type EventListener<T extends AppEvent['type']> = (
  payload: Extract<AppEvent, { type: T }>['payload']
) => void;

class TypedEventBus {
  private listeners: Map<AppEvent['type'], Set<(payload: unknown) => void>> = new Map();

  on<T extends AppEvent['type']>(type: T, listener: EventListener<T>): () => void {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, new Set());
    }
    const set = this.listeners.get(type)!;
    const wrapped = listener as unknown as (payload: unknown) => void;
    set.add(wrapped);
    return () => {
      set.delete(wrapped);
    };
  }

  emit<T extends AppEvent['type']>(type: T, payload: Extract<AppEvent, { type: T }>['payload']): void {
    const set = this.listeners.get(type);
    if (!set) return;
    for (const listener of set) {
      listener(payload);
    }
  }
}

export const eventBus = new TypedEventBus();
