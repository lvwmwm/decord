// Module ID: 8363
// Function ID: 8364
// Name: CollectiblesCategoriesRecord
// Dependencies: [8364, 8347, 2]

// Module 8363 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8364 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8347 */;
import size from "module_2" /* 2 */;

const f95306 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f95307 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f95306);
    const collections = categories.collections;
    obj.collections = collections.map(f95307);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f95306);
      const collections = categories.collections;
      obj.collections = collections.map(f95307);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
