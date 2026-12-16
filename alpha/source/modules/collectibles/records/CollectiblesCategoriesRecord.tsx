// Module ID: 8442
// Function ID: 8443
// Name: CollectiblesCategoriesRecord
// Dependencies: [8443, 8426, 2]

// Module 8442 (CollectiblesCategoriesRecord)
import StorefrontCollectionRecord from "StorefrontCollectionRecord" /* 8443 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8426 */;
import size from "module_2" /* 2 */;

const f96154 = (item) => CollectiblesCategoryRecord.fromServer(item);
const f96155 = (item) => StorefrontCollectionRecord.fromServer(item);
class CollectiblesCategoriesRecord {
  constructor(categories) {
    const obj = Object.create(new.target.prototype);
    categories = categories.categories;
    obj.categories = categories.map(f96154);
    const collections = categories.collections;
    obj.collections = collections.map(f96155);
    return obj;
  }
  static fromServer(categories) {
    if (typeof CollectiblesCategoriesRecord === "function") {
      const obj = Object.create(tmp.prototype);
      categories = categories.categories;
      obj.categories = categories.map(f96154);
      const collections = categories.collections;
      obj.collections = collections.map(f96155);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesCategoriesRecord.tsx");

export { CollectiblesCategoriesRecord };
