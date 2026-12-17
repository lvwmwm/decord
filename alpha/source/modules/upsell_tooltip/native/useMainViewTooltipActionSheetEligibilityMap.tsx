// Module ID: 20165
// Function ID: 20166
// Name: useMainViewTooltipActionSheetEligibilityMap
// Dependencies: [32, 20115, 9723, 1234, 5161, 7756, 1393, 1081, 1088, 504, 20166, 1633, 8713, 6139, 20167, 10509, 9727, 18054, 10589, 10594, 5346, 5151, 20168, 20169, 20170, 20113, 20171, 17676, 20172, 20152, 7759, 7758, 2]
// Exports: useMainViewTooltipActionSheetMap

// Module 20165 (useMainViewTooltipActionSheetEligibilityMap)
import get_initialized from "get initialized" /* 504 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import DurationsDefault from "Durations" /* 1088 */;
import ApplicationAccountLinkingConstants from "ApplicationAccountLinkingConstants" /* 7756 */;
import MainViewTooltipActionSheetsDisabledExperimentDefault from "MainViewTooltipActionSheetsDisabledExperiment" /* 20166 */;
import useGiftingPromotionAssetsReadyDefault from "useGiftingPromotionAssetsReady" /* 20168 */;
import useLaunchAccountLinkingCampaignDefault from "useLaunchAccountLinkingCampaign" /* 20171 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import GooglePlayPriceChangeStore from "GooglePlayPriceChangeStore" /* 20115 */;
import PromotionsStore from "PromotionsStore" /* 9723 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5161 */;
import PremiumConstants from "PremiumConstants" /* 1393 */;
import size from "module_2" /* 2 */;

let PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID;
let PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID;
let PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID;
let PREMIUM_TIER_2_REACTIVATION_TRIAL_ID;
let c9;
let tmp;
const MetaQuestUtils = tmp(1633);
const dismissible_content = tmp(5151);
const DismissibleContentUnsafeUtils = tmp(5346);
const usePremiumTrialOffer = tmp(6139);
const useGetOrFetchApplications = tmp(7758);
const useAuthorizedAppsToken = tmp(7759);
const usePremiumDiscountOffer = tmp(8713);
const MarketingSurfaceType = tmp(9727);
const usePromotionMarketingSurface = tmp(10509);
const GiftPromotionReminderExperiment2 = tmp(10589);
const GiftingBadgesUtils = tmp(10594);
const CustomTypingIndicatorNewPresetsExperiment = tmp(17676);
const MobileBottomSheetCopy = tmp(18054);
const RobloxConnectionCoachmark = tmp(20113);
const bloonsTDBattlesUpsellExperiment2 = tmp(20152);
const PremiumTrialOfferActionSheetKillSwitchExperiment2 = tmp(20167);
const useNitroFileUploadMarketingEligible = tmp(20169);
const useEclairMarketingEligible = tmp(20170);
const useHexagonCampaignExpirySheetEligibility = tmp(20172);
let closure_8 = ApplicationAccountLinkingConstants.ApplicationAccountLinkingConstants;
({ SubscriptionTrials: c9, PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID, PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID, PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID, PREMIUM_TIER_2_REACTIVATION_TRIAL_ID } = PremiumConstants);
const UserSettingsTypes = UserSettingsConstants.UserSettingsTypes;
const MainViewTooltipActionSheets = "MainViewTooltipActionSheets";
let cooldownConfig = { cooldownDurationMs: DurationsDefault.Millis.DAY };
let items = [PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID, PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID, PREMIUM_TIER_2_REACTIVATION_TRIAL_ID, PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/upsell_tooltip/native/useMainViewTooltipActionSheetEligibilityMap.tsx");

export function useMainViewTooltipActionSheetMap() {
  let componentType;
  let componentType1;
  let constants;
  let fetched;
  let id;
  let id1;
  let id2;
  let id3;
  let isExpiredEligible;
  let isExpiringSoonEligible;
  let isGiftCoachmarkAssetReady;
  let isGiftReminderAssetReady;
  let num;
  let num2;
  let obj10;
  let obj13;
  let obj15;
  let obj17;
  let obj19;
  let obj21;
  let obj32;
  let obj38;
  let priceChangeId;
  let promotionId;
  let promotionId1;
  let promotionId2;
  let promotionId3;
  let str2;
  let surface;
  let tmp33;
  let tmp8;
  let tmp9;
  let token;
  const f122262 = () => {
    const items = [, ];
    ({ shouldShowGooglePlayPriceChange: arr[0], priceChangeRecord: arr[1] } = GooglePlayPriceChangeStore);
    return items;
  };
  cooldownConfig = get_initialized;
  let items = [UserSettingsProtoStore];
  let stateFromStores = cooldownConfig.useStateFromStores(items, () => UserSettingsProtoStore.hasLoaded(constants.PRELOADED_USER_SETTINGS));
  const obj2 = MainViewTooltipActionSheetsDisabledExperimentDefault;
  const obj3 = { location: MainViewTooltipActionSheets };
  const disabled = obj2.getConfig(obj3).disabled;
  const items1 = [UserRequiredActionStore];
  const obj4 = get_initialized;
  const stateFromStores1 = obj4.useStateFromStores(items1, () => UserRequiredActionStore.hasAction());
  if (stateFromStores) {
    stateFromStores = !disabled;
  }
  if (stateFromStores) {
    stateFromStores = !stateFromStores1;
  }
  if (stateFromStores) {
    const tmpResult = MetaQuestUtils;
    stateFromStores = !tmpResult.isMetaQuest();
  }
  const items2 = [GooglePlayPriceChangeStore];
  const tmpResult21 = get_initialized;
  [tmp8, tmp9] = tmpResult21.useStateFromStoresArray(items2, f122262);
  _slicedToArray(tmpResult21.useStateFromStoresArray(items2, f122262), 2);
  const tmpResult22 = usePremiumDiscountOffer;
  const premiumDiscountOffer = tmpResult22.usePremiumDiscountOffer();
  const tmpResult23 = usePremiumTrialOffer;
  const premiumTrialOffer = tmpResult23.usePremiumTrialOffer();
  const PremiumTrialOfferActionSheetKillSwitchExperiment = PremiumTrialOfferActionSheetKillSwitchExperiment2.PremiumTrialOfferActionSheetKillSwitchExperiment;
  const enabled = PremiumTrialOfferActionSheetKillSwitchExperiment.useConfig({ location: tmp5 }).enabled;
  const tmpResult24 = usePromotionMarketingSurface;
  const promotionMarketingSurface = tmpResult24.usePromotionMarketingSurface(MarketingSurfaceType.MarketingSurfaceType.MOBILE_BOTTOM_SHEET);
  if (promotionMarketingSurface != null) {
    surface = promotionMarketingSurface.surface;
  }
  let mobileBottomSheetCopy = null;
  if (null != promotionMarketingSurface) {
    const tmpResult25 = MobileBottomSheetCopy;
    mobileBottomSheetCopy = tmpResult25.getMobileBottomSheetCopy(promotionMarketingSurface);
  }
  const items3 = [PromotionsStore];
  const tmpResult26 = get_initialized;
  const stateFromStores2 = tmpResult26.useStateFromStores(items3, () => {
    const giftPromotion = PromotionsStore.getGiftPromotion();
    let id;
    if (giftPromotion != null) {
      id = giftPromotion.id;
    }
    return id;
  });
  const items4 = [PromotionsStore];
  const tmpResult27 = get_initialized;
  const stateFromStores3 = tmpResult27.useStateFromStores(items4, () => {
    const marketingComponentBySurface = PromotionsStore.getMarketingComponentBySurface(MarketingSurfaceType.MarketingSurfaceType.GIFT_ICON_COACHMARK);
    let surface = null;
    if (null != marketingComponentBySurface) {
      surface = marketingComponentBySurface.surface;
    }
    return surface;
  });
  const items5 = [PromotionsStore];
  const tmpResult28 = get_initialized;
  const stateFromStores4 = tmpResult28.useStateFromStores(items5, () => {
    const marketingComponentBySurface = PromotionsStore.getMarketingComponentBySurface(MarketingSurfaceType.MarketingSurfaceType.GIFT_REMINDER_COACHMARK);
    let surface = null;
    if (null != marketingComponentBySurface) {
      surface = marketingComponentBySurface.surface;
    }
    return surface;
  });
  const GiftPromotionReminderExperiment = GiftPromotionReminderExperiment2.GiftPromotionReminderExperiment;
  let enabled2 = GiftPromotionReminderExperiment.useConfig({ location: tmp5 }).enabled;
  let isDismissed = null != stateFromStores2;
  const tmpResult29 = GiftingBadgesUtils;
  const isEligibleToShowGiftingBadgeCoachmark = tmpResult29.useIsEligibleToShowGiftingBadgeCoachmark();
  if (isDismissed) {
    const tmpResult30 = DismissibleContentUnsafeUtils;
    isDismissed = tmpResult30.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET, stateFromStores2).isDismissed;
  }
  let isDismissed2 = null != stateFromStores2;
  if (isDismissed2) {
    const tmpResult31 = DismissibleContentUnsafeUtils;
    isDismissed2 = tmpResult31.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER, stateFromStores2).isDismissed;
  }
  let tmp19 = null;
  const tmp4Result = useGiftingPromotionAssetsReadyDefault;
  if (!isDismissed) {
    tmp19 = stateFromStores3;
  }
  let tmp20 = null;
  if (!isDismissed2) {
    tmp20 = stateFromStores4;
  }
  ({ isGiftCoachmarkAssetReady, isGiftReminderAssetReady } = tmp4Result(tmp19, tmp20));
  tmp4Result(tmp19, tmp20);
  const tmpResult32 = useNitroFileUploadMarketingEligible;
  const nitroFileUploadAnnouncementEligible = tmpResult32.useNitroFileUploadAnnouncementEligible(tmp5);
  const tmpResult33 = useNitroFileUploadMarketingEligible;
  const nitroFileUploadUpsellEligible = tmpResult33.useNitroFileUploadUpsellEligible(tmp5);
  const tmpResult34 = useEclairMarketingEligible;
  const eclairAnnouncementEligible = tmpResult34.useEclairAnnouncementEligible(tmp5);
  const tmpResult35 = useEclairMarketingEligible;
  const eclairUpsellEligible = tmpResult35.useEclairUpsellEligible(tmp5);
  const tmpResult36 = RobloxConnectionCoachmark;
  const shouldShowRobloxConnectionCoachmark = tmpResult36.useShouldShowRobloxConnectionCoachmark();
  const tmp27 = useLaunchAccountLinkingCampaignDefault(stateFromStores);
  const tmpResult37 = CustomTypingIndicatorNewPresetsExperiment;
  const enabled3 = tmpResult37.useCustomTypingIndicatorNewPresetsConfig(tmp5).enabled;
  const tmpResult38 = useHexagonCampaignExpirySheetEligibility;
  const hexagonCampaignExpirySheetEligibility = tmpResult38.useHexagonCampaignExpirySheetEligibility(tmp5);
  ({ isExpiringSoonEligible, isExpiredEligible } = hexagonCampaignExpirySheetEligibility);
  const bloonsTDBattlesUpsellExperiment = bloonsTDBattlesUpsellExperiment2.bloonsTDBattlesUpsellExperiment;
  const enabled4 = bloonsTDBattlesUpsellExperiment.getConfig({ location: tmp5 }, { autoTrackExposure: false }).enabled;
  const obj5 = { disableFetch: !enabled4 };
  const tmpResult39 = useAuthorizedAppsToken;
  const authorizedAppsToken = tmpResult39.useAuthorizedAppsToken(closure_8.BLOONS_TD_BATTLES_2_APPLICATION_ID, obj5);
  ({ fetched, token } = authorizedAppsToken);
  useGetOrFetchApplications;
  const obj6 = {};
  if (stateFromStores) {
    const GOOGLE_PLAY_PRICE_CHANGE_ACTION_SHEET = dismissible_content.DismissibleContent.GOOGLE_PLAY_PRICE_CHANGE_ACTION_SHEET;
    const obj7 = { isEligible: tmp8, newSnowflakeId: priceChangeId, actionSheetProperties: {} };
    priceChangeId = undefined;
    if (tmp9 != null) {
      priceChangeId = tmp9.priceChangeId;
    }
    obj6[GOOGLE_PLAY_PRICE_CHANGE_ACTION_SHEET] = obj7;
    let tmp35 = null != premiumDiscountOffer;
    const DISCOUNT_OFFER_ACTION_SHEET = dismissible_content.DismissibleContent.DISCOUNT_OFFER_ACTION_SHEET;
    if (tmp35) {
      tmp35 = null == premiumDiscountOffer.expiresAt;
    }
    const obj8 = { isEligible: tmp35, newSnowflakeId: id, actionSheetProperties: obj10 };
    id = undefined;
    if (premiumDiscountOffer != null) {
      id = premiumDiscountOffer.id;
    }
    if (null != premiumDiscountOffer) {
      obj10 = { userDiscountOffer: premiumDiscountOffer };
      const obj9 = { userDiscountOffer: premiumDiscountOffer };
    } else {
      obj10 = {};
    }
    obj6[DISCOUNT_OFFER_ACTION_SHEET] = obj8;
    let tmp37 = null != premiumTrialOffer;
    const MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET = dismissible_content.DismissibleContent.MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET;
    if (tmp37) {
      tmp37 = null == premiumTrialOffer.expiresAt;
    }
    if (tmp37) {
      tmp37 = !enabled;
    }
    if (tmp37) {
      let hasItem = set.has(premiumTrialOffer.trialId);
      if (!hasItem) {
        const isGeneric = premiumTrialOffer.isGeneric && !(premiumTrialOffer.trialId in React4);
        hasItem = isGeneric;
      }
      tmp37 = hasItem;
    }
    const obj11 = { isEligible: tmp37, newSnowflakeId: id1, actionSheetProperties: obj13 };
    id1 = undefined;
    if (premiumTrialOffer != null) {
      id1 = premiumTrialOffer.id;
    }
    if (null != premiumTrialOffer) {
      obj13 = { userTrialOffer: premiumTrialOffer };
      const obj12 = { userTrialOffer: premiumTrialOffer };
    } else {
      obj13 = {};
    }
    obj6[MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET] = obj11;
    let tmp42 = null != mobileBottomSheetCopy;
    const PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL = dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL;
    if (tmp42) {
      let dismissibleContent;
      if (surface != null) {
        dismissibleContent = surface.dismissibleContent;
      }
      tmp42 = dismissibleContent === dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL;
    }
    const obj14 = { isEligible: tmp42, newSnowflakeId: promotionId, actionSheetProperties: obj15 };
    promotionId = undefined;
    if (promotionMarketingSurface != null) {
      promotionId = promotionMarketingSurface.promotionId;
    }
    obj15 = { bottomSheetData: surface, copy: mobileBottomSheetCopy, componentId: id2, componentType, promotionId: promotionId1 };
    id2 = undefined;
    if (promotionMarketingSurface != null) {
      id2 = promotionMarketingSurface.id;
    }
    componentType = undefined;
    if (promotionMarketingSurface != null) {
      componentType = promotionMarketingSurface.componentType;
    }
    promotionId1 = undefined;
    if (promotionMarketingSurface != null) {
      promotionId1 = promotionMarketingSurface.promotionId;
    }
    obj6[PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL] = obj14;
    let tmp48 = null != mobileBottomSheetCopy;
    const PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL = dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL;
    if (tmp48) {
      let dismissibleContent1;
      if (surface != null) {
        dismissibleContent1 = surface.dismissibleContent;
      }
      tmp48 = dismissibleContent1 === dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL;
    }
    const obj16 = { isEligible: tmp48, newSnowflakeId: promotionId2, actionSheetProperties: obj17 };
    promotionId2 = undefined;
    if (promotionMarketingSurface != null) {
      promotionId2 = promotionMarketingSurface.promotionId;
    }
    obj17 = { bottomSheetData: surface, copy: mobileBottomSheetCopy, componentId: id3, componentType: componentType1, promotionId: promotionId3 };
    id3 = undefined;
    if (promotionMarketingSurface != null) {
      id3 = promotionMarketingSurface.id;
    }
    componentType1 = undefined;
    if (promotionMarketingSurface != null) {
      componentType1 = promotionMarketingSurface.componentType;
    }
    promotionId3 = undefined;
    if (promotionMarketingSurface != null) {
      promotionId3 = promotionMarketingSurface.promotionId;
    }
    obj6[PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL] = obj16;
    let tmp54 = tmp32;
    const GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET = dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET;
    if (null != stateFromStores3) {
      tmp54 = isGiftCoachmarkAssetReady;
    }
    const obj18 = { isEligible: tmp54, newSnowflakeId: stateFromStores2, actionSheetProperties: obj19 };
    obj19 = { coachmarkComponent: stateFromStores3 };
    obj6[GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET] = obj18;
    let tmp55 = !tmp32;
    const GIFTING_PROMOTION_REMINDER = dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER;
    if (null != stateFromStores3) {
      tmp55 = null == stateFromStores4;
    }
    let tmp56 = !tmp55;
    if (tmp56) {
      let tmp57 = null != stateFromStores2;
      if (tmp57) {
        let tmp58 = isDismissed;
        if (tmp58) {
          if (enabled2) {
            enabled2 = null != stateFromStores4;
          }
          if (enabled2) {
            enabled2 = isGiftReminderAssetReady;
          }
          tmp58 = enabled2;
        }
        tmp57 = tmp58;
      }
      tmp56 = tmp57;
    }
    const obj20 = { isEligible: tmp56, newSnowflakeId: stateFromStores2, actionSheetProperties: obj21 };
    obj21 = { coachmarkComponent: stateFromStores4 };
    obj6[GIFTING_PROMOTION_REMINDER] = obj20;
    const obj22 = { isEligible: isEligibleToShowGiftingBadgeCoachmark, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.NEW_GIFTING_BADGES_COACHMARK] = obj22;
    const obj23 = { isEligible: true, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.CUSTOM_APP_ICONS_COACHMARK] = obj23;
    const obj24 = { isEligible: shouldShowRobloxConnectionCoachmark, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.ROBLOX_CONNECTION_COACHMARK] = obj24;
    const obj25 = { isEligible: true, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.DISPLAY_NAME_STYLES_FLYWHEEL_MOBILE_COACHMARK] = obj25;
    const obj26 = { isEligible: true, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.COLLECTIBLES_PROFILE_FRAMES_ANNOUNCEMENT] = obj26;
    const obj27 = { isEligible: nitroFileUploadAnnouncementEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.NITRO_FILE_UPLOAD_1GB_ANNOUNCEMENT] = obj27;
    const obj28 = { isEligible: nitroFileUploadUpsellEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.NITRO_FILE_UPLOAD_1GB_UPSELL] = obj28;
    const obj29 = { isEligible: eclairAnnouncementEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.ECLAIR_ANNOUNCEMENT] = obj29;
    const obj30 = { isEligible: eclairUpsellEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.ECLAIR_UPSELL] = obj30;
    const obj31 = { isEligible: true, actionSheetProperties: obj32 };
    obj32 = { dismissNewPresetsSheet: enabled3 };
    obj6[dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_COACHMARK] = obj31;
    const obj33 = { isEligible: enabled3, actionSheetProperties: { variant: "new_presets" } };
    obj6[dismissible_content.DismissibleContent.CUSTOM_TYPING_INDICATOR_MOBILE_NEW_PRESETS_ACTION_SHEET] = obj33;
    let tmp59 = enabled4;
    const BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL = dismissible_content.DismissibleContent.BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL;
    if (tmp59) {
      let tmp60 = null != tmp31;
      if (tmp60) {
        let tmp61 = !fetched;
        if (fetched) {
          tmp61 = null != token;
        }
        tmp60 = !tmp61;
      }
      tmp59 = tmp60;
    }
    const obj34 = { isEligible: tmp59, actionSheetProperties: {} };
    obj6[BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL] = obj34;
    const obj35 = { isEligible: isExpiredEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRED_PROMO_SHEET] = obj35;
    const obj36 = { isEligible: isExpiringSoonEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRING_PROMO_SHEET] = obj36;
    let str;
    const obj37 = { isEligible: null != tmp27, cooldownConfig, actionSheetProperties: obj38 };
    const LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET = dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET;
    if (tmp27 != null) {
      str = tmp27.campaignId;
    }
    if (str == null) {
      str = "";
    }
    obj38 = { campaignId: str, applicationId: str2, orbCount: num, endAtUnixS: num2 };
    str2 = undefined;
    if (tmp27 != null) {
      str2 = tmp27.applicationId;
    }
    if (str2 == null) {
      str2 = "";
    }
    num = undefined;
    if (tmp27 != null) {
      num = tmp27.orbCount;
    }
    if (num == null) {
      num = 0;
    }
    num2 = undefined;
    if (tmp27 != null) {
      num2 = tmp27.endAtUnixS;
    }
    if (num2 == null) {
      num2 = 0;
    }
    obj6[LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET] = obj37;
    tmp33 = obj6;
  } else {
    tmp33 = obj6;
  }
  return tmp33;
}
