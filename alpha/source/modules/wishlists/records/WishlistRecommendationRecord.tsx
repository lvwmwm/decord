// Module ID: 7720
// Function ID: 7721
// Name: WishlistRecommendationRecord
// Dependencies: [1409, 2171, 2147, 2]

// Module 7720 (WishlistRecommendationRecord)
import Record from "Record" /* 1409 */;
import SKURecord from "SKURecord" /* 2171 */;
import ApplicationRecord from "ApplicationRecord" /* 2147 */;
import size from "module_2" /* 2 */;

const f93752 = (item) => SKURecord.createFromServer(item);
const f93753 = (item) => {
  let tmp;
  let tmp2;
  [tmp, tmp2] = item;
  const items = [tmp, tmp2];
  return items;
};
const f93754 = (item) => ApplicationRecord.createFromServer(item);
class WishlistRecommendationRecord extends Record {
  constructor(skus) {
    const tmp5 = new WishlistRecommendationRecord(tmp4, tmp3, tmp2, tmp);
    skus = skus.skus;
    tmp5.skus = skus.map(f93752);
    const entries = Object.entries(skus.skus_to_user_and_reason);
    tmp5.skusToUserAndReason = fromEntries(entries.map(f93753));
    const applications = skus.applications;
    tmp5.applications = applications.map(f93754);
    return tmp5;
  }
  static fromServer(skus) {
    if (typeof WishlistRecommendationRecord === "function") {
      const self = this;
      const self2 = this;
      const tmp7 = new WishlistRecommendationRecord(tmp4, tmp3, tmp2, tmp);
      skus = skus.skus;
      tmp7.skus = skus.map(f93752);
      const _Object = Object;
      const _Object2 = Object;
      const entries = Object.entries(skus.skus_to_user_and_reason);
      tmp7.skusToUserAndReason = fromEntries(entries.map(f93753));
      const applications = skus.applications;
      tmp7.applications = applications.map(f93754);
      return tmp7;
    } else {
      throw new TypeError("Trying to call a non-function");
    }
  }
}
const result = size.fileFinishedImporting("modules/wishlists/records/WishlistRecommendationRecord.tsx");

export default WishlistRecommendationRecord;
export const WishlistRecommendationReason = { WISHLIST: "WISHLIST", RECOMMENDATION: "RECOMMENDATION" };
