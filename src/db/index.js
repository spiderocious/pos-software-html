import { localStorageDB } from "./local-storage-db";

class DB {
    currentDB = localStorageDB;
    
    async get(key) {
        return await this.currentDB.get(key);
    }

    async save(key, value) {
        return await this.currentDB.save(key, value);
    }

    async drop(key) {
        return await this.currentDB.drop(key);
    }

}

export const db = new DB();