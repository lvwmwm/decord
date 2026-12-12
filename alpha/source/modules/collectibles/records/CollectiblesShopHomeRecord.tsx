// Module ID: 8379
// Function ID: 8380
// Name: CollectiblesShopHomeRecord
// Dependencies: [8352, 8380, 8381, 8382, 2]

// Module 8379 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8380 */;
import ShopBlockType from "ShopBlockType" /* 8381 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8352 */;
import size from "module_2" /* 2 */;

const f95580 = (type) => {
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
const f95581 = (item) => undefined !== item;
const f95582 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f95580);
    obj.shopBlocks = mapped.filter(f95581);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f95582);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f95580);
      obj.shopBlocks = mapped.filter(f95581);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f95582);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
