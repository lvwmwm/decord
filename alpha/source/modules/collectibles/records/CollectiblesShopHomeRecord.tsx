// Module ID: 8317
// Function ID: 8318
// Name: CollectiblesShopHomeRecord
// Dependencies: [8290, 8318, 8319, 8320, 2]

// Module 8317 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8318 */;
import ShopBlockType from "ShopBlockType" /* 8319 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8290 */;
import size from "module_2" /* 2 */;

const f94708 = (type) => {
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
const f94709 = (item) => undefined !== item;
const f94710 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f94708);
    obj.shopBlocks = mapped.filter(f94709);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f94710);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f94708);
      obj.shopBlocks = mapped.filter(f94709);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f94710);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
