// Module ID: 8537
// Function ID: 8538
// Name: CollectiblesCategoriesRecord
// Dependencies: [8538, 8521, 2]

// Module 8537 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8538 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8521 */;
import size from "module_2" /* 2 */;

const f96990 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f96991 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f96990);
    const collections = categories.collections;
    obj.collections = collections.map(f96991);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f96990);
      const collections = categories.collections;
      obj.collections = collections.map(f96991);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
