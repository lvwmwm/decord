// Module ID: 8326
// Function ID: 8327
// Name: CollectiblesCategoriesRecord
// Dependencies: [8327, 8310, 2]

// Module 8326 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8327 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8310 */;
import size from "module_2" /* 2 */;

const f95339 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f95340 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f95339);
    const collections = categories.collections;
    obj.collections = collections.map(f95340);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f95339);
      const collections = categories.collections;
      obj.collections = collections.map(f95340);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
