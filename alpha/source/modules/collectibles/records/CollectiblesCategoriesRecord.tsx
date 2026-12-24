// Module ID: 8541
// Function ID: 8542
// Name: CollectiblesCategoriesRecord
// Dependencies: [8542, 8525, 2]

// Module 8541 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8542 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8525 */;
import size from "module_2" /* 2 */;

const f97103 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f97104 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f97103);
    const collections = categories.collections;
    obj.collections = collections.map(f97104);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f97103);
      const collections = categories.collections;
      obj.collections = collections.map(f97104);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
