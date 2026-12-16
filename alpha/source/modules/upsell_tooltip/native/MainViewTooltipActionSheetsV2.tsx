// Module ID: 20073
// Function ID: 20074
// Name: MainViewTooltipActionSheetsV2
// Dependencies: [5, 32, 19, 5741, 1234, 1071, 5159, 21, 20074, 2126, 20076, 20077, 20078, 18016, 20080, 17988, 20082, 20088, 20090, 20097, 20102, 20103, 20106, 13124, 20107, 20114, 20115, 20121, 20129, 5146, 5153, 1259, 5150, 11558, 5341, 5147, 20130, 5481, 504, 11557, 2]
// Exports: default

// Module 20073 (MainViewTooltipActionSheetsV2)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import dismissible_content from "dismissible_content" /* 5146 */;
import DismissibleContentTypes from "DismissibleContentTypes" /* 5153 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5159 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import "react";
import react_mod from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5741 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import size from "module_2" /* 2 */;

let c2, c3, closure_7;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let tmp3;
function ReferralProgramEntryPointActionSheetImporter() {
  return asyncRequire(20114, dependencyMap.paths);
}
function GiftingBadgesCoachmarkImporter() {
  return asyncRequire(20088, dependencyMap.paths);
}
function AppIconsCoachMarkImporter() {
  return asyncRequire(20074, dependencyMap.paths);
}
function RobloxConnectionCoachmarkImporter() {
  return asyncRequire(20077, dependencyMap.paths);
}
function DisplayNameStylesFlywheelMobileActionSheetImporter() {
  return asyncRequire(20082, dependencyMap.paths);
}
function CollectiblesMobileAnnouncementActionSheetImporter() {
  return asyncRequire(20090, dependencyMap.paths);
}
function NitroFileUploadAnnouncementPromoSheetImporter() {
  return asyncRequire(20097, dependencyMap.paths);
}
function NitroFileUploadUpsellPromoSheetImporter() {
  return asyncRequire(20102, dependencyMap.paths);
}
function EclairAnnouncementPromoSheetImporter() {
  return asyncRequire(20103, dependencyMap.paths);
}
function EclairUpsellPromoSheetImporter() {
  return asyncRequire(20106, dependencyMap.paths);
}
function BloonsTDBattlesAccountLinkUpsellImporter() {
  return asyncRequire(20115, dependencyMap.paths);
}
class GiftingPromotionCoachmarkImporter {
  constructor() {
    return asyncRequire(20076, dependencyMap.paths);
  }
}
class PremiumMarketingMomentActionSheetImporter {
  constructor() {
    return asyncRequire(18016, dependencyMap.paths);
  }
}
class CustomTypingIndicatorAnnounceActionSheetImporter {
  constructor() {
    return asyncRequire(13124, dependencyMap.paths);
  }
}
function trackActionSheetImpression(actionSheetConfig) {
  let CONTENT_TYPES_WITH_BYPASS_FATIGUE;
  let str;
  const tmp = null != ActionSheetStore.getContent();
  const tmp3 = AnalyticsUtilsDefault;
  const track = tmp3.track;
  const MAIN_VIEW_ACTION_SHEET_SELECTED = AnalyticEvents.MAIN_VIEW_ACTION_SHEET_SELECTED;
  const id = actionSheetConfig.id;
  const obj = { dc_id: dismissible_content.DismissibleContent[actionSheetConfig.id], dc_type: str, bypass_fatigue: CONTENT_TYPES_WITH_BYPASS_FATIGUE.has(actionSheetConfig.id), is_another_action_sheet_open: tmp };
  str = "snowflake_bound";
  const obj2 = DismissibleContentTypes;
  if (!obj2.isSnowflakeBoundDismissibleContent(id)) {
    let str2 = "versioned";
    const tmp4Result = DismissibleContentTypes;
    if (!tmp4Result.isVersionedDismissibleContent(id)) {
      let str3 = "single_use";
      const tmp4Result2 = DismissibleContentTypes;
      if (tmp4Result2.isTimeRecurringDismissibleContent(id)) {
        str3 = "time_recurring";
      }
      str2 = str3;
    }
    str = str2;
  }
  CONTENT_TYPES_WITH_BYPASS_FATIGUE = tmp4(5150).CONTENT_TYPES_WITH_BYPASS_FATIGUE;
  track(MAIN_VIEW_ACTION_SHEET_SELECTED, obj);
}
function TrackedDismissibleActionSheet(actionSheetConfig) {
  actionSheetConfig = actionSheetConfig.actionSheetConfig;
  const hasTrackedRef = actionSheetConfig.hasTrackedRef;
  const merged = Object.assign(actionSheetConfig, Object.assign({ actionSheetConfig: 0, hasTrackedRef: 0 }));
  const items = [actionSheetConfig, hasTrackedRef];
  closure_6(() => {
    if (!hasTrackedRef.current) {
      tmp.current = true;
      trackActionSheetImpression(actionSheetConfig);
    }
  }, items);
  const DismissibleActionSheet = actionSheetConfig(11558).DismissibleActionSheet;
  const merged1 = Object.assign(merged);
  return <DismissibleActionSheet />;
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ useEffect: metroRequire, useMemo: metroImportDefault, useRef: metroImportAll } = react);
const AnalyticEvents = Constants.AnalyticEvents;
const constants = DismissibleContentConstants.DismissibleContentGroupName;
const jsx = Fragment.jsx;
const MainViewTooltipActionSheets = "MainViewTooltipActionSheets";
let obj = {
  id: dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRED_PROMO_SHEET,
  importer: function HexagonCampaignExpiredPromoSheetImporter() {
    return asyncRequire(20121, dependencyMap.paths);
  }
};
let items = [obj, , , ];
let obj2 = {
  id: dismissible_content.DismissibleContent.GOOGLE_PLAY_PRICE_CHANGE_ACTION_SHEET,
  importer: function GooglePlayPriceChangeActionSheetImporter() {
    return asyncRequire(20078, dependencyMap.paths);
  }
};
items[1] = obj2;
let obj3 = {
  id: dismissible_content.DismissibleContent.DISCOUNT_OFFER_ACTION_SHEET,
  importer: function PremiumDiscountOfferActionSheetImporter() {
    return asyncRequire(20080, dependencyMap.paths);
  }
};
items[2] = obj3;
let obj4 = {
  id: dismissible_content.DismissibleContent.MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET,
  importer: function PremiumTrialOfferActionSheetImporter() {
    return asyncRequire(17988, dependencyMap.paths);
  }
};
items[3] = obj4;
let items1 = [...items];
let obj5 = {
  id: dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRING_PROMO_SHEET,
  importer: function HexagonCampaignExpiringPromoSheetImporter() {
    return asyncRequire(20129, dependencyMap.paths);
  }
};
items1[tmp3] = obj5;
const sum = tmp3 + 1;
let obj6 = { id: dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL, importer: PremiumMarketingMomentActionSheetImporter };
items1[sum] = obj6;
const sum1 = sum + 1;
let obj7 = { id: dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL, importer: PremiumMarketingMomentActionSheetImporter };
items1[sum1] = obj7;
const sum2 = sum1 + 1;
let obj8 = {
  id: dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET,
  importer: function LaunchAccountLinkingCampaignActionSheetImporter() {
    return asyncRequire(20107, dependencyMap.paths);
  }
};
items1[sum2] = obj8;
const sum3 = sum2 + 1;
items1[sum3] = { id: dismissible_content.DismissibleContent.MOBILE_REFERRAL_PROGRAM_BOTTOM_SHEET_ENTRYPOINT, importer: ReferralProgramEntryPointActionSheetImporter };
const sum4 = sum3 + 1;
const obj9 = { id: dismissible_content.DismissibleContent.MOBILE_REFERRAL_PROGRAM_BOTTOM_SHEET_ENTRYPOINT, importer: ReferralProgramEntryPointActionSheetImporter };
items1[sum4] = { id: dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET, importer: GiftingPromotionCoachmarkImporter };
const sum5 = sum4 + 1;
const obj10 = { id: dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET, importer: GiftingPromotionCoachmarkImporter };
items1[sum5] = { id: dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER, importer: GiftingPromotionCoachmarkImporter };
const sum6 = sum5 + 1;
({ id: dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER, importer: GiftingPromotionCoachmarkImporter });
items1[sum6] = { id: dismissible_content.DismissibleContent.NEW_GIFTING_BADGES_COACHMARK, importer: GiftingBadgesCoachmarkImporter };
const sum7 = sum6 + 1;
({ id: dismissible_content.DismissibleContent.NEW_GIFTING_BADGES_COACHMARK, importer: GiftingBadgesCoachmarkImporter });
items1[sum7] = { id: dismissible_content.DismissibleContent.CUSTOM_APP_ICONS_COACHMARK, importer: AppIconsCoachMarkImporter };
const sum8 = sum7 + 1;
({ id: dismissible_content.DismissibleContent.CUSTOM_APP_ICONS_COACHMARK, importer: AppIconsCoachMarkImporter });
items1[sum8] = { id: dismissible_content.DismissibleContent.ROBLOX_CONNECTION_COACHMARK, importer: RobloxConnectionCoachmarkImporter };
const sum9 = sum8 + 1;
({ id: dismissible_content.DismissibleContent.ROBLOX_CONNECTION_COACHMARK, importer: RobloxConnectionCoachmarkImporter });
items1[sum9] = { id: dismissible_content.DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_MOBILE_COACHMARK, importer: DisplayNameStylesFlywheelMobileActionSheetImporter };
const sum10 = sum9 + 1;
({ id: dismissible_content.DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_MOBILE_COACHMARK, importer: DisplayNameStylesFlywheelMobileActionSheetImporter });
items1[sum10] = { id: dismissible_content.DismissibleContent.COLLECTIBLES_PROFILE_FRAMES_ANNOUNCEMENT, importer: CollectiblesMobileAnnouncementActionSheetImporter };
const sum11 = sum10 + 1;
({ id: dismissible_content.DismissibleContent.COLLECTIBLES_PROFILE_FRAMES_ANNOUNCEMENT, importer: CollectiblesMobileAnnouncementActionSheetImporter });
items1[sum11] = { id: dismissible_content.DismissibleContent.NITRO_FILE_UPLOAD_1GB_ANNOUNCEMENT, importer: NitroFileUploadAnnouncementPromoSheetImporter };
const sum12 = sum11 + 1;
({ id: dismissible_content.DismissibleContent.NITRO_FILE_UPLOAD_1GB_ANNOUNCEMENT, importer: NitroFileUploadAnnouncementPromoSheetImporter });
items1[sum12] = { id: dismissible_content.DismissibleContent.NITRO_FILE_UPLOAD_1GB_UPSELL, importer: NitroFileUploadUpsellPromoSheetImporter };
const sum13 = sum12 + 1;
({ id: dismissible_content.DismissibleContent.NITRO_FILE_UPLOAD_1GB_UPSELL, importer: NitroFileUploadUpsellPromoSheetImporter });
items1[sum13] = { id: dismissible_content.DismissibleContent.ECLAIR_ANNOUNCEMENT, importer: EclairAnnouncementPromoSheetImporter };
const sum14 = sum13 + 1;
({ id: dismissible_content.DismissibleContent.ECLAIR_ANNOUNCEMENT, importer: EclairAnnouncementPromoSheetImporter });
items1[sum14] = { id: dismissible_content.DismissibleContent.ECLAIR_UPSELL, importer: EclairUpsellPromoSheetImporter };
const sum15 = sum14 + 1;
({ id: dismissible_content.DismissibleContent.ECLAIR_UPSELL, importer: EclairUpsellPromoSheetImporter });
items1[sum15] = { id: dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_COACHMARK, importer: CustomTypingIndicatorAnnounceActionSheetImporter };
const sum16 = sum15 + 1;
({ id: dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_COACHMARK, importer: CustomTypingIndicatorAnnounceActionSheetImporter });
items1[sum16] = { id: dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_ACTION_SHEET, importer: CustomTypingIndicatorAnnounceActionSheetImporter };
({ id: dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_ACTION_SHEET, importer: CustomTypingIndicatorAnnounceActionSheetImporter });
items1[sum16 + 1] = { id: dismissible_content.DismissibleContent.BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL, importer: BloonsTDBattlesAccountLinkUpsellImporter };
({ id: dismissible_content.DismissibleContent.BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL, importer: BloonsTDBattlesAccountLinkUpsellImporter });
const result = size.fileFinishedImporting("modules/upsell_tooltip/native/MainViewTooltipActionSheetsV2.tsx");

export default function MainViewTooltipActionSheetsV2() {
  let closure_3;
  let first;
  let hasTrackedRef;
  let hideSheetOnUnmount;
  let mainViewTooltipActionSheetMap;
  let obj6;
  let ref;
  let ref2;
  let stateFromStores;
  let str6;
  let tmp = mainViewTooltipActionSheetMap;
  const tmp2 = first;
  let obj = mainViewTooltipActionSheetMap(first[36]);
  mainViewTooltipActionSheetMap = obj.useMainViewTooltipActionSheetMap();
  let obj2 = mainViewTooltipActionSheetMap(first[37]);
  const isModalOpen = obj2.useIsModalOpen();
  [first, closure_3] = react.useState(null);
  _slicedToArray = ref2(false);
  react = ref2(false);
  const items = [first];
  stateFromStores(() => {
    hasTrackedRef.current = false;
  }, items);
  let obj3 = mainViewTooltipActionSheetMap(first[38]);
  items1 = [obj6];
  stateFromStores = obj3.useStateFromStores(items1, () => obj6.getKey() === MainViewTooltipActionSheets);
  let obj4 = mainViewTooltipActionSheetMap(first[38]);
  const items2 = [hideSheetOnUnmount];
  const stateFromStores1 = obj4.useStateFromStores(items2, () => {
    const userContent = hideSheetOnUnmount.settings.userContent;
    let dismissedContents;
    if (userContent != null) {
      dismissedContents = userContent.dismissedContents;
    }
    return dismissedContents;
  });
  let obj5 = mainViewTooltipActionSheetMap(first[38]);
  const items3 = [hideSheetOnUnmount];
  const items4 = [
    mainViewTooltipActionSheetMap,
    stateFromStores1,
    obj5.useStateFromStores(items3, () => {
      const userContent = hideSheetOnUnmount.settings.userContent;
      let prop;
      if (userContent != null) {
        prop = userContent.recurringDismissibleContentStates;
      }
      return prop;
    })
  ];
  const tmp10 = closure_7(() => {
    let found = items1.find((id) => {
      if (id.id === mainViewTooltipActionSheetMap(first[29]).DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL) {
        let newSnowflakeId;
        if (closure_1_0[id.id] != null) {
          newSnowflakeId = tmp4.newSnowflakeId;
        }
        if (null != newSnowflakeId) {
          if ("" !== closure_1_0[id.id].newSnowflakeId) {
            const actionSheetProperties = tmp4.actionSheetProperties;
            let bottomSheetData;
            if (actionSheetProperties != null) {
              bottomSheetData = actionSheetProperties.bottomSheetData;
            }
            if (null != bottomSheetData) {
              const actionSheetProperties2 = tmp4.actionSheetProperties;
              let copy;
              if (actionSheetProperties2 != null) {
                copy = actionSheetProperties2.copy;
              }
            }
          }
        }
        return false;
      }
      let isEligible;
      if (closure_1_0[id.id] != null) {
        isEligible = tmp9.isEligible;
      }
      if (isEligible) {
        id = id.id;
        let tmp11 = null == tmp9;
        if (!tmp11) {
          let isDismissed;
          const tmpResult = mainViewTooltipActionSheetMap(first[30]);
          if (tmpResult.isSnowflakeBoundDismissibleContent(id)) {
            let isDismissed3 = null == tmp9.newSnowflakeId;
            if (!isDismissed3) {
              const tmpResult7 = mainViewTooltipActionSheetMap(first[34]);
              isDismissed3 = tmpResult7.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(id, tmp9.newSnowflakeId).isDismissed;
            }
            isDismissed = isDismissed3;
          } else {
            const tmpResult8 = mainViewTooltipActionSheetMap(first[30]);
            if (tmpResult8.isVersionedDismissibleContent(id)) {
              const tmpResult9 = mainViewTooltipActionSheetMap(first[35]);
              isDismissed = tmpResult9.isVersionedDismissibleContentDismissed(id, tmp9.latestVersion).isDismissed;
            } else {
              const tmpResult10 = mainViewTooltipActionSheetMap(first[30]);
              if (tmpResult10.isTimeRecurringDismissibleContent(id)) {
                let isDismissed2 = null == tmp9.cooldownConfig;
                if (!isDismissed2) {
                  const tmpResult11 = mainViewTooltipActionSheetMap(first[35]);
                  isDismissed2 = tmpResult11.isTimeRecurringDismissibleContentDismissed(id, tmp9.cooldownConfig).isDismissed;
                }
                isDismissed = isDismissed2;
              } else {
                const tmpResult12 = mainViewTooltipActionSheetMap(first[34]);
                isDismissed = tmpResult12.UNSAFE_isDismissibleContentDismissed(id);
              }
            }
          }
          tmp11 = isDismissed;
        }
        isEligible = !tmp11;
      }
      return isEligible;
    });
    if (found == null) {
      found = null;
    }
    return found;
  }, items4);
  closure_7 = tmp10;
  ref2 = ref2(null);
  const items5 = [tmp10, stateFromStores, isModalOpen];
  let tmp11 = stateFromStores(() => {
    let c0 = false;
    const tmp = ref2;
    if (null != ref2.current) {
      let _clearTimeout = clearTimeout;
      clearTimeout(tmp.current);
      tmp.current = null;
    }
    const tmp4 = stateFromStores;
    if (tmp4) {
      ref.current = true;
    } else {
      const tmp5 = isModalOpen;
      if (!tmp5) {
        let num = 0;
        const tmp6 = ref;
        if (ref.current) {
          num = 350;
        }
        if (null == closure_7) {
          tmp6.current = false;
        }
        const _setTimeout = setTimeout;
        tmp.current = setTimeout(closure_3(function*(arg0, value) {
          let v3;
          if (c3 === 2) {
            c3 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj2 = { value, done: true };
              return obj2;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            try {
              c3 = 2;
              if (0 === c2) {
                if (arg0 === 1) {
                  c3 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c3 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  let closure_1 = tmp4;
                  let closure_0;
                  ref.current = null;
                  if (null != closure_1_7) {
                    c2 = 1;
                    c3 = 1;
                    const obj4 = { value: closure_1_7.importer(), done: false };
                    return obj4;
                  } else {
                    c3(null);
                  }
                }
              } else if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj5 = { value, done: true };
                return obj5;
              } else {
                closure_0 = value;
                let isModalOpenResult = closure_129_0;
                if (!isModalOpenResult) {
                  const obj = tmp(first[37]);
                  isModalOpenResult = obj.isModalOpen();
                }
                if (!isModalOpenResult) {
                  obj6 = {
                    importer() {
                              return Promise.resolve(closure_1_0);
                            }
                  };
                  const merged = Object.assign(closure_1_7);
                  c3(obj6);
                }
              }
              c3 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } catch (tmp23) {
              c3 = 3;
              throw tmp23;
            }
          }
        }), num);
      }
    }
    return () => {
      c0 = true;
      if (null != ref.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref.current);
        ref.current = null;
      }
    };
  }, items5);
  if (null == first) {
    return null;
  } else {
    obj6 = mainViewTooltipActionSheetMap[first.id];
    if (obj6 == null) {
      obj6 = {};
    }
    hideSheetOnUnmount = first.id === tmp(tmp2[29]).DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL || first.id === tmp(tmp2[29]).DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL;
    const tmp12 = first.id === tmp(tmp2[29]).DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL || first.id === tmp(tmp2[29]).DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL;
    if (hideSheetOnUnmount) {
      if (true === obj6.isEligible) {
        if (null != obj6.newSnowflakeId) {
          if ("" !== obj6.newSnowflakeId) {
            let actionSheetProperties = obj6.actionSheetProperties;
            let bottomSheetData;
            if (actionSheetProperties != null) {
              bottomSheetData = actionSheetProperties.bottomSheetData;
            }
            if (null != bottomSheetData) {
              let actionSheetProperties2 = obj6.actionSheetProperties;
              let copy;
              if (actionSheetProperties2 != null) {
                copy = actionSheetProperties2.copy;
              }
            }
          }
        }
      }
      return null;
    }
    let id = first.id;
    let tmpResult = tmp(tmp2[30]);
    let str2 = "snowflake_bound";
    if (!tmpResult.isSnowflakeBoundDismissibleContent(id)) {
      let str3 = "versioned";
      const tmpResult3 = tmp(tmp2[30]);
      if (!tmpResult3.isVersionedDismissibleContent(id)) {
        let str4 = "single_use";
        const tmpResult4 = tmp(tmp2[30]);
        if (tmpResult4.isTimeRecurringDismissibleContent(id)) {
          str4 = "time_recurring";
        }
        str3 = str4;
      }
      str2 = str3;
    }
    if ("snowflake_bound" === str2) {
      const obj7 = {
        contentType: first.id,
        newSnowflakeId: str6,
        groupName: constants.MAIN_VIEW_TOOLTIPS,
        children(visibleContent) {
              let tmp3 = null;
              if (visibleContent.visibleContent === first.id) {
                const merged = Object.assign(obj6.actionSheetProperties);
                tmp3 = <TrackedDismissibleActionSheet actionSheetConfig={first} hasTrackedRef={hasTrackedRef} actionSheetKey={MainViewTooltipActionSheets} hideSheetOnUnmount={hideSheetOnUnmount} importer={first.importer} markAsDismissed={tmp} />;
              }
              return tmp3;
            }
      };
      str6 = obj6.newSnowflakeId;
      const SelectedSnowflakeBoundDismissibleContent = tmp(tmp2[39]).SelectedSnowflakeBoundDismissibleContent;
      const tmp22 = jsx;
      if (str6 == null) {
        str6 = "";
      }
      const tmp23 = constants;
      return tmp22(SelectedSnowflakeBoundDismissibleContent, obj7);
    } else if ("versioned" === str2) {
      let num = obj6.latestVersion;
      const SelectedVersionedDismissibleContent = tmp(tmp2[39]).SelectedVersionedDismissibleContent;
      const tmp20 = jsx;
      if (num == null) {
        num = 0;
      }
      const obj8 = {
        latestVersion: num,
        contentType: first.id,
        groupName: constants.MAIN_VIEW_TOOLTIPS,
        children(visibleContent) {
              let tmp3 = null;
              if (visibleContent.visibleContent === first.id) {
                const merged = Object.assign(obj6.actionSheetProperties);
                tmp3 = <TrackedDismissibleActionSheet actionSheetConfig={first} hasTrackedRef={hasTrackedRef} actionSheetKey={MainViewTooltipActionSheets} importer={first.importer} markAsDismissed={tmp} versionedDismissibleContentType={first.id} />;
              }
              return tmp3;
            }
      };
      return tmp20(SelectedVersionedDismissibleContent, obj8);
    } else if ("time_recurring" === str2) {
      const SelectedTimeRecurringDismissibleContent = tmp(tmp2[39]).SelectedTimeRecurringDismissibleContent;
      return <SelectedTimeRecurringDismissibleContent contentType={first.id} timeRecurringConfig={obj6.cooldownConfig} groupName={constants.MAIN_VIEW_TOOLTIPS} bypassAutoDismiss={first.id === tmp(tmp2[29]).DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET}>{function children(visibleContent) {
        let tmp3 = null;
        if (visibleContent.visibleContent === first.id) {
          const merged = Object.assign(obj6.actionSheetProperties);
          tmp3 = <TrackedDismissibleActionSheet actionSheetConfig={first} hasTrackedRef={hasTrackedRef} actionSheetKey={MainViewTooltipActionSheets} hideSheetOnUnmount={first.id === dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET} importer={first.importer} markAsDismissed={tmp} />;
        }
        return tmp3;
      }}</SelectedTimeRecurringDismissibleContent>;
    } else if ("single_use" === str2) {
      const items6 = [first.id];
      return jsx(isModalOpen(tmp2[39]), {
        contentTypes: items6,
        groupName: constants.MAIN_VIEW_TOOLTIPS,
        children(visibleContent) {
              let tmp3 = null;
              if (visibleContent.visibleContent === first.id) {
                const merged = Object.assign(obj6.actionSheetProperties);
                tmp3 = <TrackedDismissibleActionSheet actionSheetConfig={first} hasTrackedRef={hasTrackedRef} markAsDismissed={tmp} importer={first.importer} actionSheetKey={MainViewTooltipActionSheets} />;
              }
              return tmp3;
            }
      });
    } else {
      return null;
    }
  }
};
export const ACTION_SHEET_REGISTRY = items1;
export { trackActionSheetImpression };
