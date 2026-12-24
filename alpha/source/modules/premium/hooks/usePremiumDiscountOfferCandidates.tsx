// Module ID: 8808
// Function ID: 8809
// Name: usePremiumDiscountOfferCandidates
// Dependencies: [6221, 1394, 8809, 8807, 563, 2]
// Exports: usePremiumDiscountOfferCandidates

// Module 8808 (usePremiumDiscountOfferCandidates)
import useStateFromStores from "useStateFromStores" /* 563 */;
import useDiscountOfferDefault from "useDiscountOffer" /* 8807 */;
import GenericUserOffersExperimentDefault from "GenericUserOffersExperiment" /* 8809 */;
import UserOfferStore from "UserOfferStore" /* 6221 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
({ PREMIUM_TIER_2_ANNUAL_V2_20_PERCENT_DISCOUNT_ID: closure_4, PREMIUM_TIER_2_ANNUAL_V2_30_PERCENT_DISCOUNT_ID: hasOwnProperty, PREMIUM_TIER_2_LIKELIHOOD_1_MONTH_30_PERCENT_DISCOUNT_ID: metroRequire, PREMIUM_TIER_2_LIKELIHOOD_1_MONTH_40_PERCENT_DISCOUNT_ID: metroImportDefault, PREMIUM_TIER_2_LIKELIHOOD_DISCOUNT_ID: metroImportAll, PREMIUM_TIER_2_REACTIVATION_DISCOUNT_ID: c9, PREMIUM_TIER_2_REENGAGEMENT_1_MONTH_40_PERCENT_DISCOUNT_ID: c10, SubscriptionPlans: unpackModuleId } = PremiumConstants);
let result = size.fileFinishedImporting("modules/premium/hooks/usePremiumDiscountOfferCandidates.tsx");

export function usePremiumDiscountOfferCandidates(has, arg1) {
  let PREMIUM_MONTH_TIER_2;
  let genericUserDiscountOfferId;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = GenericUserOffersExperimentDefault;
  }
  const result = UserOfferStore.canFractionalPremiumUserUseOffer();
  const tmp4 = useDiscountOfferDefault(metroImportAll, result);
  const tmp5 = useDiscountOfferDefault(React4, result);
  const tmp6 = useDiscountOfferDefault(metroRequire, result);
  const tmp7 = useDiscountOfferDefault(metroImportDefault, result);
  const tmp8 = useDiscountOfferDefault(authStore, result);
  const tmp9 = useDiscountOfferDefault(React3, result);
  const tmp10 = useDiscountOfferDefault(hasOwnProperty, result);
  const items = [UserOfferStore];
  const obj2 = useStateFromStores;
  const stateFromStores = obj2.useStateFromStores(items, () => genericUserDiscountOfferId.getGenericUserDiscountOfferId(PREMIUM_MONTH_TIER_2.PREMIUM_MONTH_TIER_2));
  let tmp12 = useDiscountOfferDefault(stateFromStores, result);
  if (null != has) {
    let tmp13;
    if (null != tmp4) {
      tmp13 = null;
    }
    if (tmp13 == null) {
      if (null != has) {
        let tmp14;
        if (null != tmp5) {
          tmp14 = null;
        }
        tmp13 = tmp14;
      }
      tmp14 = tmp5;
    }
    if (tmp13 == null) {
      if (null != has) {
        let tmp15;
        if (null != tmp6) {
          tmp15 = null;
        }
        tmp13 = tmp15;
      }
      tmp15 = tmp6;
    }
    if (tmp13 == null) {
      if (null != has) {
        let tmp16;
        if (null != tmp7) {
          tmp16 = null;
        }
        tmp13 = tmp16;
      }
      tmp16 = tmp7;
    }
    if (tmp13 == null) {
      if (null != has) {
        let tmp17;
        if (null != tmp8) {
          tmp17 = null;
        }
        tmp13 = tmp17;
      }
      tmp17 = tmp8;
    }
    if (tmp13 == null) {
      if (null != has) {
        let tmp18;
        if (null != tmp9) {
          tmp18 = null;
        }
        tmp13 = tmp18;
      }
      tmp18 = tmp9;
    }
    if (tmp13 == null) {
      if (null != has) {
        let tmp19;
        if (null != tmp10) {
          tmp19 = null;
        }
        tmp13 = tmp19;
      }
      tmp19 = tmp10;
    }
    if (obj.useConfig({ location: "usePremiumDiscountOfferCandidates" }).enabled) {
      if (tmp12 == null) {
        tmp12 = tmp9;
      }
      if (tmp12 == null) {
        tmp12 = tmp10;
      }
      tmp13 = tmp12;
    }
    return tmp13;
  }
  tmp13 = tmp4;
}
