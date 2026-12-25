// Module ID: 17986
// Function ID: 17987
// Name: DisplayNameStylesEditPreview
// Dependencies: [19, 17, 5399, 8901, 21, 5398, 575, 8909, 2118, 504, 9081, 9073, 1114, 3491, 10667, 17987, 15241, 10135, 10668, 5223, 1189, 9084, 10669, 10670, 5925, 2]
// Exports: default

// Module 17986 (DisplayNameStylesEditPreview)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import DateUtils from "DateUtils" /* 5223 */;
import Text_Text from "Text/Text" /* 5925 */;
import RecentAvatarUtils from "RecentAvatarUtils" /* 9081 */;
import profile_customization_ProfileCustomizationUtils from "profile_customization/ProfileCustomizationUtils" /* 9084 */;
import useAvatarDecoration from "useAvatarDecoration" /* 10135 */;
import usePendingAvatarSettingsDefault from "usePendingAvatarSettings" /* 10668 */;
import UsernameWithEffectsDefault from "UsernameWithEffects" /* 10669 */;
import types from "types" /* 10670 */;
import useMaxDisplayNameLineHeight from "useMaxDisplayNameLineHeight" /* 15241 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8901 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let items;
let items1;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
function ChatPreview(chatMessage) {
  let avatarSrcOverride;
  let displayName;
  let displayNameStyles;
  let guildId;
  let isTryItOut;
  let items1;
  let items2;
  let items3;
  let items4;
  let obj6;
  let tmp2Result;
  let useReducedMotion;
  let user;
  ({ user, guildId, avatarSrcOverride, isTryItOut } = chatMessage);
  ({ displayName, displayNameStyles } = chatMessage);
  if (isTryItOut === undefined) {
    isTryItOut = false;
  }
  chatMessage = chatMessage.chatMessage;
  const tmp = closure_10();
  const obj = useMaxDisplayNameLineHeight;
  const tmp5 = closure_11(obj.useMaxDisplayNameLineHeight(c9));
  const obj2 = useAvatarDecoration;
  const avatarDecoration = obj2.useAvatarDecoration(user, guildId);
  const pendingAvatarDecoration = usePendingAvatarSettingsDefault({ guildId, isTryItOut }).pendingAvatarDecoration;
  const items = [AccessibilityStore];
  const obj3 = get_initialized;
  const stateFromStores = obj3.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let tmp10 = avatarDecoration;
  const memo = react.useMemo(() => {
    const calendarFormat = DateUtils.calendarFormat;
    DateUtils;
    const date = new Date();
    return calendarFormat(date, true);
  }, []);
  const tmp4 = c9;
  if (undefined !== pendingAvatarDecoration) {
    tmp10 = pendingAvatarDecoration;
  }
  const obj4 = { style: tmp.chatContainer, pointerEvents: "none", children: items1 };
  const Avatar = tmp2(1189).Avatar;
  if (undefined !== avatarSrcOverride) {
    const obj5 = { source: tmp2Result.getAvatarSource(user, guildId, avatarSrcOverride, stateFromStores), size: native.AvatarSizes.NORMAL, avatarDecoration: tmp10 };
    obj6 = obj5;
    tmp2Result = profile_customization_ProfileCustomizationUtils;
  } else {
    obj6 = { user, size: native.AvatarSizes.NORMAL, guildId, avatarDecoration: tmp10, animate: !stateFromStores };
  }
  items1 = [metroImportDefault(Avatar, obj6), ];
  const obj8 = { style: items2, children: items3 };
  items2 = [tmp.chatHeader, tmp5.chatHeaderStable];
  const obj7 = { style: tmp.chatContent, children: items4 };
  const obj9 = { userId: user.id, guildId, userName: displayName, variant: tmp4, effectDisplayType: types.EffectDisplayType.PLAIN, lineClamp: 1, pendingDisplayNameStyles: displayNameStyles, style: tmp.chatUsername };
  const tmp7Result = UsernameWithEffectsDefault;
  items3 = [metroImportDefault(tmp7Result, obj9), ];
  const obj10 = { variant: "body-xs/medium", color: "text-muted", style: tmp.chatTimestamp, children: memo };
  items3[1] = metroImportDefault(Text_Text.Text, obj10);
  items4 = [metroImportAll(View, obj8), ];
  const obj11 = { variant: "body-md/normal", color: "text-default", style: tmp.chatMessageText, children: chatMessage };
  const Text = tmp2(5925).Text;
  if (chatMessage == null) {
    const intl = tmp2(1114).intl;
    chatMessage = intl.string(tmp7(3491).h5Cuej);
  }
  items4[1] = metroImportDefault(Text, obj11);
  items1[1] = metroImportAll(View, obj7);
  return metroImportAll(View, obj4);
}
const View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let c9 = "body-md/semibold";
let createStyles = createStyles_mod;
let obj = { previewSection: obj2, previewSectionTilted: { marginBottom: 0 }, profilePreviewTilted: obj3, chatPreviewWrapper: obj4, chatPreviewWrapperTilted: obj5, nameplatePreviewWrapper: { marginTop: -6, width: 260 }, chatContainer: obj6, chatContent: { flex: 1 }, chatHeader: { flexDirection: "row", alignItems: "baseline", gap: 6 }, chatUsername: { flexShrink: 1, minWidth: 0 }, chatTimestamp: { marginTop: -8, flexShrink: 0 }, chatMessageText: {} };
obj2 = { marginBottom: nativeDefault.space.PX_24, alignItems: "center", alignSelf: "center", width: "100%", maxWidth: 360 };
createStyles = createStyles.createStyles;
obj3 = { transform: items };
items = [{ rotate: "-2.63deg" }];
obj4 = { marginTop: -18, alignSelf: "flex-end", width: 260, borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj5 = { alignSelf: "flex-start", marginLeft: 88, transform: items1 };
items1 = [{ rotate: "3.36deg" }];
obj6 = { flexDirection: "row", borderRadius: nativeDefault.radii.sm, padding: nativeDefault.space.PX_16, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, gap: nativeDefault.space.PX_12 };
let closure_10 = createStyles(obj);
createStyles = createStyles_mod;
let closure_11 = createStyles.createStyles((minHeight) => {
  const obj = { chatHeaderStable: obj2 };
  return obj;
});
createStyles = createStyles_mod;
let closure_12 = createStyles.createStyles((scale) => {
  let items;
  let rect;
  const obj = { appIconTilted: rect };
  rect = { position: "absolute", top: 64, right: 0, borderRadius: nativeDefault.radii.xl, borderCurve: "continuous", borderWidth: 0, transform: items };
  items = [{ rotate: "15deg" }, ];
  const obj2 = { scale };
  items[1] = obj2;
  return obj;
});
const result = size.fileFinishedImporting("modules/display_name_styles/native/DisplayNameStylesEditPreview.tsx");

export default function DisplayNameStylesEditPreview(user) {
  let NameplatePreview;
  let appIconId;
  let appIconScale;
  let displayName;
  let guildId;
  let guildNameplate;
  let intl;
  let items3;
  let obj8;
  let pendingNameplate;
  let profilePreviewTilted;
  let tmp17;
  let userNameplate;
  user = user.user;
  ({ displayName, guildId } = user);
  const selectedFontId = user.selectedFontId;
  const selectedEffectId = user.selectedEffectId;
  const selectedColors = user.selectedColors;
  let flag = user.isTryItOut;
  if (flag === undefined) {
    flag = false;
  }
  ({ appIconId, appIconScale } = user);
  if (appIconScale === undefined) {
    appIconScale = 1;
  }
  let flag2 = user.hideNameplate;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = user.hideBadges;
  if (flag3 === undefined) {
    flag3 = false;
  }
  let flag4 = user.hidePronouns;
  if (flag4 === undefined) {
    flag4 = false;
  }
  let flag5 = user.hideGuildTag;
  if (flag5 === undefined) {
    flag5 = false;
  }
  let flag6 = user.tilted;
  if (flag6 === undefined) {
    flag6 = false;
  }
  const chatMessage = user.chatMessage;
  const tmp = closure_10();
  const tmp2 = closure_12(appIconScale);
  const obj = user(selectedFontId[7]);
  const guildMemberAndUserPendingNameplate = obj.useGuildMemberAndUserPendingNameplate(user, guildId);
  ({ pendingNameplate, userNameplate, guildNameplate } = guildMemberAndUserPendingNameplate);
  let obj2 = user(selectedFontId[8]);
  let nameplateData = obj2.getNameplateData(guildNameplate);
  let obj3 = user(selectedFontId[9]);
  const items = [UserProfileSettingsStore];
  const stateFromStores = obj3.useStateFromStores(items, () => {
    let pendingAvatar;
    if (flag) {
      pendingAvatar = obj.getTryItOutChanges().tryItOutAvatar;
    } else {
      pendingAvatar = obj.getPendingChanges(guildId).pendingAvatar;
    }
    const obj2 = RecentAvatarUtils;
    const obj3 = { userId: user.id, image: pendingAvatar };
    return obj2.getPendingAvatarSrc(obj3);
  });
  const items1 = [selectedFontId, selectedEffectId, selectedColors];
  const memo = selectedEffectId.useMemo(() => ({ fontId: selectedFontId, effectId: selectedEffectId, colors: selectedColors }), items1);
  const items2 = [tmp.previewSection, ];
  let previewSectionTilted = flag6;
  const tmp9 = closure_8;
  if (flag6) {
    previewSectionTilted = tmp.previewSectionTilted;
  }
  const obj4 = { style: items2, children: items3 };
  items2[1] = previewSectionTilted;
  const obj5 = { user, displayName, guildId, displayNameStylesOverride: memo, isPremiumTryItOut: flag, compact: true, hideFrame: true, hideBadges: flag3, hidePronouns: flag4, hideGuildTag: flag5, maxWidth: 320, stableDisplayNameHeight: true, style: profilePreviewTilted, accessibilityLabel: intl.string(guildId(selectedFontId[13]).zoh6MT) };
  profilePreviewTilted = undefined;
  const tmp13 = guildId(selectedFontId[11]);
  if (flag6) {
    profilePreviewTilted = tmp.profilePreviewTilted;
  }
  intl = tmp3(tmp4[12]).intl;
  items3 = [closure_7(tmp13, obj5), , , ];
  const items4 = [tmp.chatPreviewWrapper, ];
  if (flag6) {
    flag6 = tmp.chatPreviewWrapperTilted;
  }
  items4[1] = flag6;
  const obj6 = { style: items4, children: closure_7(ChatPreview, { user, displayName, displayNameStyles: memo, guildId, avatarSrcOverride: stateFromStores, isTryItOut: flag, chatMessage }) };
  items3[1] = closure_7(selectedColors, obj6);
  let tmp11Result = !flag2;
  if (tmp11Result) {
    const obj7 = { style: tmp.nameplatePreviewWrapper, children: closure_7(NameplatePreview, obj8) };
    obj8 = { user, nameplate: pendingNameplate, nameplateData: tmp17, guildId, pendingAvatarSrc: stateFromStores, pendingDisplayNameStyles: memo, pendingGlobalName: displayName };
    tmp17 = undefined;
    NameplatePreview = tmp3(tmp4[14]).NameplatePreview;
    if (null == pendingNameplate) {
      if (nameplateData == null) {
        nameplateData = userNameplate;
      }
      tmp17 = nameplateData;
    }
    tmp11Result = tmp11(tmp10, obj7);
  }
  items3[2] = tmp11Result;
  let tmp11Result2 = null != appIconId;
  if (tmp11Result2) {
    const obj9 = { id: appIconId, size: 102, style: tmp2.appIconTilted };
    tmp11Result2 = tmp11(tmp12(tmp4[15]), obj9);
  }
  items3[3] = tmp11Result2;
  return tmp9(selectedColors, obj4);
};
