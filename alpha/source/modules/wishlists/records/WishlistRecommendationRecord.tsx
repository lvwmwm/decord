// Module ID: 7822
// Function ID: 7823
// Name: WishlistRecommendationRecord
// Dependencies: [1410, 2174, 2149, 2]

// Module 7822 (WishlistRecommendationRecord)
import Record from "Record" /* 1410 */;
import SKURecord from "SKURecord" /* 2174 */;
import ApplicationRecord from "ApplicationRecord" /* 2149 */;
import size from "module_2" /* 2 */;

const f94491 = (item) => SKURecord.createFromServer(item);
const f94492 = (item) => {
  let tmp;
  let tmp2;
  [tmp, tmp2] = item;
  const items = [tmp, tmp2];
  return items;
};
const f94493 = (item) => ApplicationRecord.createFromServer(item);
class WishlistRecommendationRecord extends Record {
  constructor(skus) {
    const tmp5 = new WishlistRecommendationRecord(tmp4, tmp3, tmp2, tmp);
    skus = skus.skus;
    tmp5.skus = skus.map(f94491);
    const entries = Object.entries(skus.skus_to_user_and_reason);
    tmp5.skusToUserAndReason = fromEntries(entries.map(f94492));
    const applications = skus.applications;
    tmp5.applications = applications.map(f94493);
    return tmp5;
  }
  static fromServer(skus) {
    if (typeof WishlistRecommendationRecord === "function") {
      const self = this;
      const self2 = this;
      const tmp7 = new WishlistRecommendationRecord(tmp4, tmp3, tmp2, tmp);
      skus = skus.skus;
      tmp7.skus = skus.map(f94491);
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(skus.skus_to_user_and_reason);
      tmp7.skusToUserAndReason = fromEntries(entries.map(f94492));
      const applications = skus.applications;
      tmp7.applications = applications.map(f94493);
      return tmp7;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/wishlists/records/WishlistRecommendationRecord.tsx");

export default WishlistRecommendationRecord;
export const WishlistRecommendationReason = { WISHLIST: "WISHLIST", RECOMMENDATION: "RECOMMENDATION" };
