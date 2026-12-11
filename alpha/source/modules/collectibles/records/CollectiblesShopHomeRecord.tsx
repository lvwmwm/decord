// Module ID: 8369
// Function ID: 8370
// Name: CollectiblesShopHomeRecord
// Dependencies: [8342, 8370, 8371, 8372, 2]

// Module 8369 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8370 */;
import ShopBlockType from "ShopBlockType" /* 8371 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8342 */;
import size from "module_2" /* 2 */;

const f95186 = (type) => {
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
const f95187 = (item) => undefined !== item;
const f95188 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f95186);
    obj.shopBlocks = mapped.filter(f95187);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f95188);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f95186);
      obj.shopBlocks = mapped.filter(f95187);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f95188);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
