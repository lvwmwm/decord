// Module ID: 15658
// Function ID: 15659
// Name: usePremiumTrialOfferCandidates
// Dependencies: [6221, 6223, 1394, 8807, 6220, 563, 2]
// Exports: usePremiumTrialOfferCandidates

// Module 15658 (usePremiumTrialOfferCandidates)
import GenericUserOffersExperimentDefault from "GenericUserOffersExperiment" /* 8807 */;
import UserOfferStore from "UserOfferStore" /* 6221 */;
import ReferralTrialStore from "ReferralTrialStore" /* 6223 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

let c10;
let c9;
let closure_12;
let closure_14;
let hasOwnProperty;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let unpackModuleId;
({ PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID: hasOwnProperty, PREMIUM_TIER_2_REACTIVATION_TRIAL_ID: metroRequire, PREMIUM_TIER_2_HFU_ONE_WEEK_TRIAL_ID: metroImportDefault, PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID: metroImportAll, PREMIUM_TIER_2_HFU_ONE_MONTH_TRIAL_ID: c9, PREMIUM_TIER_2_AUTH3_TRIAL_ID: c10, PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID: unpackModuleId, PREMIUM_TIER_2_REFERRAL_TRIAL_ID: closure_12, PREMIUM_TIER_2_REVERSE_FOLLOWUP_TRIAL_ID: map1, PREMIUM_TIER_2_TRIAL_FOR_EVERYONE_TRIAL_ID: closure_14 } = PremiumConstants);
const result = size.fileFinishedImporting("modules/premium/hooks/usePremiumTrialOfferCandidates.tsx");

export function usePremiumTrialOfferCandidates(arg0, has, arg2) {
  let closure_0;
  _require = arg0;
  let obj = arg2;
  if (arg2 === undefined) {
    const tmp = importDefault;
    let tmp2 = dependencyMap;
    obj = GenericUserOffersExperimentDefault;
  }
  const obj2 = require("useTrialOffer");
  const trialOffer = obj2.useTrialOffer(closure_5);
  const obj3 = require("useTrialOffer");
  const trialOffer1 = obj3.useTrialOffer(closure_6);
  let items = [UserOfferStore];
  const obj4 = require("useStateFromStores");
  const stateFromStores = obj4.useStateFromStores(items, () => {
    const items = [closure_1_7, closure_1_8, closure_1_9, closure_1_11];
    return authStore.getAnyOfUserTrialOfferId(items);
  });
  const obj5 = require("useTrialOffer");
  const trialOffer2 = obj5.useTrialOffer(stateFromStores);
  const obj6 = require("useTrialOffer");
  const trialOffer3 = obj6.useTrialOffer(closure_10);
  const obj7 = require("useTrialOffer");
  const trialOffer4 = obj7.useTrialOffer(closure_13);
  const obj8 = require("useTrialOffer");
  let trialOffer5 = obj8.useTrialOffer(closure_12);
  const obj9 = require("useTrialOffer");
  const trialOffer6 = obj9.useTrialOffer(closure_14);
  const items1 = [UserOfferStore];
  const obj10 = require("useStateFromStores");
  const stateFromStores1 = obj10.useStateFromStores(items1, () => authStore.getGenericUserTrialOfferId());
  const obj11 = require("useTrialOffer");
  const trialOffer7 = obj11.useTrialOffer(stateFromStores1);
  const items2 = [ReferralTrialStore];
  const obj12 = require("useStateFromStores");
  const stateFromStores2 = obj12.useStateFromStores(items2, () => {
    let tmp2 = null;
    if (undefined !== closure_0) {
      let relevantUserTrialOffer = ReferralTrialStore.getRelevantUserTrialOffer(tmp);
      if (relevantUserTrialOffer == null) {
        relevantUserTrialOffer = null;
      }
      tmp2 = relevantUserTrialOffer;
    }
    return tmp2;
  });
  if (null != has) {
    let tmp14;
    if (null != trialOffer5) {
      tmp14 = null;
    }
    if (tmp14 == null) {
      if (null != has) {
        let tmp15;
        if (null != stateFromStores2) {
          tmp15 = null;
        }
        tmp14 = tmp15;
      }
      tmp15 = stateFromStores2;
    }
    if (tmp14 == null) {
      if (null != has) {
        let tmp16;
        if (null != trialOffer6) {
          tmp16 = null;
        }
        tmp14 = tmp16;
      }
      tmp16 = trialOffer6;
    }
    if (tmp14 == null) {
      if (null != has) {
        let tmp17;
        if (null != trialOffer) {
          tmp17 = null;
        }
        tmp14 = tmp17;
      }
      tmp17 = trialOffer;
    }
    if (tmp14 == null) {
      if (null != has) {
        let tmp18;
        if (null != trialOffer1) {
          tmp18 = null;
        }
        tmp14 = tmp18;
      }
      tmp18 = trialOffer1;
    }
    if (tmp14 == null) {
      if (null != has) {
        let tmp19;
        if (null != trialOffer2) {
          tmp19 = null;
        }
        tmp14 = tmp19;
      }
      tmp19 = trialOffer2;
    }
    if (tmp14 == null) {
      if (null != has) {
        let tmp20;
        if (null != trialOffer3) {
          tmp20 = null;
        }
        tmp14 = tmp20;
      }
      tmp20 = trialOffer3;
    }
    if (tmp14 == null) {
      if (null != has) {
        let tmp21;
        if (null != trialOffer4) {
          tmp21 = null;
        }
        tmp14 = tmp21;
      }
      tmp21 = trialOffer4;
    }
    if (obj.useConfig({ location: "usePremiumTrialOfferCandidates" }).enabled) {
      if (trialOffer5 == null) {
        trialOffer5 = stateFromStores2;
      }
      if (trialOffer5 == null) {
        trialOffer5 = trialOffer6;
      }
      if (trialOffer5 == null) {
        trialOffer5 = trialOffer7;
      }
      if (trialOffer5 == null) {
        trialOffer5 = trialOffer4;
      }
      tmp14 = trialOffer5;
    }
    return tmp14;
  }
  tmp14 = trialOffer5;
}
