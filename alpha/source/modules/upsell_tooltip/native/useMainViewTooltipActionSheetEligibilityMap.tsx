// Module ID: 19937
// Function ID: 19938
// Name: useMainViewTooltipActionSheetEligibilityMap
// Dependencies: [32, 1248, 6059, 19886, 9629, 1233, 5084, 7670, 1391, 1081, 1088, 504, 19938, 1631, 8622, 19939, 8618, 6054, 19940, 10413, 9633, 17880, 10492, 10497, 5273, 5074, 19941, 19942, 19943, 19884, 19944, 17503, 19945, 19924, 7673, 7672, 2]
// Exports: useMainViewTooltipActionSheetMap

// Module 19937 (useMainViewTooltipActionSheetEligibilityMap)
import get_initialized from "get initialized" /* 504 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import DurationsDefault from "Durations" /* 1088 */;
import ApplicationAccountLinkingConstants from "ApplicationAccountLinkingConstants" /* 7670 */;
import MainViewTooltipActionSheetsDisabledExperimentDefault from "MainViewTooltipActionSheetsDisabledExperiment" /* 19938 */;
import RecurringReferralReminderExperiment2 from "RecurringReferralReminderExperiment" /* 19939 */;
import useGiftingPromotionAssetsReadyDefault from "useGiftingPromotionAssetsReady" /* 19941 */;
import useLaunchAccountLinkingCampaignDefault from "useLaunchAccountLinkingCampaign" /* 19944 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import ReferralTrialStore from "ReferralTrialStore" /* 6059 */;
import GooglePlayPriceChangeStore from "GooglePlayPriceChangeStore" /* 19886 */;
import PromotionsStore from "PromotionsStore" /* 9629 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 5084 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import size from "module_2" /* 2 */;

let PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID;
let PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID;
let PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID;
let PREMIUM_TIER_2_REACTIVATION_TRIAL_ID;
let tmp;
const MetaQuestUtils = tmp(1631);
const dismissible_content = tmp(5074);
const DismissibleContentUnsafeUtils = tmp(5273);
const usePremiumTrialOffer = tmp(6054);
const useGetOrFetchApplications = tmp(7672);
const useAuthorizedAppsToken = tmp(7673);
const useIsEligibleSenderForReferralProgram = tmp(8618);
const usePremiumDiscountOffer = tmp(8622);
const MarketingSurfaceType = tmp(9633);
const usePromotionMarketingSurface = tmp(10413);
const GiftPromotionReminderExperiment2 = tmp(10492);
const GiftingBadgesUtils = tmp(10497);
const CustomTypingIndicatorNewPresetsExperiment = tmp(17503);
const MobileBottomSheetCopy = tmp(17880);
const RobloxConnectionCoachmark = tmp(19884);
const bloonsTDBattlesUpsellExperiment2 = tmp(19924);
const PremiumTrialOfferActionSheetKillSwitchExperiment2 = tmp(19940);
const useNitroFileUploadMarketingEligible = tmp(19942);
const useEclairMarketingEligible = tmp(19943);
const useHexagonCampaignExpirySheetEligibility = tmp(19945);
let closure_10 = ApplicationAccountLinkingConstants.ApplicationAccountLinkingConstants;
({ PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID, PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID, PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID, PREMIUM_TIER_2_REACTIVATION_TRIAL_ID } = PremiumConstants);
const UserSettingsTypes = UserSettingsConstants.UserSettingsTypes;
const MainViewTooltipActionSheets = "MainViewTooltipActionSheets";
let cooldownConfig = { cooldownDurationMs: DurationsDefault.Millis.DAY };
let items = [PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID, PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID, PREMIUM_TIER_2_REACTIVATION_TRIAL_ID, PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/upsell_tooltip/native/useMainViewTooltipActionSheetEligibilityMap.tsx");

export function useMainViewTooltipActionSheetMap() {
  let _location;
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
  let num2;
  let num3;
  let obj10;
  let obj13;
  let obj15;
  let obj17;
  let obj19;
  let obj21;
  let obj32;
  let obj39;
  let priceChangeId;
  let promotionId;
  let promotionId1;
  let promotionId2;
  let promotionId3;
  let str2;
  let surface;
  let tmp14;
  let tmp15;
  let tmp38;
  let tmp8;
  let tmp9;
  let token;
  const f120865 = () => {
    const items = [, ];
    ({ shouldShowGooglePlayPriceChange: arr[0], priceChangeRecord: arr[1] } = GooglePlayPriceChangeStore);
    return items;
  };
  const f120867 = () => {
    const items = [ReferralTrialStore.getReferralsRemaining({ bypassFetch: true }), ReferralTrialStore.getRecurringReminderStateId()];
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
  const tmpResult24 = get_initialized;
  [tmp8, tmp9] = tmpResult24.useStateFromStoresArray(items2, f120865);
  _slicedToArray(tmpResult24.useStateFromStoresArray(items2, f120865), 2);
  const tmpResult25 = usePremiumDiscountOffer;
  const premiumDiscountOffer = tmpResult25.usePremiumDiscountOffer();
  const items3 = [ApexExperimentStore];
  const tmpResult26 = get_initialized;
  let stateFromStores2 = tmpResult26.useStateFromStores(items3, () => {
    const RecurringReferralReminderExperiment = RecurringReferralReminderExperiment2.RecurringReferralReminderExperiment;
    const obj = { location: _location };
    return RecurringReferralReminderExperiment.getConfig(obj, { autoTrackExposure: false }).bottomSheetEnabled;
  });
  const tmpResult27 = useIsEligibleSenderForReferralProgram;
  const isEligibleSenderForReferralProgram = tmpResult27.useIsEligibleSenderForReferralProgram(!stateFromStores2);
  const items4 = [ReferralTrialStore];
  const tmpResult28 = get_initialized;
  [tmp14, tmp15] = tmpResult28.useStateFromStoresArray(items4, f120867);
  _slicedToArray(tmpResult28.useStateFromStoresArray(items4, f120867), 2);
  const tmpResult29 = usePremiumTrialOffer;
  const premiumTrialOffer = tmpResult29.usePremiumTrialOffer();
  const PremiumTrialOfferActionSheetKillSwitchExperiment = PremiumTrialOfferActionSheetKillSwitchExperiment2.PremiumTrialOfferActionSheetKillSwitchExperiment;
  const enabled = PremiumTrialOfferActionSheetKillSwitchExperiment.useConfig({ location: tmp5 }).enabled;
  const tmpResult30 = usePromotionMarketingSurface;
  const promotionMarketingSurface = tmpResult30.usePromotionMarketingSurface(MarketingSurfaceType.MarketingSurfaceType.MOBILE_BOTTOM_SHEET);
  if (promotionMarketingSurface != null) {
    surface = promotionMarketingSurface.surface;
  }
  let mobileBottomSheetCopy = null;
  if (null != promotionMarketingSurface) {
    const tmpResult31 = MobileBottomSheetCopy;
    mobileBottomSheetCopy = tmpResult31.getMobileBottomSheetCopy(promotionMarketingSurface);
  }
  const items5 = [PromotionsStore];
  const tmpResult32 = get_initialized;
  const stateFromStores3 = tmpResult32.useStateFromStores(items5, () => {
    const giftPromotion = PromotionsStore.getGiftPromotion();
    let id;
    if (giftPromotion != null) {
      id = giftPromotion.id;
    }
    return id;
  });
  const items6 = [PromotionsStore];
  const tmpResult33 = get_initialized;
  const stateFromStores4 = tmpResult33.useStateFromStores(items6, () => {
    const marketingComponentBySurface = PromotionsStore.getMarketingComponentBySurface(MarketingSurfaceType.MarketingSurfaceType.GIFT_ICON_COACHMARK);
    let surface = null;
    if (null != marketingComponentBySurface) {
      surface = marketingComponentBySurface.surface;
    }
    return surface;
  });
  const items7 = [PromotionsStore];
  const tmpResult34 = get_initialized;
  const stateFromStores5 = tmpResult34.useStateFromStores(items7, () => {
    const marketingComponentBySurface = PromotionsStore.getMarketingComponentBySurface(MarketingSurfaceType.MarketingSurfaceType.GIFT_REMINDER_COACHMARK);
    let surface = null;
    if (null != marketingComponentBySurface) {
      surface = marketingComponentBySurface.surface;
    }
    return surface;
  });
  const GiftPromotionReminderExperiment = GiftPromotionReminderExperiment2.GiftPromotionReminderExperiment;
  let enabled2 = GiftPromotionReminderExperiment.useConfig({ location: tmp5 }).enabled;
  let isDismissed = null != stateFromStores3;
  const tmpResult35 = GiftingBadgesUtils;
  const isEligibleToShowGiftingBadgeCoachmark = tmpResult35.useIsEligibleToShowGiftingBadgeCoachmark();
  if (isDismissed) {
    const tmpResult36 = DismissibleContentUnsafeUtils;
    isDismissed = tmpResult36.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET, stateFromStores3).isDismissed;
  }
  let isDismissed2 = null != stateFromStores3;
  if (isDismissed2) {
    const tmpResult37 = DismissibleContentUnsafeUtils;
    isDismissed2 = tmpResult37.UNSAFE_isSnowflakeBoundDismissibleContentDismissed(dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER, stateFromStores3).isDismissed;
  }
  let tmp24 = null;
  const tmp4Result = useGiftingPromotionAssetsReadyDefault;
  if (!isDismissed) {
    tmp24 = stateFromStores4;
  }
  let tmp25 = null;
  if (!isDismissed2) {
    tmp25 = stateFromStores5;
  }
  ({ isGiftCoachmarkAssetReady, isGiftReminderAssetReady } = tmp4Result(tmp24, tmp25));
  tmp4Result(tmp24, tmp25);
  const tmpResult38 = useNitroFileUploadMarketingEligible;
  const nitroFileUploadAnnouncementEligible = tmpResult38.useNitroFileUploadAnnouncementEligible(tmp5);
  const tmpResult39 = useNitroFileUploadMarketingEligible;
  const nitroFileUploadUpsellEligible = tmpResult39.useNitroFileUploadUpsellEligible(tmp5);
  const tmpResult40 = useEclairMarketingEligible;
  const eclairAnnouncementEligible = tmpResult40.useEclairAnnouncementEligible(tmp5);
  const tmpResult41 = useEclairMarketingEligible;
  const eclairUpsellEligible = tmpResult41.useEclairUpsellEligible(tmp5);
  const tmpResult42 = RobloxConnectionCoachmark;
  const shouldShowRobloxConnectionCoachmark = tmpResult42.useShouldShowRobloxConnectionCoachmark();
  const tmp32 = useLaunchAccountLinkingCampaignDefault(stateFromStores);
  const tmpResult43 = CustomTypingIndicatorNewPresetsExperiment;
  const enabled3 = tmpResult43.useCustomTypingIndicatorNewPresetsConfig(tmp5).enabled;
  const tmpResult44 = useHexagonCampaignExpirySheetEligibility;
  const hexagonCampaignExpirySheetEligibility = tmpResult44.useHexagonCampaignExpirySheetEligibility(tmp5);
  ({ isExpiringSoonEligible, isExpiredEligible } = hexagonCampaignExpirySheetEligibility);
  const bloonsTDBattlesUpsellExperiment = bloonsTDBattlesUpsellExperiment2.bloonsTDBattlesUpsellExperiment;
  const enabled4 = bloonsTDBattlesUpsellExperiment.getConfig({ location: tmp5 }, { autoTrackExposure: false }).enabled;
  const obj5 = { disableFetch: !enabled4 };
  const tmpResult45 = useAuthorizedAppsToken;
  const authorizedAppsToken = tmpResult45.useAuthorizedAppsToken(closure_10.BLOONS_TD_BATTLES_2_APPLICATION_ID, obj5);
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
    let tmp40 = null != premiumDiscountOffer;
    const DISCOUNT_OFFER_ACTION_SHEET = dismissible_content.DismissibleContent.DISCOUNT_OFFER_ACTION_SHEET;
    if (tmp40) {
      tmp40 = null == premiumDiscountOffer.expiresAt;
    }
    const obj8 = { isEligible: tmp40, newSnowflakeId: id, actionSheetProperties: obj10 };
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
    let hasItem = null != premiumTrialOffer;
    const MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET = dismissible_content.DismissibleContent.MOBILE_PREMIUM_TRIAL_OFFER_ACTION_SHEET;
    if (hasItem) {
      hasItem = null == premiumTrialOffer.expiresAt;
    }
    if (hasItem) {
      hasItem = !enabled;
    }
    if (hasItem) {
      hasItem = set.has(premiumTrialOffer.trialId);
    }
    const obj11 = { isEligible: hasItem, newSnowflakeId: id1, actionSheetProperties: obj13 };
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
    let tmp45 = null != mobileBottomSheetCopy;
    const PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL = dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL;
    if (tmp45) {
      let dismissibleContent;
      if (surface != null) {
        dismissibleContent = surface.dismissibleContent;
      }
      tmp45 = dismissibleContent === dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_ANNOUNCEMENT_UPSELL;
    }
    const obj14 = { isEligible: tmp45, newSnowflakeId: promotionId, actionSheetProperties: obj15 };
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
    let tmp51 = null != mobileBottomSheetCopy;
    const PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL = dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL;
    if (tmp51) {
      let dismissibleContent1;
      if (surface != null) {
        dismissibleContent1 = surface.dismissibleContent;
      }
      tmp51 = dismissibleContent1 === dismissible_content.DismissibleContent.PREMIUM_MARKETING_MOMENT_REMINDER_UPSELL;
    }
    const obj16 = { isEligible: tmp51, newSnowflakeId: promotionId2, actionSheetProperties: obj17 };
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
    let tmp57 = tmp37;
    const GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET = dismissible_content.DismissibleContent.GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET;
    if (null != stateFromStores4) {
      tmp57 = isGiftCoachmarkAssetReady;
    }
    const obj18 = { isEligible: tmp57, newSnowflakeId: stateFromStores3, actionSheetProperties: obj19 };
    obj19 = { coachmarkComponent: stateFromStores4 };
    obj6[GIFTING_PROMOTION_MOBILE_FIRST_TIME_HALFSHEET] = obj18;
    let tmp58 = !tmp37;
    const GIFTING_PROMOTION_REMINDER = dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER;
    if (null != stateFromStores4) {
      tmp58 = null == stateFromStores5;
    }
    let tmp59 = !tmp58;
    if (tmp59) {
      let tmp60 = null != stateFromStores3;
      if (tmp60) {
        let tmp61 = isDismissed;
        if (tmp61) {
          if (enabled2) {
            enabled2 = null != stateFromStores5;
          }
          if (enabled2) {
            enabled2 = isGiftReminderAssetReady;
          }
          tmp61 = enabled2;
        }
        tmp60 = tmp61;
      }
      tmp59 = tmp60;
    }
    const obj20 = { isEligible: tmp59, newSnowflakeId: stateFromStores3, actionSheetProperties: obj21 };
    obj21 = { coachmarkComponent: stateFromStores5 };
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
    const MOBILE_REFERRAL_PROGRAM_BOTTOM_SHEET_ENTRYPOINT = dismissible_content.DismissibleContent.MOBILE_REFERRAL_PROGRAM_BOTTOM_SHEET_ENTRYPOINT;
    if (stateFromStores2) {
      stateFromStores2 = isEligibleSenderForReferralProgram;
    }
    if (stateFromStores2) {
      stateFromStores2 = null != tmp14;
    }
    if (stateFromStores2) {
      stateFromStores2 = tmp14 > 0;
    }
    if (stateFromStores2) {
      stateFromStores2 = null != tmp15;
    }
    const obj34 = { isEligible: stateFromStores2, newSnowflakeId: tmp15, actionSheetProperties: {} };
    obj6[MOBILE_REFERRAL_PROGRAM_BOTTOM_SHEET_ENTRYPOINT] = obj34;
    let tmp62 = enabled4;
    const BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL = dismissible_content.DismissibleContent.BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL;
    if (tmp62) {
      let tmp63 = null != tmp36;
      if (tmp63) {
        let tmp64 = !fetched;
        if (fetched) {
          tmp64 = null != token;
        }
        tmp63 = !tmp64;
      }
      tmp62 = tmp63;
    }
    const obj35 = { isEligible: tmp62, actionSheetProperties: {} };
    obj6[BLOONS_TD_BATTLES_ACCOUNT_LINK_UPSELL] = obj35;
    const obj36 = { isEligible: isExpiredEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRED_PROMO_SHEET] = obj36;
    const obj37 = { isEligible: isExpiringSoonEligible, actionSheetProperties: {} };
    obj6[dismissible_content.DismissibleContent.HEXAGON_CAMPAIGN_PERKS_EXPIRING_PROMO_SHEET] = obj37;
    let str;
    const obj38 = { isEligible: null != tmp32, cooldownConfig, actionSheetProperties: obj39 };
    const LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET = dismissible_content.DismissibleContent.LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET;
    if (tmp32 != null) {
      str = tmp32.campaignId;
    }
    if (str == null) {
      str = "";
    }
    obj39 = { campaignId: str, applicationId: str2, orbCount: num2, endAtUnixS: num3 };
    str2 = undefined;
    if (tmp32 != null) {
      str2 = tmp32.applicationId;
    }
    if (str2 == null) {
      str2 = "";
    }
    num2 = undefined;
    if (tmp32 != null) {
      num2 = tmp32.orbCount;
    }
    if (num2 == null) {
      num2 = 0;
    }
    num3 = undefined;
    if (tmp32 != null) {
      num3 = tmp32.endAtUnixS;
    }
    if (num3 == null) {
      num3 = 0;
    }
    obj6[LAUNCH_ACCOUNT_LINKING_CAMPAIGN_ACTION_SHEET] = obj38;
    tmp38 = obj6;
  } else {
    tmp38 = obj6;
  }
  return tmp38;
}
