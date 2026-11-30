// Module ID: 6331
// Function ID: 6332
// Name: CollectiblesCategoriesRecord
// Dependencies: [6332, 6313, 2]

// Module 6331 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 6332 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 6313 */;
import size from "module_2" /* 2 */;

const f90129 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f90130 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f90129);
    const collections = categories.collections;
    obj.collections = collections.map(f90130);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f90129);
      const collections = categories.collections;
      obj.collections = collections.map(f90130);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
