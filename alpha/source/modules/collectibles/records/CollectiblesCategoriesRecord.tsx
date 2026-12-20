// Module ID: 8439
// Function ID: 8440
// Name: CollectiblesCategoriesRecord
// Dependencies: [8440, 8423, 2]

// Module 8439 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8440 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8423 */;
import size from "module_2" /* 2 */;

const f96466 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f96467 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f96466);
    const collections = categories.collections;
    obj.collections = collections.map(f96467);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f96466);
      const collections = categories.collections;
      obj.collections = collections.map(f96467);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
