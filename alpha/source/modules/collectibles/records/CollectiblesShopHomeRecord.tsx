// Module ID: 8309
// Function ID: 8310
// Name: CollectiblesShopHomeRecord
// Dependencies: [8282, 8310, 8311, 8312, 2]

// Module 8309 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8310 */;
import ShopBlockType from "ShopBlockType" /* 8311 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8282 */;
import size from "module_2" /* 2 */;

const f94496 = (type) => {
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
const f94497 = (item) => undefined !== item;
const f94498 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f94496);
    obj.shopBlocks = mapped.filter(f94497);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f94498);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f94496);
      obj.shopBlocks = mapped.filter(f94497);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f94498);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
