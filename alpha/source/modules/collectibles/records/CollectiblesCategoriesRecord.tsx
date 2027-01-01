// Module ID: 8540
// Function ID: 8541
// Name: CollectiblesCategoriesRecord
// Dependencies: [8541, 8524, 2]

// Module 8540 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8541 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8524 */;
import size from "module_2" /* 2 */;

const f97612 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f97613 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f97612);
    const collections = categories.collections;
    obj.collections = collections.map(f97613);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f97612);
      const collections = categories.collections;
      obj.collections = collections.map(f97613);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
