// Module ID: 8327
// Function ID: 8328
// Name: CollectiblesCategoriesRecord
// Dependencies: [8328, 8311, 2]

// Module 8327 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8328 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8311 */;
import size from "module_2" /* 2 */;

const f95351 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f95352 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f95351);
    const collections = categories.collections;
    obj.collections = collections.map(f95352);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f95351);
      const collections = categories.collections;
      obj.collections = collections.map(f95352);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
