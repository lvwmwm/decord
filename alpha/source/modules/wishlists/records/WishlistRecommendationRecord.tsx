// Module ID: 7590
// Function ID: 7591
// Name: WishlistRecommendationRecord
// Dependencies: [1408, 2168, 2144, 2]

// Module 7590 (WishlistRecommendationRecord)
import Record from "Record" /* 1408 */;
import SKURecord from "SKURecord" /* 2168 */;
import ApplicationRecord from "ApplicationRecord" /* 2144 */;
import size from "module_2" /* 2 */;

const f91723 = (item) => SKURecord.createFromServer(item);
const f91724 = (item) => {
  let tmp;
  let tmp2;
  [tmp, tmp2] = item;
  const items = [tmp, tmp2];
  return items;
};
const f91725 = (item) => ApplicationRecord.createFromServer(item);
class WishlistRecommendationRecord extends Record {
  constructor(skus) {
    const tmp5 = new WishlistRecommendationRecord(tmp4, tmp3, tmp2, tmp);
    skus = skus.skus;
    tmp5.skus = skus.map(f91723);
    const entries = Object.entries(skus.skus_to_user_and_reason);
    tmp5.skusToUserAndReason = fromEntries(entries.map(f91724));
    const applications = skus.applications;
    tmp5.applications = applications.map(f91725);
    return tmp5;
  }
  static fromServer(skus) {
    if (typeof WishlistRecommendationRecord === "function") {
      const self = this;
      const self2 = this;
      const tmp7 = new WishlistRecommendationRecord(tmp4, tmp3, tmp2, tmp);
      skus = skus.skus;
      tmp7.skus = skus.map(f91723);
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(skus.skus_to_user_and_reason);
      tmp7.skusToUserAndReason = fromEntries(entries.map(f91724));
      const applications = skus.applications;
      tmp7.applications = applications.map(f91725);
      return tmp7;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/wishlists/records/WishlistRecommendationRecord.tsx");

export default WishlistRecommendationRecord;
export const WishlistRecommendationReason = { WISHLIST: "WISHLIST", RECOMMENDATION: "RECOMMENDATION" };
