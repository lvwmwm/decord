// Module ID: 8299
// Function ID: 8300
// Name: CollectiblesCategoriesRecord
// Dependencies: [8300, 8283, 2]

// Module 8299 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8300 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8283 */;
import size from "module_2" /* 2 */;

const f94582 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f94583 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f94582);
    const collections = categories.collections;
    obj.collections = collections.map(f94583);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f94582);
      const collections = categories.collections;
      obj.collections = collections.map(f94583);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
