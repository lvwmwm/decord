// Module ID: 6388
// Function ID: 6389
// Name: CollectiblesCategoriesRecord
// Dependencies: [6389, 6370, 2]

// Module 6388 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 6389 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 6370 */;
import size from "module_2" /* 2 */;

const f90339 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f90340 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f90339);
    const collections = categories.collections;
    obj.collections = collections.map(f90340);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f90339);
      const collections = categories.collections;
      obj.collections = collections.map(f90340);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
