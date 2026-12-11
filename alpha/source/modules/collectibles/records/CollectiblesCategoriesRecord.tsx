// Module ID: 8358
// Function ID: 8359
// Name: CollectiblesCategoriesRecord
// Dependencies: [8359, 8342, 2]

// Module 8358 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8359 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8342 */;
import size from "module_2" /* 2 */;

const f95176 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f95177 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f95176);
    const collections = categories.collections;
    obj.collections = collections.map(f95177);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f95176);
      const collections = categories.collections;
      obj.collections = collections.map(f95177);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
