// Module ID: 8312
// Function ID: 8313
// Name: CollectiblesShopHomeRecord
// Dependencies: [8285, 8313, 8314, 8315, 2]

// Module 8312 (CollectiblesShopHomeRecord)
import HeroBlockRecord2 from "HeroBlockRecord" /* 8313 */;
import ShopBlockType from "ShopBlockType" /* 8314 */;
import CollectiblesCategoryRecord from "CollectiblesCategoryRecord" /* 8285 */;
import size from "module_2" /* 2 */;

const f94651 = (type) => {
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
const f94652 = (item) => undefined !== item;
const f94653 = (item) => CollectiblesCategoryRecord.fromServer(item);
const HeroBlockRecord = HeroBlockRecord2.HeroBlockRecord;
class CollectiblesShopHomeRecord {
  constructor(shop_blocks) {
    const obj = Object.create(new.target.prototype);
    shop_blocks = shop_blocks.shop_blocks;
    const mapped = shop_blocks.map(f94651);
    obj.shopBlocks = mapped.filter(f94652);
    const categories = shop_blocks.categories;
    obj.categories = categories.map(f94653);
    return obj;
  }
  static fromServer(shop_blocks) {
    let tmp;
    if (typeof CollectiblesShopHomeRecord === "function") {
      let tmp2 = shop_blocks;
      const obj = Object.create(tmp.prototype);
      shop_blocks = shop_blocks.shop_blocks;
      const mapped = shop_blocks.map(f94651);
      obj.shopBlocks = mapped.filter(f94652);
      const categories = shop_blocks.categories;
      obj.categories = categories.map(f94653);
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesShopHomeRecord.tsx");

export { CollectiblesShopHomeRecord };
