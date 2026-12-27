type Entry = { timestamp: number; value: string };
class TimeMap {
    private store: Map<string, Entry[]>;

  constructor() {
    this.store = new Map();
  }

  set(key: string, value: string, timestamp: number): void {
    if (!this.store.has(key)) {
      this.store.set(key, []);
    }
    this.store.get(key)!.push({ timestamp, value });
  }

  get(key: string, timestamp: number): string {
    const entries = this.store.get(key) ?? [];

    let start = 0;
    let end = entries.length - 1;
    let ans = "";

    while (start <= end) {
      const mid = Math.floor(start + (end - start) / 2);

      if (entries[mid].timestamp <= timestamp) {
        ans = entries[mid].value;
        start = mid + 1;
      } else {
        end = mid - 1;
      }
    }

    return ans;
  }
}
