// Module ID: 8338
// Function ID: 8339
// Name: CollectiblesShopHomeRecord
// Dependencies: [8311, 8339, 8340, 8341, 2]

// Module 8338 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8339 */;
import ShopBlockType from "ShopBlockType" /* 8340 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8311 */;
import size from "module_2" /* 2 */;

const f95361 = (type) => {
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
const f95362 = (item) => undefined !== item;
const f95363 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f95361);
    obj.shopBlocks = mapped.filter(f95362);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f95363);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f95361);
      obj.shopBlocks = mapped.filter(f95362);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f95363);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
