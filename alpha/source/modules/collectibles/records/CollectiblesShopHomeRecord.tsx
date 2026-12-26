// Module ID: 8552
// Function ID: 8553
// Name: CollectiblesShopHomeRecord
// Dependencies: [8525, 8553, 8554, 8555, 2]

// Module 8552 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8553 */;
import ShopBlockType from "ShopBlockType" /* 8554 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8525 */;
import size from "module_2" /* 2 */;

const f97132 = (type) => {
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
const f97133 = (item) => undefined !== item;
const f97134 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f97132);
    obj.shopBlocks = mapped.filter(f97133);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f97134);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f97132);
      obj.shopBlocks = mapped.filter(f97133);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f97134);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
