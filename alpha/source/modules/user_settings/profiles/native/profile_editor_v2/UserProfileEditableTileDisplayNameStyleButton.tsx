// Module ID: 16930
// Function ID: 16931
// Name: UserProfileEditableTileDisplayNameStyleButton
// Dependencies: [19, 17, 1071, 21, 5299, 575, 1508, 16931, 8795, 1259, 16923, 1114, 16924, 10550, 10551, 2]
// Exports: default

// Module 16930 (UserProfileEditableTileDisplayNameStyleButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5299 */;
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
  let obj = guildId(1508);
  const nativeStackNavigation = obj.useNativeStackNavigation();
  let obj2 = guildId(16931);
  const displayNameAfterSave = obj2.useDisplayNameAfterSave(user, guildId);
  const obj3 = guildId(8795);
  const guildMemberOrUserPendingDisplayNameStyles = obj3.useGuildMemberOrUserPendingDisplayNameStyles(user, guildId);
  ({ userDisplayNameStyles, guildDisplayNameStyles, pendingDisplayNameStyles } = guildMemberOrUserPendingDisplayNameStyles);
  const obj4 = guildId(8795);
  let profilePreviewValue = obj4.getProfilePreviewValue({ userValue: userDisplayNameStyles, guildValue: guildDisplayNameStyles, pendingValue: pendingDisplayNameStyles, guildId });
  const items = [nativeStackNavigation, guildId];
  const callback = react.useCallback(() => {
    const obj = AnalyticsUtilsDefault;
    obj.track(hasOwnProperty.DISPLAY_NAME_STYLES_FROM_SETTINGS);
    const obj2 = { guildId };
    nativeStackNavigation.navigate(metroRequire.DISPLAY_NAME_STYLES, obj2);
  }, items);
  nativeStackNavigation(16923);
  const intl = guildId(1114).intl;
  const obj6 = guildId(16924);
  ({ userId: user.id, userName: displayNameAfterSave, pendingDisplayNameStyles: profilePreviewValue, ignoreDisabledStylesSetting: true, effectDisplayType: tmp2(10551).EffectDisplayType.STATIC, variant: "heading-xl/semibold", defaultColor: "text-muted", lineClamp: 1 });
  nativeStackNavigation(10550);
  tmp2 = guildId;
  if (profilePreviewValue == null) {
    profilePreviewValue = null;
  }
  return <tmp10 variant="growingBar" onPress={callback} disabled={disabled} accessibilityLabel={intl.string(guildId(1114).t.vKBV4A)} accessibilityValue={obj6.getDisplayNameStyleAccessibleValue(profilePreviewValue)}>{null}</tmp10>;
};
