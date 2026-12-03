// Module ID: 8261
// Function ID: 8262
// Name: CollectiblesCategoriesRecord
// Dependencies: [8262, 8245, 2]

// Module 8261 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8262 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8245 */;
import size from "module_2" /* 2 */;

const f95074 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f95075 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f95074);
    const collections = categories.collections;
    obj.collections = collections.map(f95075);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f95074);
      const collections = categories.collections;
      obj.collections = collections.map(f95075);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
