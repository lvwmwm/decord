// Module ID: 8298
// Function ID: 8299
// Name: CollectiblesCategoriesRecord
// Dependencies: [8299, 8282, 2]

// Module 8298 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8299 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8282 */;
import size from "module_2" /* 2 */;

const f94492 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f94493 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f94492);
    const collections = categories.collections;
    obj.collections = collections.map(f94493);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f94492);
      const collections = categories.collections;
      obj.collections = collections.map(f94493);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
