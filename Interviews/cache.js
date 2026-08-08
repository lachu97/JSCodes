class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
    }

    get(key) {
        if (!this.cache.has(key)) return -1;

        const value = this.cache.get(key);

        // Move to end (most recently used)
        this.cache.delete(key);
        this.cache.set(key, value);

        return value;
    }

    put(key, value) {

        if (this.cache.has(key)) {
            this.cache.delete(key);
        }

        this.cache.set(key, value);

        if (this.cache.size > this.capacity) {

            const oldestKey = this.cache.keys().next().value;

            this.cache.delete(oldestKey);
        }
    }
}
const cache = new LRUCache(2);
cache.put(1,2)
cache.put(2,2)
cache.put(3,2)
cache.get(3)
console.log(cache)
