// Module ID: 8553
// Function ID: 8554
// Name: CollectiblesShopHomeRecord
// Dependencies: [8526, 8554, 8555, 8556, 2]

// Module 8553 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8554 */;
import ShopBlockType from "ShopBlockType" /* 8555 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8526 */;
import size from "module_2" /* 2 */;

const f97224 = (type) => {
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
const f97225 = (item) => undefined !== item;
const f97226 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f97224);
    obj.shopBlocks = mapped.filter(f97225);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f97226);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f97224);
      obj.shopBlocks = mapped.filter(f97225);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f97226);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
