// Module ID: 8301
// Function ID: 8302
// Name: CollectiblesCategoriesRecord
// Dependencies: [8302, 8285, 2]

// Module 8301 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8302 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8285 */;
import size from "module_2" /* 2 */;

const f94641 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f94642 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f94641);
    const collections = categories.collections;
    obj.collections = collections.map(f94642);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f94641);
      const collections = categories.collections;
      obj.collections = collections.map(f94642);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
