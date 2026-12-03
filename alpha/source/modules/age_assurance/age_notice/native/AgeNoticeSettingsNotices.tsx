// Module ID: 16549
// Function ID: 16550
// Name: AgeNoticeSettingsNotices
// Dependencies: [19, 17, 1388, 5817, 7910, 21, 5154, 575, 16416, 11748, 8000, 1112, 3612, 5808, 16456, 7939, 16550, 5818, 5811, 5798, 16551, 8237, 2]
// Exports: ContentFiltersTeenNotice, ContentFiltersUnconfirmedNotice, MessageRequestsNotice, ProfilePrivacyNotice, shouldShowTeenNotice, shouldShowUnconfirmedNotice, useIsEnabled, useMessageRequestsNoticeVariant

// Module 16549 (AgeNoticeSettingsNotices)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef3612 from "module_3612" /* 3612 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 5798 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5811 */;
import AgeNoticeConstants from "AgeNoticeConstants" /* 5817 */;
import AgeVerificationActionCreatorsDefault from "AgeVerificationActionCreators" /* 7939 */;
import useUserIsTeen from "useUserIsTeen" /* 8237 */;
import useAgeGroupPresentation from "useAgeGroupPresentation" /* 11748 */;
import SafetySettingsUtils from "SafetySettingsUtils" /* 16416 */;
import handleOpenUnconfirmedAgeGroupSupportArticle from "handleOpenUnconfirmedAgeGroupSupportArticle" /* 16456 */;
import useProfilePrivacyLock from "useProfilePrivacyLock" /* 16550 */;
import useParentalControlSettings from "useParentalControlSettings" /* 16551 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1388 */;
import Constants from "Constants" /* 7910 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
let obj2;
let tmp;
const AgeVerificationAnalyticsUtils = tmp(5808);
const AgeNoticeExperiment = tmp(5818);
function TeenNotice(noticeType) {
  let intl;
  noticeType = noticeType.noticeType;
  const message = noticeType.message;
  const items = [noticeType];
  const tmp = closure_10();
  const effect = react.useEffect(() => {
    const obj = SafetySettingsUtils;
    const result = obj.trackSafetySettingsNoticeAnalytics(noticeType, metroImportDefault.VIEWED);
  }, items);
  const items1 = [noticeType];
  const callback = react.useCallback(() => {
    const obj = useAgeGroupPresentation;
    const result = obj.handleOpenAgeGatedContentArticle();
    const obj2 = SafetySettingsUtils;
    const result1 = obj2.trackSafetySettingsNoticeAnalytics(noticeType, metroImportDefault.LEARN_MORE);
  }, items1);
  let obj2 = { type: "info", message: intl.format(message, { handleOnAgeGatedContentHook: callback }), role: "status" };
  const InlineNotice = noticeType(8000).InlineNotice;
  intl = noticeType(1112).intl;
  return <View style={tmp.container}>{null}</View>;
}
class MessageRequestsTeenNotice {
  constructor() {
    return <TeenNotice message={_modDef3612["5KHq55"]} noticeType={metroImportAll.CONTENT_AND_SOCIAL_NOTICE} />;
  }
}
function UnconfirmedNotice(noticeType) {
  let intl;
  let intl2;
  let obj3;
  let AGE_CONFIRMATION_NOTICE = noticeType.noticeType;
  const message = noticeType.message;
  if (AGE_CONFIRMATION_NOTICE === undefined) {
    AGE_CONFIRMATION_NOTICE = constants2.AGE_CONFIRMATION_NOTICE;
  }
  let CONTENT_AND_SOCIAL_NOTICE = noticeType.entryPoint;
  if (CONTENT_AND_SOCIAL_NOTICE === undefined) {
    CONTENT_AND_SOCIAL_NOTICE = AGE_CONFIRMATION_NOTICE(5808).AgeVerificationModalEntryPoint.CONTENT_AND_SOCIAL_NOTICE;
  }
  const items = [AGE_CONFIRMATION_NOTICE];
  const tmp4 = closure_10();
  const effect = react.useEffect(() => {
    const obj = SafetySettingsUtils;
    const result = obj.trackSafetySettingsNoticeAnalytics(AGE_CONFIRMATION_NOTICE, metroImportDefault.VIEWED);
  }, items);
  const items1 = [AGE_CONFIRMATION_NOTICE];
  const items2 = [CONTENT_AND_SOCIAL_NOTICE, AGE_CONFIRMATION_NOTICE];
  const callback = react.useCallback(() => {
    const obj = handleOpenUnconfirmedAgeGroupSupportArticle;
    const result = obj.handleOpenUnconfirmedAgeGroupSupportArticle();
    const obj2 = SafetySettingsUtils;
    const result1 = obj2.trackSafetySettingsNoticeAnalytics(AGE_CONFIRMATION_NOTICE, metroImportDefault.LEARN_MORE);
  }, items1);
  const callback1 = react.useCallback(() => {
    const obj = AgeVerificationActionCreatorsDefault;
    const obj2 = { entryPoint: CONTENT_AND_SOCIAL_NOTICE };
    const result = obj.showAgeVerificationGetStartedModal(obj2);
    const obj3 = SafetySettingsUtils;
    const result1 = obj3.trackSafetySettingsNoticeAnalytics(AGE_CONFIRMATION_NOTICE, metroImportDefault.CONFIRM_AGE);
  }, items2);
  let obj2 = { type: "info", message: intl.format(message, { handleOnAgeGatedContentHook: callback }), role: "status", action: obj3 };
  const InlineNotice = AGE_CONFIRMATION_NOTICE(8000).InlineNotice;
  intl = AGE_CONFIRMATION_NOTICE(1112).intl;
  obj3 = { text: intl2.string(AGE_CONFIRMATION_NOTICE(1112).t.FDSSia), onPress: callback1 };
  intl2 = AGE_CONFIRMATION_NOTICE(1112).intl;
  return <View style={tmp4.container}>{null}</View>;
}
class MessageRequestsUnconfirmedNotice {
  constructor() {
    return <UnconfirmedNotice message={_modDef3612.tGsCdS} />;
  }
}
const View = react_native.View;
let closure_6 = AgeNoticeConstants.AGE_NOTICE_SETTINGS_LOCATION;
({ SafetySettingsNoticeAction: metroImportDefault, SafetySettingsNoticeType: metroImportAll } = Constants);
const jsx = Fragment.jsx;
let obj = { container: obj2 };
obj2 = { marginBottom: nativeDefault.space.PX_8 };
let closure_10 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeSettingsNotices.tsx");

export function ContentFiltersTeenNotice() {
  return <TeenNotice message={_modDef3612.HBnyJM} noticeType={metroImportAll.SENSITIVE_CONTENT_FILTER_TEEN_NOTICE} />;
}
export { MessageRequestsTeenNotice };
export function ContentFiltersUnconfirmedNotice() {
  return <UnconfirmedNotice message={_modDef3612.HGJo1F} />;
}
export { MessageRequestsUnconfirmedNotice };
export function ProfilePrivacyNotice() {
  const obj = useProfilePrivacyLock;
  const profilePrivacyNoticeVariant = obj.useProfilePrivacyNoticeVariant();
  if ("unconfirmed" === profilePrivacyNoticeVariant) {
    return <UnconfirmedNotice message={_modDef3612.HGJo1F} noticeType={metroImportAll.PROFILE_PRIVACY_NOTICE} entryPoint={AgeVerificationAnalyticsUtils.AgeVerificationModalEntryPoint.PROFILE_VISIBILITY_SETTINGS} />;
  } else if ("teen" === profilePrivacyNoticeVariant) {
    return <TeenNotice message={_modDef3612.HBnyJM} noticeType={metroImportAll.PROFILE_PRIVACY_NOTICE} />;
  } else if (undefined === profilePrivacyNoticeVariant) {
    return null;
  }
}
export function useIsEnabled() {
  const obj = AgeNoticeExperiment;
  return obj.useIsAgeNoticeEnabled(closure_6);
}
export function shouldShowUnconfirmedNotice() {
  const obj = RegionalFeatureConfigUtils;
  let hasAgeGatedFeaturesResult = obj.hasAgeGatedFeatures();
  if (hasAgeGatedFeaturesResult) {
    const tmpResult = AgeVerificationUtils;
    hasAgeGatedFeaturesResult = !tmpResult.isAgeVerified();
  }
  if (hasAgeGatedFeaturesResult) {
    const tmpResult2 = AgeNoticeExperiment;
    hasAgeGatedFeaturesResult = tmpResult2.isAgeNoticeEnabled(closure_6);
  }
  return hasAgeGatedFeaturesResult;
}
export function shouldShowTeenNotice() {
  const currentUser = UserStore.getCurrentUser();
  let nsfwAllowed;
  if (currentUser != null) {
    nsfwAllowed = currentUser.nsfwAllowed;
  }
  let isAgeNoticeEnabledResult = false === nsfwAllowed;
  if (isAgeNoticeEnabledResult) {
    const obj = AgeNoticeExperiment;
    isAgeNoticeEnabledResult = obj.isAgeNoticeEnabled(closure_6);
  }
  return isAgeNoticeEnabledResult;
}
export function useMessageRequestsNoticeVariant() {
  const obj = useParentalControlSettings;
  const isParentallyControlled = obj.useIsParentallyControlled();
  const obj2 = RegionalFeatureConfigUtils;
  const hasAgeGatedFeatures = obj2.useHasAgeGatedFeatures();
  const obj3 = AgeVerificationUtils;
  const isAgeVerified = obj3.useIsAgeVerified();
  useUserIsTeen;
  if (!isParentallyControlled) {
    let str;
    if (!hasAgeGatedFeatures) {
      if (tmp7) {
        str = "teen";
      }
    } else {
      str = "unconfirmed";
    }
    if (null != str) {
      const tmpResult = AgeNoticeExperiment;
      if (tmpResult.isAgeNoticeEnabled(closure_6)) {
        return str;
      }
    }
  }
}
export function MessageRequestsNotice() {
  const obj = useParentalControlSettings;
  const isParentallyControlled = obj.useIsParentallyControlled();
  const obj2 = RegionalFeatureConfigUtils;
  const hasAgeGatedFeatures = obj2.useHasAgeGatedFeatures();
  const obj3 = AgeVerificationUtils;
  const isAgeVerified = obj3.useIsAgeVerified();
  useUserIsTeen;
  let tmp8;
  if (!isParentallyControlled) {
    let str;
    if (!hasAgeGatedFeatures) {
      if (tmp7) {
        str = "teen";
      }
    } else {
      str = "unconfirmed";
    }
    if (null != str) {
      const tmpResult = AgeNoticeExperiment;
      if (tmpResult.isAgeNoticeEnabled(closure_6)) {
        tmp8 = str;
      }
    }
  }
  if ("unconfirmed" === tmp8) {
    return <MessageRequestsUnconfirmedNotice />;
  } else if ("teen" === tmp8) {
    return <MessageRequestsTeenNotice />;
  } else if (undefined === tmp8) {
    return null;
  }
}
