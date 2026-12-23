// Module ID: 8539
// Function ID: 8540
// Name: CollectiblesCategoriesRecord
// Dependencies: [8540, 8523, 2]

// Module 8539 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8540 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8523 */;
import size from "module_2" /* 2 */;

const f97011 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f97012 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f97011);
    const collections = categories.collections;
    obj.collections = collections.map(f97012);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f97011);
      const collections = categories.collections;
      obj.collections = collections.map(f97012);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
