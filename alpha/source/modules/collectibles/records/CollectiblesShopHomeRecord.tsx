// Module ID: 8450
// Function ID: 8451
// Name: CollectiblesShopHomeRecord
// Dependencies: [8423, 8451, 8452, 8453, 2]

// Module 8450 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8451 */;
import ShopBlockType from "ShopBlockType" /* 8452 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8423 */;
import size from "module_2" /* 2 */;

const f96469 = (type) => {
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
const f96470 = (item) => undefined !== item;
const f96471 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f96469);
    obj.shopBlocks = mapped.filter(f96470);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f96471);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f96469);
      obj.shopBlocks = mapped.filter(f96470);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f96471);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
