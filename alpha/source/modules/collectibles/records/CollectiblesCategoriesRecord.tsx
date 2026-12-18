// Module ID: 8467
// Function ID: 8468
// Name: CollectiblesCategoriesRecord
// Dependencies: [8468, 8451, 2]

// Module 8467 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8468 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8451 */;
import size from "module_2" /* 2 */;

const f96547 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f96548 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f96547);
    const collections = categories.collections;
    obj.collections = collections.map(f96548);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f96547);
      const collections = categories.collections;
      obj.collections = collections.map(f96548);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
