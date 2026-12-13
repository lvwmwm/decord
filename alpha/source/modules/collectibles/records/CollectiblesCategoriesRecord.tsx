// Module ID: 8368
// Function ID: 8369
// Name: CollectiblesCategoriesRecord
// Dependencies: [8369, 8352, 2]

// Module 8368 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8369 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8352 */;
import size from "module_2" /* 2 */;

const f95612 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f95613 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f95612);
    const collections = categories.collections;
    obj.collections = collections.map(f95613);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f95612);
      const collections = categories.collections;
      obj.collections = collections.map(f95613);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
