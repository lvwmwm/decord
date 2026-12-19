// Module ID: 8369
// Function ID: 8370
// Name: CollectiblesCategoriesRecord
// Dependencies: [8370, 8353, 2]

// Module 8369 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8370 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8353 */;
import size from "module_2" /* 2 */;

const f95661 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f95662 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f95661);
    const collections = categories.collections;
    obj.collections = collections.map(f95662);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f95661);
      const collections = categories.collections;
      obj.collections = collections.map(f95662);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
