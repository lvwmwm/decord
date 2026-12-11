// Module ID: 16595
// Function ID: 16596
// Name: UserProfileEditableTileProfileEffectButton
// Dependencies: [19, 17, 8823, 21, 575, 5242, 5302, 8789, 5753, 8717, 11846, 5671, 16596, 2125, 16585, 1113, 16586, 9562, 5958, 8825, 8826, 2]
// Exports: default

// Module 16595 (UserProfileEditableTileProfileEffectButton)
import nativeDefault from "native" /* 575 */;
import asyncRequire from "asyncRequire" /* 2125 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5671 */;
import CollectiblesPreviewConstants from "CollectiblesPreviewConstants" /* 8823 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size_mod from "module_2" /* 2 */;

let StyleSheet;
let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let size;
({ View: closure_4, StyleSheet } = react_native);
const SAMPLE_PROFILE_ASPECT_RATIO = CollectiblesPreviewConstants.SAMPLE_PROFILE_ASPECT_RATIO;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const xs = nativeDefault.radii.xs;
const PX_12 = nativeDefault.space.PX_12;
const sum = 88 + xs;
let createStyles = createStyles_mod;
let obj = { profilePreviewContainer: { position: "absolute", top: PX_12, width: 60, height: sum, borderRadius: xs, overflow: "hidden" }, emptyRing: size, sampleProfileImage: { position: "absolute", top: 0, width: "100%", aspectRatio: SAMPLE_PROFILE_ASPECT_RATIO }, profileBorder: obj2 };
size = { position: "absolute", top: PX_12 - 2, width: 64, height: sum + 4, borderWidth: 2, borderStyle: "dotted", borderColor: nativeDefault.colors.BORDER_STRONG, borderRadius: xs + 2 };
createStyles = createStyles.createStyles;
obj2 = { borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, borderRadius: xs };
const merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_7 = createStyles(obj);
size = size_mod;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileProfileEffectButton.tsx");

export default function UserProfileEditableTileProfileEffectButton(user) {
  let getProfileEffectAccessibleValue;
  let intl;
  let items1;
  let items2;
  let items3;
  let obj5;
  let obj9;
  let primaryColor;
  let secondaryColor;
  let theme;
  let tmp2Result12;
  user = user.user;
  const guildId = user.guildId;
  let pendingProfileEffect;
  const disabled = user.disabled;
  const tmp = closure_7();
  let obj = user(pendingProfileEffect[6]);
  const themeContext = obj.useThemeContext();
  ({ primaryColor, theme, secondaryColor } = themeContext);
  let obj2 = user(pendingProfileEffect[7]);
  const containerBackground = obj2.useUserProfileColors({ theme, primaryColor, secondaryColor }).containerBackground;
  const obj3 = user(pendingProfileEffect[8]);
  let token = obj3.useToken(guildId(pendingProfileEffect[4]).colors.BACKGROUND_SURFACE_HIGH);
  if (null != primaryColor) {
    token = containerBackground;
  }
  const tmp2Result = user(pendingProfileEffect[9]);
  const userProfileEffect = tmp2Result.useUserProfileEffect({ user });
  const tmp2Result7 = user(pendingProfileEffect[9]);
  const userProfileEffect1 = tmp2Result7.useUserProfileEffect({ user, guildId });
  const tmp2Result8 = user(pendingProfileEffect[9]);
  pendingProfileEffect = tmp2Result8.useProfileEffectSettings(guildId).pendingProfileEffect;
  let tmp9 = userProfileEffect1;
  if (undefined !== pendingProfileEffect) {
    tmp9 = pendingProfileEffect;
  }
  pendingProfileEffect = tmp9;
  const tmp2Result9 = user(pendingProfileEffect[9]);
  const profilePreviewValue = tmp2Result9.getProfilePreviewValue({ userValue: userProfileEffect, guildValue: userProfileEffect1, pendingValue: pendingProfileEffect, guildId });
  let skuId;
  const useFetchCollectiblesProduct = user(pendingProfileEffect[10]).useFetchCollectiblesProduct;
  user(pendingProfileEffect[10]);
  if (profilePreviewValue != null) {
    skuId = profilePreviewValue.skuId;
  }
  const items = [user, tmp9, guildId];
  const product = useFetchCollectiblesProduct(skuId).product;
  const callback = react.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    const obj2 = { user, currentProfileEffect: pendingProfileEffect, guildId };
    obj.openLazy(asyncRequire(16596, dependencyMap.paths), "Profile Effect", obj2);
  }, items);
  const obj4 = { onPress: callback, disabled, accessibilityLabel: intl.string(user(pendingProfileEffect[15]).t.wR5wOo), accessibilityValue: getProfileEffectAccessibleValue(obj5), children: items1 };
  const tmp5Result = guildId(pendingProfileEffect[14]);
  intl = tmp2(tmp3[15]).intl;
  obj5 = { profileEffectPreview: profilePreviewValue, productName: tmp2Result12.getProductName(product), hasPendingSelection: null != pendingProfileEffect };
  getProfileEffectAccessibleValue = user(pendingProfileEffect[16]).getProfileEffectAccessibleValue;
  user(pendingProfileEffect[16]);
  let tmp17 = null == profilePreviewValue;
  tmp2Result12 = user(pendingProfileEffect[17]);
  if (tmp17) {
    const obj6 = { style: tmp.emptyRing };
    tmp17 = closure_5(closure_4, obj6);
  }
  items1 = [tmp17, ];
  const obj7 = { style: items2, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items3 };
  items2 = [tmp.profilePreviewContainer, { backgroundColor: token }];
  const obj8 = { source: obj9, style: tmp.sampleProfileImage, resizeMode: "cover" };
  obj9 = { uri: guildId(pendingProfileEffect[19]) };
  const tmp5Result2 = guildId(pendingProfileEffect[18]);
  items3 = [closure_5(tmp5Result2, obj8), , ];
  const obj10 = { style: tmp.profileBorder };
  items3[1] = closure_5(closure_4, obj10);
  let skuId1;
  const tmp20 = closure_4;
  const tmp21 = closure_5;
  if (profilePreviewValue != null) {
    skuId1 = profilePreviewValue.skuId;
  }
  let tmp21Result = null != skuId1;
  if (tmp21Result) {
    const obj11 = { skuId: profilePreviewValue.skuId, useThumbnail: true };
    tmp21Result = tmp21(tmp5(tmp3[20]), obj11);
  }
  items3[2] = tmp21Result;
  items1[1] = closure_6(tmp20, obj7);
  return closure_6(tmp5Result, obj4);
};
