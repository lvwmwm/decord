// Module ID: 16985
// Function ID: 16986
// Name: UserProfilePremiumUpsellCard
// Dependencies: [19, 1071, 21, 7789, 16898, 5855, 1508, 7456, 1114, 6147, 7762, 10359, 10236, 16984, 2]
// Exports: UserProfilePremiumUpsellCard

// Module 16985 (UserProfilePremiumUpsellCard)
import Fragment from "Fragment" /* 21 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7456 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7762 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7789 */;
import PremiumFeaturesCards from "PremiumFeaturesCards" /* 10236 */;
import openPremiumModalDefault from "openPremiumModal" /* 10359 */;
import UserProfileUpsellCardDefault from "UserProfileUpsellCard" /* 16898 */;
import UserProfileAnimatedFloatingUpsellDefault from "UserProfileAnimatedFloatingUpsell" /* 16984 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let navigation;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
function UpsellCardLayout(arg0) {
  let ctaText;
  let description;
  let onPress;
  ({ ctaText, description, onPress } = arg0);
  UserProfileUpsellCardDefault;
  return <tmp ctaText={ctaText} showLinearGradient onPress={onPress}>{null}</tmp>;
}
function PreviewNitroCard() {
  let obj = navigation(1508);
  navigation = obj.useNavigation();
  items = [navigation];
  const callback = react.useCallback(() => {
    const obj = UserSettingsModalActionCreatorsDefault;
    obj.setSection(metroImportDefault.PROFILE_CUSTOMIZATION_TRY_IT_OUT);
    navigation.push(metroImportDefault.PROFILE_CUSTOMIZATION_TRY_IT_OUT);
  }, items);
  const intl = navigation(1114).intl;
  const intl2 = navigation(1114).intl;
  return <UpsellCardLayout ctaText={intl.string(navigation(1114).t.PxUx8e)} description={intl2.string(navigation(1114).t.Tii53U)} onPress={callback} />;
}
function GetNitroCard() {
  let analyticsLocations;
  let intl2;
  let tmp = analyticsLocations;
  let obj = analyticsLocations(6147);
  const nitroTrialCtaOverride = obj.useNitroTrialCtaOverride();
  analyticsLocations = useAnalyticsLocationsDefault(items).analyticsLocations;
  items = [analyticsLocations];
  let stringResult = nitroTrialCtaOverride;
  const callback = react.useCallback(() => {
    let obj2;
    const obj = { analyticsLocation: obj2, analyticsLocations, premiumFeatureCardOrder: PremiumFeaturesCards.PremiumFeatureCardOrder.TIER_2_LEADING };
    obj2 = { page: hasOwnProperty.USER_SETTINGS, section: metroRequire.SETTINGS_CUSTOMIZE_PROFILE_TRY_IT_OUT, object: constants.BUTTON_CTA };
    const tmp = openPremiumModalDefault;
    tmp(obj);
  }, items);
  const tmp5 = jsx;
  const tmp6 = UpsellCardLayout;
  if (nitroTrialCtaOverride == null) {
    const intl = tmp(1114).intl;
    stringResult = intl.string(tmp(1114).t.pj0XBN);
  }
  let obj2 = { ctaText: stringResult, description: intl2.string(tmp(1114).t.ZFR9LF), onPress: callback };
  intl2 = tmp(1114).intl;
  return tmp5(tmp6, obj2);
}
({ AnalyticsObjects: closure_4, AnalyticsPages: hasOwnProperty, AnalyticsSections: metroRequire, UserSettingsSections: metroImportDefault } = Constants);
const jsx = Fragment.jsx;
let items = [AnalyticsLocationDefault.USER_SETTINGS_TRY_OUT_PREMIUM];
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfilePremiumUpsellCard.tsx");

export function UserProfilePremiumUpsellCard(arg0) {
  let isTryItOut;
  let isVisible;
  ({ isTryItOut, isVisible } = arg0);
  UserProfileAnimatedFloatingUpsellDefault;
  return <tmp2 isVisible={isVisible}>{null}</tmp2>;
}
