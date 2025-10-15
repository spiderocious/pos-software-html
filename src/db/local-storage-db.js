class LocalStorageDB { 
    // get, save, drop
    get(key) {
        return JSON.parse(localStorage.getItem(key)) ?? null;
    }

    save(key, value) {
        return localStorage.setItem(key, JSON.stringify(value));
    }

    drop(key) {
        return localStorage.removeItem(key);
    }
}

export const localStorageDB = new LocalStorageDB();