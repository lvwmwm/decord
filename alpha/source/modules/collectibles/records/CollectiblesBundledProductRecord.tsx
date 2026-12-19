// Module ID: 8425
// Function ID: 8426
// Name: CollectiblesBundledProductRecord
// Dependencies: [2178, 2]

// Module 8425 (CollectiblesBundledProductRecord)
import size from "module_2" /* 2 */;

class CollectiblesBundledProductRecord {
  constructor(arg0) {
    ({ prices: tmp.prices, type: tmp.type, premiumType: tmp.premiumType, name: tmp.name, skuId: tmp.skuId, summary: tmp.summary } = arg0);
    const obj = Object.create(new.target.prototype);
    return obj;
  }
  static fromServer(arg0) {
    let name;
    let premium_type;
    let prices;
    let sku_id;
    let summary;
    let type;
    ({ prices, type, premium_type, name, sku_id, summary } = arg0);
    const tmp = CollectiblesBundledProductRecord;
    if (typeof CollectiblesBundledProductRecord === "function") {
      const obj = Object.create(tmp.prototype);
      obj.prices = tmp2;
      obj.type = type;
      obj.premiumType = premium_type;
      obj.name = name;
      obj.skuId = sku_id;
      obj.summary = summary;
      return obj;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/collectibles/records/CollectiblesBundledProductRecord.tsx");

export default CollectiblesBundledProductRecord;
