// Module ID: 15664
// Function ID: 15665
// Name: useAddProfileWidget
// Dependencies: [19, 502, 8742, 1071, 10283, 14773, 5925, 1113, 14775, 8857, 5645, 5394, 2]
// Exports: default

// Module 15664 (useAddProfileWidget)
import Constants2 from "Constants" /* 1071 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5645 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8857 */;
import useOpenProfileSettingsDefault from "useOpenProfileSettings" /* 10283 */;
import WidgetUtils from "WidgetUtils" /* 14773 */;
import UserWidgetLimits from "UserWidgetLimits" /* 14775 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Constants from "Constants" /* 8742 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
({ TrackUserProfileEditActions: hasOwnProperty, UserProfileSections: metroRequire } = Constants);
const UserSettingsSections = Constants2.UserSettingsSections;
let result = size.fileFinishedImporting("modules/user_profile/hooks/native/useAddProfileWidget.tsx");

export default function useAddProfileWidget() {
  let obj = { initialTab: constants2.WIDGETS };
  const tmp = useOpenProfileSettingsDefault(obj);
  let closure_0 = tmp;
  const items = [tmp];
  return react.useCallback((getProfileEditAnalyticsOptions) => {
    let PnKwcR;
    let formatToPlainString;
    let obj4;
    const obj = WidgetUtils;
    if (obj.addWidgetToPending(getProfileEditAnalyticsOptions)) {
      const obj2 = { userId: AuthenticationStore.getId(), action: hasOwnProperty.WIDGET_ADDED };
      const trackUserProfileEditAction = UserProfileAnalyticsUtils.trackUserProfileEditAction;
      UserProfileAnalyticsUtils;
      const merged = Object.assign(getProfileEditAnalyticsOptions.getProfileEditAnalyticsOptions());
      const result = trackUserProfileEditAction(obj2);
      const obj6 = ActionSheetActionCreatorsDefault;
      obj6.hideAllActionSheets();
      const tmpResult3 = NavigationRouteUtils;
      if (tmpResult3.getCurrentNavigationRouteName() !== UserSettingsSections.PROFILE_CUSTOMIZATION) {
        closure_0();
      }
    } else {
      const tmpResult4 = WidgetUtils;
      if (tmpResult4.isWidgetLimitReached()) {
        const obj3 = { text: formatToPlainString(PnKwcR, obj4), variant: "critical" };
        const open = ToastActionCreatorsDefault.open;
        ToastActionCreatorsDefault;
        const intl = tmp(1113).intl;
        formatToPlainString = intl.formatToPlainString;
        obj4 = { maxWidgets: UserWidgetLimits.USER_WIDGETS_MAX_LENGTH };
        PnKwcR = tmp(1113).t.PnKwcR;
        open("WIDGET_LIMIT_REACHED", obj3);
      }
    }
  }, items);
};
