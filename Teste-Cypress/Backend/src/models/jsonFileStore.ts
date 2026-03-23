import { promises as fs } from "fs";
import path from "path";

export class JsonFileStore<T> {
  constructor(private readonly filePath: string) {}

  private async ensureFileExists(): Promise<void> {
    const dir = path.dirname(this.filePath);
    await fs.mkdir(dir, { recursive: true });

    try {
      await fs.access(this.filePath);
    } catch {
      await fs.writeFile(this.filePath, "[]", "utf-8");
    }
  }

  async readAll(): Promise<T[]> {
    await this.ensureFileExists();

    const content = await fs.readFile(this.filePath, "utf-8");
    if (!content.trim()) {
      return [];
    }

    try {
      const parsed = JSON.parse(content) as unknown;
      return Array.isArray(parsed) ? (parsed as T[]) : [];
    } catch {
      return [];
    }
  }

  async writeAll(items: T[]): Promise<void> {
    await this.ensureFileExists();

    await fs.writeFile(this.filePath, JSON.stringify(items, null, 2), "utf-8");
  }
}
