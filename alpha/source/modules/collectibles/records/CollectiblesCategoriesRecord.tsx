// Module ID: 8322
// Function ID: 8323
// Name: CollectiblesCategoriesRecord
// Dependencies: [8323, 8306, 2]

// Module 8322 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8323 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8306 */;
import size from "module_2" /* 2 */;

const f94992 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f94993 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f94992);
    const collections = categories.collections;
    obj.collections = collections.map(f94993);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f94992);
      const collections = categories.collections;
      obj.collections = collections.map(f94993);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
