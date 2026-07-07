import { MongoClient, Db } from "mongodb";
import fs from "fs";
import path from "path";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://thermovaultsystems_db_user:eYv8RoaF7wPJmCF0@thermovautsystem.ecodna8.mongodb.net/?appName=thermovautsystem";
const MONGODB_DB = "thermovault";

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

// Mock database fallback implementation for local testing
const DATA_DIR = path.join(process.cwd(), "src", "data");

function getFilePath(colName: string): string {
  return path.join(DATA_DIR, `${colName}.json`);
}

function readData(colName: string): any {
  const filePath = getFilePath(colName);
  try {
    if (!fs.existsSync(filePath)) {
      return colName === "pages" || colName === "seo" ? {} : [];
    }
    const data = fs.readFileSync(filePath, "utf-8");
    if (!data.trim()) {
      return colName === "pages" || colName === "seo" ? {} : [];
    }
    return JSON.parse(data);
  } catch (err) {
    console.error(`Error reading mock file for collection ${colName}:`, err);
    return colName === "pages" || colName === "seo" ? {} : [];
  }
}

function writeData(colName: string, data: any) {
  const filePath = getFilePath(colName);
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error(`Error writing mock file for collection ${colName}:`, err);
  }
}

function createMockCollection(colName: string) {
  return {
    find: (query: any = {}) => {
      let data = readData(colName);
      if (!Array.isArray(data)) {
        data = [];
      }
      const result = {
        toArray: async () => data,
        sort: (sortQuery: any) => {
          if (sortQuery?.date === -1) {
            data.sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());
          }
          return {
            toArray: async () => data
          };
        }
      };
      return result;
    },
    findOne: async (query: any) => {
      const data = readData(colName);
      if (!Array.isArray(data)) {
        return data;
      }
      const queryKey = Object.keys(query)[0];
      if (!queryKey) return data[0] || null;
      const queryVal = query[queryKey];
      return data.find((item: any) => item[queryKey] === queryVal) || null;
    },
    insertOne: async (doc: any) => {
      const data = readData(colName);
      if (Array.isArray(data)) {
        data.push(doc);
        writeData(colName, data);
      } else {
        writeData(colName, doc);
      }
      return { insertedId: doc.id || doc._id || "mock-id" };
    },
    insertMany: async (docs: any[]) => {
      const data = readData(colName);
      if (Array.isArray(data)) {
        data.push(...docs);
        writeData(colName, data);
      }
      return { insertedCount: docs.length };
    },
    deleteMany: async (query: any = {}) => {
      let data = readData(colName);
      if (!Array.isArray(data)) {
        writeData(colName, {});
        return { deletedCount: 1 };
      }
      if (!query || Object.keys(query).length === 0) {
        writeData(colName, []);
        return { deletedCount: data.length };
      }
      if (query.id && query.id.$nin && Array.isArray(query.id.$nin)) {
        const keepIds = query.id.$nin;
        const originalLength = data.length;
        const filtered = data.filter((item: any) => keepIds.includes(item.id));
        writeData(colName, filtered);
        return { deletedCount: originalLength - filtered.length };
      }
      writeData(colName, []);
      return { deletedCount: data.length };
    },
    updateOne: async (query: any, update: any, options: any = {}) => {
      const data = readData(colName);
      const setObj = update?.$set || {};

      if (!Array.isArray(data)) {
        const updated = { ...data, ...setObj };
        writeData(colName, updated);
        return { modifiedCount: 1 };
      }

      const queryKey = Object.keys(query)[0];
      if (!queryKey) {
        return { modifiedCount: 0 };
      }
      const queryVal = query[queryKey];
      const idx = data.findIndex((item: any) => item[queryKey] === queryVal);
      
      if (idx !== -1) {
        data[idx] = { ...data[idx], ...setObj };
        writeData(colName, data);
        return { modifiedCount: 1 };
      } else if (options.upsert) {
        data.push({ [queryKey]: queryVal, ...setObj });
        writeData(colName, data);
        return { modifiedCount: 1 };
      }
      return { modifiedCount: 0 };
    }
  };
}

const mockDb = {
  collection: (name: string) => createMockCollection(name)
} as any;

let isFallbackMode = false;

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  if (isFallbackMode) {
    return {
      client: {
        close: async () => {}
      } as any,
      db: mockDb
    };
  }

  try {
    const client = new MongoClient(MONGODB_URI, {
      connectTimeoutMS: 1000,
      serverSelectionTimeoutMS: 1000,
    });

    await client.connect();
    const db = client.db(MONGODB_DB);

    cachedClient = client;
    cachedDb = db;
    console.log("Connected successfully to MongoDB cluster");
    return { client, db };
  } catch (err) {
    console.warn("MongoDB Atlas connection failed. Falling back to local JSON file DB.", err);
    isFallbackMode = true;
    return {
      client: {
        close: async () => {}
      } as any,
      db: mockDb
    };
  }
}

