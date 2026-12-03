// Module ID: 8272
// Function ID: 8273
// Name: CollectiblesShopHomeRecord
// Dependencies: [8245, 8273, 8274, 8275, 2]

// Module 8272 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8273 */;
import ShopBlockType from "ShopBlockType" /* 8274 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8245 */;
import size from "module_2" /* 2 */;

const f95084 = (type) => {
  let fromServerResult;
  const tmp = require;
  const tmp2 = dependencyMap;
  if (type.type === ShopBlockType.ShopBlockType.HERO) {
    fromServerResult = HeroBlockRecord.fromServer(type);
  } else {
    const tmpResult = tmp(tmp2[3]);
    fromServerResult = tmpResult.parseNonHeroShopBlock(type);
  }
  return fromServerResult;
};
const f95085 = (item) => undefined !== item;
const f95086 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f95084);
    obj.shopBlocks = mapped.filter(f95085);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f95086);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f95084);
      obj.shopBlocks = mapped.filter(f95085);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f95086);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
