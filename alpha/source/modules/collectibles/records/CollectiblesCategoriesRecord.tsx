// Module ID: 8306
// Function ID: 8307
// Name: CollectiblesCategoriesRecord
// Dependencies: [8307, 8290, 2]

// Module 8306 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8307 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8290 */;
import size from "module_2" /* 2 */;

const f94698 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f94699 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f94698);
    const collections = categories.collections;
    obj.collections = collections.map(f94699);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f94698);
      const collections = categories.collections;
      obj.collections = collections.map(f94699);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
