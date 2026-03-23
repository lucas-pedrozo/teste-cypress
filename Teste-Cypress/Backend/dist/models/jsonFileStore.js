"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonFileStore = void 0;
const fs_1 = require("fs");
const path_1 = __importDefault(require("path"));
class JsonFileStore {
    constructor(filePath) {
        this.filePath = filePath;
    }
    async ensureFileExists() {
        const dir = path_1.default.dirname(this.filePath);
        await fs_1.promises.mkdir(dir, { recursive: true });
        try {
            await fs_1.promises.access(this.filePath);
        }
        catch {
            await fs_1.promises.writeFile(this.filePath, "[]", "utf-8");
        }
    }
    async readAll() {
        await this.ensureFileExists();
        const content = await fs_1.promises.readFile(this.filePath, "utf-8");
        if (!content.trim()) {
            return [];
        }
        try {
            const parsed = JSON.parse(content);
            return Array.isArray(parsed) ? parsed : [];
        }
        catch {
            return [];
        }
    }
    async writeAll(items) {
        await this.ensureFileExists();
        await fs_1.promises.writeFile(this.filePath, JSON.stringify(items, null, 2), "utf-8");
    }
}
exports.JsonFileStore = JsonFileStore;
//# sourceMappingURL=jsonFileStore.js.map