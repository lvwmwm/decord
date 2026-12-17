// Module ID: 8452
// Function ID: 8453
// Name: CollectiblesCategoriesRecord
// Dependencies: [8453, 8436, 2]

// Module 8452 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8453 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8436 */;
import size from "module_2" /* 2 */;

const f96344 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f96345 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f96344);
    const collections = categories.collections;
    obj.collections = collections.map(f96345);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f96344);
      const collections = categories.collections;
      obj.collections = collections.map(f96345);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
