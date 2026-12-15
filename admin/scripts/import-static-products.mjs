import { MongoClient } from "mongodb";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const adminRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const envPath = path.join(adminRoot, ".env.local");
let envText = "";
try { envText = await readFile(envPath, "utf8"); } catch { /* Render supplies environment variables directly. */ }
const envValue = key => process.env[key] || envText.match(new RegExp(`^${key}\\s*=\\s*["']?([^"'\\r\\n]+)["']?\\s*$`, "m"))?.[1];
const uri = envValue("DATABASE_URL");
if (!uri?.startsWith("mongodb://") && !uri?.startsWith("mongodb+srv://")) {
  throw new Error("DATABASE_URL must contain your MongoDB Atlas connection string.");
}

const products = JSON.parse(await readFile(path.join(adminRoot, "data", "static-products.json"), "utf8"));
const categories = JSON.parse(await readFile(path.join(adminRoot, "data", "static-categories.json"), "utf8"));
const lookbook = JSON.parse(await readFile(path.join(adminRoot, "data", "static-lookbook.json"), "utf8"));
const client = new MongoClient(uri, { maxPoolSize: 3, serverSelectionTimeoutMS: 10_000 });
try {
  await client.connect();
  const database = client.db(envValue("MONGODB_DATABASE") || "hidenhype");
  const items = database.collection("cms_items");
  await items.createIndex(
    { collection: 1, lookup_key: 1 },
    { unique: true, partialFilterExpression: { lookup_key: { $type: "string" } } },
  );

  let imported = 0;
  let alreadyPresent = 0;
  let displayOrderInitialized = 0;
  for (const product of products) {
    const existing = await items.findOne({ collection: "products", lookup_key: product.slug });
    if (existing) {
      const fieldsToSync = {
        "data.newArrival": Boolean(product.newArrival),
        "data.bestSeller": Boolean(product.bestSeller),
      };
      if (existing.data?.sortOrder === undefined || existing.data?.sortOrder === null || existing.data?.sortOrder === "") {
        fieldsToSync["data.sortOrder"] = product.sortOrder;
        displayOrderInitialized += 1;
      }
      await items.updateOne({ _id: existing._id }, { $set: fieldsToSync });
      alreadyPresent += 1;
    } else {
      await items.insertOne({
        _id: product.id,
        collection: "products",
        lookup_key: product.slug,
        data: product,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      imported += 1;
    }
  }
  let categoriesAdded = 0;
  let categoriesUpdated = 0;
  for (const category of categories) {
    const existing = await items.findOne({ collection: "categories", lookup_key: category.slug });
    if (!existing) {
      await items.insertOne({
        _id: category.id,
        collection: "categories",
        lookup_key: category.slug,
        data: category,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      });
      categoriesAdded += 1;
      continue;
    }

    const current = existing.data ?? {};
    const merged = { ...current };
    for (const [key, value] of Object.entries(category)) {
      if (merged[key] === undefined || merged[key] === null || merged[key] === "") merged[key] = value;
    }
    if (JSON.stringify(merged) !== JSON.stringify(current)) {
      await items.updateOne({ _id: existing._id }, { $set: { data: merged, updated_at: new Date().toISOString() } });
      categoriesUpdated += 1;
    }
  }
  let lookbookAdded = 0;
  let lookbookPresent = 0;
  for (const item of lookbook) {
    const existing = await items.findOne({ collection: "lookbook", lookup_key: item.slug });
    if (existing) {
      lookbookPresent += 1;
      continue;
    }
    await items.insertOne({
      _id: item.id,
      collection: "lookbook",
      lookup_key: item.slug,
      data: item,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    lookbookAdded += 1;
  }
  console.log(`Imported ${imported} products. Synced New Arrival and Best Seller flags for ${alreadyPresent} existing products, initialized display order on ${displayOrderInitialized}; other custom product fields were preserved.`);
  console.log(`Added ${categoriesAdded} categories and initialized ${categoriesUpdated} existing categories.`);
  console.log(`Added ${lookbookAdded} lookbook items. ${lookbookPresent} existing items were left unchanged.`);
} finally {
  await client.close();
}
