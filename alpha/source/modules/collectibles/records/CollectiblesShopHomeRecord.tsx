// Module ID: 8463
// Function ID: 8464
// Name: CollectiblesShopHomeRecord
// Dependencies: [8436, 8464, 8465, 8466, 2]

// Module 8463 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8464 */;
import ShopBlockType from "ShopBlockType" /* 8465 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8436 */;
import size from "module_2" /* 2 */;

const f96354 = (type) => {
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
const f96355 = (item) => undefined !== item;
const f96356 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f96354);
    obj.shopBlocks = mapped.filter(f96355);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f96356);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f96354);
      obj.shopBlocks = mapped.filter(f96355);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f96356);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
