// Module ID: 8542
// Function ID: 8543
// Name: CollectiblesCategoriesRecord
// Dependencies: [8543, 8526, 2]

// Module 8542 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8543 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8526 */;
import size from "module_2" /* 2 */;

const f97383 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f97384 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f97383);
    const collections = categories.collections;
    obj.collections = collections.map(f97384);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f97383);
      const collections = categories.collections;
      obj.collections = collections.map(f97384);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
