// Module ID: 6342
// Function ID: 6343
// Name: CollectiblesShopHomeRecord
// Dependencies: [6313, 6343, 5702, 6344, 2]

// Module 6342 (CollectiblesShopHomeRecord)
import ShopBlockType from "ShopBlockType" /* 5702 */;
import HeroBlockRecord2 from "HeroBlockRecord" /* 6343 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 6313 */;
import size from "module_2" /* 2 */;

const f90139 = (type) => {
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
const f90140 = (item) => undefined !== item;
const f90141 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f90139);
    obj.shopBlocks = mapped.filter(f90140);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f90141);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f90139);
      obj.shopBlocks = mapped.filter(f90140);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f90141);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
