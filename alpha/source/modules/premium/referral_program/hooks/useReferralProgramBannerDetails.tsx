// Module ID: 14167
// Function ID: 14168
// Name: useReferralProgramBannerDetails
// Dependencies: [5, 19, 1390, 6129, 504, 7933, 2]
// Exports: useReferralProgramBannerDetails

// Module 14167 (useReferralProgramBannerDetails)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1390 */;
import ReferralTrialStore from "ReferralTrialStore" /* 6129 */;
import size from "module_2" /* 2 */;

let c1, c2;

const result = size.fileFinishedImporting("modules/premium/referral_program/hooks/useReferralProgramBannerDetails.tsx");

export const MAX_REFERRALS_SENT = 3;
export function useReferralProgramBannerDetails() {
  let items3;
  let obj4;
  let stateFromStoresArray;
  let obj = stateFromStoresArray(504);
  const items = [ReferralTrialStore];
  stateFromStoresArray = obj.useStateFromStoresArray(items, () => authStore.getSentUserIds());
  let obj2 = stateFromStoresArray(504);
  const items1 = [UserStore];
  const items2 = [stateFromStoresArray];
  const stateFromStoresArray1 = obj2.useStateFromStoresArray(items1, () => {
    let user;
    const mapped = stateFromStoresArray.map((item) => user.getUser(item));
    return mapped.filter((item) => null != item);
  });
  const effect = react.useEffect(() => {
    let obj = function _fetchRecipient() {
      obj = closure_2_2(function*(arg0, value) {
        let closure_0 = arg0;
        if (c1 === 2) {
          c1 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp2 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c3;
          try {
            c1 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c1 = 3;
                throw value;
              } else if (arg0 === 2) {
                c1 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                c3 = 1;
                c2 = 2;
                const obj2 = closure_0(c1[5]);
                c1 = 1;
                const obj5 = { value: obj2.getUser(closure_0), done: false };
                return obj5;
              }
            } else {
              if (1 === tmp3) {
                c3 = 0;
              } else if (arg0 === 1) {
                c1 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c1 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                c3 = 0;
              }
              c1 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp7) {
            if (0 === c3) {
              c1 = 3;
              throw tmp7;
            } else {
              c2 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    const item = stateFromStoresArray.forEach((item) => {
      function fetchRecipient(item) {
        return obj(...arguments);
      }
      !fetchRecipient(item);
    });
  }, items2);
  let obj3 = { referralSentUsers: stateFromStoresArray1, hasSentAllReferrals: 3 === stateFromStoresArray.length, refreshAt: obj4.useStateFromStores(items3, () => authStore.getRefreshAt()) };
  obj4 = stateFromStoresArray(504);
  items3 = [ReferralTrialStore];
  return obj3;
}
