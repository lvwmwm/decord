// Module ID: 16541
// Function ID: 16542
// Name: UserProfilePremiumUpsellCard
// Dependencies: [19, 1071, 21, 7636, 16514, 5707, 1505, 7303, 1113, 5998, 7609, 10174, 10055, 16540, 2]
// Exports: UserProfilePremiumUpsellCard

// Module 16541 (UserProfilePremiumUpsellCard)
import Fragment from "Fragment" /* 21 */;
import UserSettingsModalActionCreatorsDefault from "UserSettingsModalActionCreators" /* 7303 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7609 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7636 */;
import PremiumFeaturesCards from "PremiumFeaturesCards" /* 10055 */;
import openPremiumModalDefault from "openPremiumModal" /* 10174 */;
import UserProfileUpsellCardDefault from "UserProfileUpsellCard" /* 16514 */;
import UserProfileAnimatedFloatingUpsellDefault from "UserProfileAnimatedFloatingUpsell" /* 16540 */;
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
  let obj = navigation(1505);
  navigation = obj.useNavigation();
  items = [navigation];
  const callback = react.useCallback(() => {
    const obj = UserSettingsModalActionCreatorsDefault;
    obj.setSection(metroImportDefault.PROFILE_CUSTOMIZATION_TRY_IT_OUT);
    navigation.push(metroImportDefault.PROFILE_CUSTOMIZATION_TRY_IT_OUT);
  }, items);
  const intl = navigation(1113).intl;
  const intl2 = navigation(1113).intl;
  return <UpsellCardLayout ctaText={intl.string(navigation(1113).t.PxUx8e)} description={intl2.string(navigation(1113).t.Tii53U)} onPress={callback} />;
}
function GetNitroCard() {
  let analyticsLocations;
  let intl2;
  let tmp = analyticsLocations;
  let obj = analyticsLocations(5998);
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
    const intl = tmp(1113).intl;
    stringResult = intl.string(tmp(1113).t.pj0XBN);
  }
  let obj2 = { ctaText: stringResult, description: intl2.string(tmp(1113).t.ZFR9LF), onPress: callback };
  intl2 = tmp(1113).intl;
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
