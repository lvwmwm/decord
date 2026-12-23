// Module ID: 17053
// Function ID: 17054
// Name: UserProfileEditableTileDisplayNameStyleButton
// Dependencies: [19, 17, 1071, 21, 5396, 575, 1509, 17054, 8905, 1259, 17046, 1114, 17047, 10664, 10665, 2]
// Exports: default

// Module 17053 (UserProfileEditableTileDisplayNameStyleButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
const View = react_native.View;
({ AnalyticEvents: hasOwnProperty, UserSettingsSections: metroRequire } = Constants);
const jsx = Fragment.jsx;
let obj = { preview: obj2 };
obj2 = { maxWidth: "100%", paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_8 };
let closure_8 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileDisplayNameStyleButton.tsx");

export default function _default(disabled) {
  let guildDisplayNameStyles;
  let guildId;
  let pendingDisplayNameStyles;
  let tmp2;
  let user;
  let userDisplayNameStyles;
  ({ user, guildId } = disabled);
  disabled = disabled.disabled;
  const tmp = closure_8();
  let obj = guildId(1509);
  const nativeStackNavigation = obj.useNativeStackNavigation();
  let obj2 = guildId(17054);
  const displayNameAfterSave = obj2.useDisplayNameAfterSave(user, guildId);
  const obj3 = guildId(8905);
  const guildMemberOrUserPendingDisplayNameStyles = obj3.useGuildMemberOrUserPendingDisplayNameStyles(user, guildId);
  ({ userDisplayNameStyles, guildDisplayNameStyles, pendingDisplayNameStyles } = guildMemberOrUserPendingDisplayNameStyles);
  const obj4 = guildId(8905);
  let profilePreviewValue = obj4.getProfilePreviewValue({ userValue: userDisplayNameStyles, guildValue: guildDisplayNameStyles, pendingValue: pendingDisplayNameStyles, guildId });
  const items = [nativeStackNavigation, guildId];
  const callback = react.useCallback(() => {
    const obj = AnalyticsUtilsDefault;
    obj.track(hasOwnProperty.DISPLAY_NAME_STYLES_FROM_SETTINGS);
    const obj2 = { guildId };
    nativeStackNavigation.navigate(metroRequire.DISPLAY_NAME_STYLES, obj2);
  }, items);
  nativeStackNavigation(17046);
  const intl = guildId(1114).intl;
  const obj6 = guildId(17047);
  ({ userId: user.id, userName: displayNameAfterSave, pendingDisplayNameStyles: profilePreviewValue, ignoreDisabledStylesSetting: true, effectDisplayType: tmp2(10665).EffectDisplayType.STATIC, variant: "heading-xl/semibold", defaultColor: "text-muted", lineClamp: 1 });
  nativeStackNavigation(10664);
  tmp2 = guildId;
  if (profilePreviewValue == null) {
    profilePreviewValue = null;
  }
  return <tmp10 variant="growingBar" onPress={callback} disabled={disabled} accessibilityLabel={intl.string(guildId(1114).t.vKBV4A)} accessibilityValue={obj6.getDisplayNameStyleAccessibleValue(profilePreviewValue)}>{null}</tmp10>;
};
