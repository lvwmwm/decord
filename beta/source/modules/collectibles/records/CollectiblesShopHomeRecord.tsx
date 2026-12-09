// Module ID: 8310
// Function ID: 8311
// Name: CollectiblesShopHomeRecord
// Dependencies: [8283, 8311, 8312, 8313, 2]

// Module 8310 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8311 */;
import ShopBlockType from "ShopBlockType" /* 8312 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8283 */;
import size from "module_2" /* 2 */;

const f94562 = (type) => {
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
const f94563 = (item) => undefined !== item;
const f94564 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f94562);
    obj.shopBlocks = mapped.filter(f94563);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f94564);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f94562);
      obj.shopBlocks = mapped.filter(f94563);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f94564);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
