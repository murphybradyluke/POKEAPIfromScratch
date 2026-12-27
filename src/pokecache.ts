export class Cache {
  #cache = new Map<string, CacheEntry<unknown>>();

  #interval: number;

  #reapIntervalId: NodeJS.Timeout | undefined;

  constructor(interval: number) {
    this.#interval = interval;
    this.#reapIntervalId = setInterval(() => this.#reap(), this.#interval);
  }

  add<T>(key: string, val: T): void {
    const entry = {
      createdAt: Date.now(),
      val: val,
    };
    this.#cache.set(key, entry);
  }

  get<T>(key: string): T | undefined {
    const entry = this.#cache.get(key);
    if (entry === undefined) {
      return undefined;
    } else {
      return entry.val as T;
    }
  }

  stopReapLoop(): void {
    clearInterval(this.#reapIntervalId);
    this.#reapIntervalId = undefined;
  }

  #reap(): void {
    const now = Date.now();
    this.#cache.forEach((value, key) => {
      const timestamp = value.createdAt;
      const difference = now - timestamp;
      if (difference > this.#interval) {
        this.#cache.delete(key);
      }
    });
  }
}

export type CacheEntry<T> = {
  createdAt: number;
  val: T;
};
