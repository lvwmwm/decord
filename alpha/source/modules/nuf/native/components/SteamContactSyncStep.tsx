// Module ID: 15730
// Function ID: 15731
// Name: SteamContactSyncStep
// Dependencies: [32, 19, 17, 5340, 1071, 6037, 21, 575, 5398, 5431, 5420, 7676, 7677, 15731, 15732, 5916, 15733, 1114, 2240, 504, 6121, 7675, 5925, 1419, 10764, 7021, 7022, 10989, 5939, 15703, 1637, 15734, 5908, 14139, 7587, 6985, 6143, 9614, 12839, 7145, 1510, 5918, 1383, 5407, 7113, 2]
// Exports: default

// Module 15730 (SteamContactSyncStep)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl19 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1419 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import themes from "themes" /* 5420 */;
import native from "native" /* 5431 */;
import useToken from "useToken" /* 5916 */;
import Constants2 from "Constants" /* 6037 */;
import FastImageDefault from "FastImage" /* 6121 */;
import AssetRegistry from "AssetRegistry" /* 7675 */;
import SteamFriendMatchingExperimentDefault from "SteamFriendMatchingExperiment" /* 15703 */;
import LocalSvgDefault from "LocalSvg" /* 15731 */;
import AssetRegistry2 from "AssetRegistry" /* 15732 */;
import SteamContactSyncUtils from "SteamContactSyncUtils" /* 15733 */;
import useSteamContactSyncDefault from "useSteamContactSync" /* 15734 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let dependencyMap, importDefault;

let c10;
let closure_12;
let hasOwnProperty;
let metroRequire;
let tmp;
let unpackModuleId;
const _modDef2240 = tmp(2240);
function SteamHeroMark() {
  let result;
  let tmp2Result;
  const tmp = closure_15(0);
  const obj = native;
  const theme = obj.useThemeContext().theme;
  const obj2 = themes;
  if (obj2.isThemeLight(theme)) {
    tmp2Result = tmp2(7676);
  } else {
    tmp2Result = tmp2(7677);
  }
  const obj3 = { style: tmp.steamMark, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: authStore(LocalSvgDefault, size) };
  size = { asset: tmp2Result, width: result, height: result };
  result = 6 * closure_14 / 5;
  return authStore(metroRequire, obj3);
}
function EclipseHero(landing) {
  let items;
  let obj2;
  let tmp4;
  let flag = landing.landing;
  if (flag === undefined) {
    flag = false;
  }
  const tmp = closure_15(0);
  const obj = { style: flag ? tmp.introHero : tmp.hero, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: unpackModuleId(metroRequire, obj2) };
  obj2 = { style: tmp.eclipse, children: items };
  const obj3 = { style: tmp.discordMark, children: authStore(tmp4, size) };
  size = { asset: AssetRegistry2, width: map1, height: map1 };
  tmp4 = LocalSvgDefault;
  items = [authStore(metroRequire, obj3), ];
  const obj4 = { style: tmp.steamMask, children: authStore(SteamHeroMark, {}) };
  items[1] = authStore(metroRequire, obj4);
  return authStore(metroRequire, obj);
}
let react = react_mod;
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
const RelationshipTypes = Constants.RelationshipTypes;
const InviteSendStates = Constants2.InviteSendStates;
({ jsx: c10, jsxs: unpackModuleId, Fragment: closure_12 } = Fragment);
const sum = nativeDefault.space.PX_96 + nativeDefault.space.PX_24;
const map1 = sum;
let closure_14 = 7 * sum / 8;
let closure_15 = createStyles.createStyles((arg0) => {
  let size1;
  let size2;
  let size3;
  let size4;
  let size5;
  let size6;
  let size7;
  let size8;
  let size9;
  let num = arg1;
  if (arg1 === undefined) {
    num = 0;
  }
  const obj = { container: { flex: 1, paddingTop: num, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW }, content: { flexGrow: 1, padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 }, introContent: { justifyContent: "center" }, introHeader: { gap: nativeDefault.space.PX_8 }, introHero: { alignItems: "center" }, header: { gap: nativeDefault.space.PX_12 }, hero: { alignItems: "center", paddingVertical: nativeDefault.space.PX_8 }, eclipse: size, discordMark: size1, steamMask: size2, steamMark: size3, state: { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_20, paddingVertical: nativeDefault.space.PX_24 }, stateIcon: size4, centered: { textAlign: "center" }, stateSteps: { padding: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH }, avatar: size5, steamNameIcon: size6, stackedInfo: { gap: nativeDefault.space.PX_16 }, steamAvatarPlaceholder: { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE }, discordIdentity: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 }, discordText: { flex: 1 }, avatarContainer: size7, platformBadge: size8, platformBadgeIcon: size9, connected: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 }, selection: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 }, footer: { flexShrink: 0, padding: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_16, gap: nativeDefault.space.PX_12 } };
  ({ flex: 1, paddingTop: num, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW });
  ({ flexGrow: 1, padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 });
  ({ gap: nativeDefault.space.PX_8 });
  ({ gap: nativeDefault.space.PX_12 });
  size = { width: 13 * map1 / 8, height: 5 * map1 / 4 };
  ({ alignItems: "center", paddingVertical: nativeDefault.space.PX_8 });
  size1 = { width: map1, height: map1, borderRadius: 30 * map1 / 104, backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, alignItems: "center", justifyContent: "center", overflow: "hidden" };
  size2 = { position: "absolute", start: 5 * map1 / 8, top: map1 / 4, width: map1, height: map1, borderRadius: map1 / 2, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, alignItems: "center", justifyContent: "center" };
  size3 = { width: height, height, borderRadius: height / 2, overflow: "hidden", alignItems: "center", justifyContent: "center" };
  ({ flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_20, paddingVertical: nativeDefault.space.PX_24 });
  size4 = { width: nativeDefault.space.PX_80 + nativeDefault.space.PX_8, height: nativeDefault.space.PX_80 + nativeDefault.space.PX_8 };
  ({ padding: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH });
  size5 = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40, borderRadius: nativeDefault.space.PX_20 };
  size6 = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40, tintColor: nativeDefault.colors.TEXT_MUTED };
  ({ gap: nativeDefault.space.PX_16 });
  ({ alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE });
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 });
  size7 = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40 };
  size8 = { position: "absolute", bottom: -nativeDefault.space.PX_4, right: -nativeDefault.space.PX_4, width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, borderRadius: nativeDefault.space.PX_10, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, alignItems: "center", justifyContent: "center" };
  size9 = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16, tintColor: nativeDefault.colors.TEXT_MUTED };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 });
  ({ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 });
  ({ flexShrink: 0, padding: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_16, gap: nativeDefault.space.PX_12 });
  return obj;
});
let closure_18 = react.memo(function MatchRow(arg0) {
  let ClydeIcon;
  let _undefined;
  let batch;
  let c2;
  let checked;
  let disabled;
  let end;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let joined;
  let match;
  let obj10;
  let obj14;
  let obj16;
  let obj18;
  let obj26;
  let sent;
  let start;
  let suggestion;
  let tmp17;
  let tmp34Result6;
  let tmp4Result;
  let tmp4Result4;
  let tmp4Result6;
  let tmp8;
  ({ sent, disabled, onAdd: require, batch, checked, onSelect: importDefault } = arg0);
  dependencyMap = undefined;
  let steamMatchIdentity;
  let suggested_user;
  ({ suggestion, match, start, end } = arg0);
  const tmp = closure_15(0);
  const obj = useToken;
  const token = obj.useToken(nativeDefault.modules.mobile.TABLE_ROW_LABEL_TEXT_STYLE);
  const obj2 = useToken;
  const token1 = obj2.useToken(nativeDefault.modules.mobile.TABLE_ROW_LABEL_COLOR);
  [tmp8, c2] = steamMatchIdentity(suggested_user.useState(null), 2);
  steamMatchIdentity(suggested_user.useState(null), 2);
  const obj3 = SteamContactSyncUtils;
  steamMatchIdentity = obj3.getSteamMatchIdentity(match, tmp8);
  let username = steamMatchIdentity.displayName;
  if (username == null) {
    username = steamMatchIdentity.username;
  }
  let formatToPlainStringResult = null;
  if (null != steamMatchIdentity.friendSince) {
    const intl = tmp2(1114).intl;
    const obj4 = { date: steamMatchIdentity.friendSince };
    formatToPlainStringResult = intl.formatToPlainString(tmp4(2240)["7B2V7j"], obj4);
  }
  let username2 = formatToPlainStringResult;
  if (null != steamMatchIdentity.displayName) {
    username2 = steamMatchIdentity.username;
  }
  suggested_user = suggestion.suggested_user;
  const items = [RelationshipStore];
  const tmp2Result = get_initialized;
  const stateFromStores = tmp2Result.useStateFromStores(items, () => RelationshipStore.getRelationshipType(suggested_user.id));
  if (!sent) {
    sent = stateFromStores === RelationshipTypes.PENDING_OUTGOING;
  }
  if (!disabled) {
    disabled = sent;
  }
  if (!disabled) {
    disabled = stateFromStores !== RelationshipTypes.NONE;
  }
  const intl2 = tmp2(1114).intl;
  const string = intl2.string;
  const t = tmp2(1114).t;
  const stringResult = string(sent ? t.dVT149 : t.OYkgVk);
  const tmp2Result2 = SteamContactSyncUtils;
  const discordMatchIdentity = tmp2Result2.getDiscordMatchIdentity(suggested_user);
  const name = discordMatchIdentity.name;
  let formatToPlainStringResult1 = null;
  if (null != discordMatchIdentity.username) {
    const intl3 = tmp2(1114).intl;
    const obj5 = { username: discordMatchIdentity.username };
    formatToPlainStringResult1 = intl3.formatToPlainString(tmp4(2240)["TNHE/d"], obj5);
  }
  if (!batch) {
    tmp17 = stringResult;
  } else {
    tmp17 = null;
  }
  const items1 = [tmp17, , , , , ];
  let formatToPlainStringResult2 = null;
  if (null != steamMatchIdentity.displayName) {
    const intl4 = tmp2(1114).intl;
    const obj6 = { name: steamMatchIdentity.displayName };
    formatToPlainStringResult2 = intl4.formatToPlainString(tmp4(2240).MYCqlY, obj6);
  }
  items1[1] = formatToPlainStringResult2;
  let formatToPlainStringResult3 = null;
  if (null != steamMatchIdentity.username) {
    const intl5 = tmp2(1114).intl;
    const obj7 = { username: steamMatchIdentity.username };
    formatToPlainStringResult3 = intl5.formatToPlainString(tmp4(2240).oGho4N, obj7);
  }
  items1[2] = formatToPlainStringResult3;
  items1[3] = formatToPlainStringResult;
  let formatToPlainStringResult4 = null;
  if (null != name) {
    const intl6 = tmp2(1114).intl;
    const obj8 = { name };
    formatToPlainStringResult4 = intl6.formatToPlainString(tmp4(2240).cu1gOC, obj8);
  }
  items1[4] = formatToPlainStringResult4;
  items1[5] = formatToPlainStringResult1;
  const found = items1.filter(Boolean);
  const obj9 = { start, end, label: closure_11(closure_6, obj10), labelLineClamp: 1, disabled, accessibilityLabel: joined };
  let tmp22Result = null;
  obj10 = { style: tmp.stackedInfo, children: items6 };
  joined = found.join(", ");
  if (steamMatchIdentity.hasIdentity) {
    let tmp28;
    let tmp27;
    const obj11 = { style: tmp.discordIdentity, children: items4 };
    const obj12 = { style: tmp.avatarContainer, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items3 };
    if (null != steamMatchIdentity.avatarURL) {
      const obj13 = {
        source: obj14,
        style: tmp.avatar,
        resizeMode: "cover",
        onError() {
              return _undefined(steamMatchIdentity.avatarURL);
            },
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants"
      };
      obj14 = { uri: steamMatchIdentity.avatarURL };
      tmp28 = closure_10(tmp4(6121), obj13);
      tmp27 = closure_10;
    } else {
      const obj15 = { style: items2, children: closure_10(tmp4Result, obj16) };
      items2 = [, ];
      ({ avatar: arr3[0], steamAvatarPlaceholder: arr3[1] } = tmp);
      obj16 = { source: AssetRegistry, style: tmp.steamNameIcon, resizeMode: "contain", accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
      tmp27 = closure_10;
      tmp4Result = FastImageDefault;
      tmp28 = closure_10(tmp23, obj15);
    }
    items3 = [tmp28, ];
    let tmp27Result = null;
    if (null != steamMatchIdentity.avatarURL) {
      const obj17 = { style: tmp.platformBadge, children: tmp27(tmp4Result4, obj18) };
      obj18 = { source: AssetRegistry, style: tmp.platformBadgeIcon, resizeMode: "contain", accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
      tmp4Result4 = FastImageDefault;
      tmp27Result = tmp27(tmp23, obj17);
    }
    items3[1] = tmp27Result;
    items4 = [closure_11(closure_6, obj12), ];
    let tmp27Result3 = null;
    const obj19 = { style: tmp.discordText, children: items5 };
    if (null != username) {
      const obj20 = { variant: token, color: token1, lineClamp: 1, includeFontPadding: true, children: username };
      tmp27Result3 = tmp27(tmp2(5925).Text, obj20);
    }
    items5 = [tmp27Result3, ];
    let tmp27Result4 = null;
    if (null != username2) {
      const obj21 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, children: username2 };
      tmp27Result4 = tmp27(tmp2(5925).Text, obj21);
    }
    items5[1] = tmp27Result4;
    items4[1] = closure_11(closure_6, obj19);
    tmp22Result = tmp22(tmp23, obj11);
  }
  items6 = [tmp22Result, ];
  const obj22 = { style: tmp.discordIdentity, children: items8 };
  const obj23 = { style: tmp.avatarContainer, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items7 };
  const obj24 = { source: tmp4Result6.getUserAvatarSource(suggested_user, false, 40), style: tmp.avatar, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
  const tmp4Result5 = FastImageDefault;
  tmp4Result6 = AvatarUtilsDefault;
  items7 = [closure_10(tmp4Result5, obj24), ];
  const obj25 = { style: tmp.platformBadge, children: closure_10(ClydeIcon, obj26) };
  obj26 = { size: "xxs", color: nativeDefault.colors.TEXT_MUTED, accessible: false };
  ClydeIcon = tmp2(10764).ClydeIcon;
  items7[1] = closure_10(closure_6, obj25);
  items8 = [closure_11(closure_6, obj23), ];
  let tmp34Result = null;
  const obj27 = { style: tmp.discordText, children: items9 };
  if (null != name) {
    const obj28 = { variant: token, color: token1, lineClamp: 1, includeFontPadding: true, children: name };
    tmp34Result = tmp34(tmp2(5925).Text, obj28);
  }
  items9 = [tmp34Result, ];
  let tmp34Result4 = null;
  if (null != formatToPlainStringResult1) {
    const obj29 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, children: formatToPlainStringResult1 };
    tmp34Result4 = tmp34(tmp2(5925).Text, obj29);
  }
  items9[1] = tmp34Result4;
  items8[1] = closure_11(closure_6, obj27);
  items6[1] = closure_11(closure_6, obj22);
  if (batch) {
    let tmp34Result5;
    if (!sent) {
      const obj30 = {
        checked,
        onPress(arg0) {
              return importDefault(suggested_user.id, arg0);
            }
      };
      const TableCheckboxRow = tmp2(7021).TableCheckboxRow;
      const merged = Object.assign(obj9);
      if (checked) {
        checked = stateFromStores === RelationshipTypes.NONE;
      }
      tmp34Result5 = tmp34(TableCheckboxRow, obj30);
    }
    return tmp34Result5;
  }
  const obj31 = {
    trailing: tmp34Result6,
    onPress() {
      return require(suggested_user.id);
    }
  };
  const TableRow = tmp2(7022).TableRow;
  const merged1 = Object.assign(obj9);
  if (sent) {
    const obj32 = {
      sendState: InviteSendStates.SENT,
      onPressSend() {
          return require(suggested_user.id);
        }
    };
    tmp34Result6 = tmp34(tmp4(10989), obj32);
  } else {
    const obj33 = {
      accessibilityRole: "none",
      text: stringResult,
      variant: "secondary",
      size: "sm",
      disabled,
      onPress() {
          return require(suggested_user.id);
        }
    };
    tmp34Result6 = tmp34(tmp2(5939).Button, obj33);
  }
  tmp34Result5 = tmp34(TableRow, obj31);
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/nuf/native/components/SteamContactSyncStep.tsx");

export default function SteamContactSyncStep(navigation) {
  let Text;
  let _undefined;
  let batch;
  let bottom;
  let centered;
  let centered1;
  let closure_2;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl16;
  let intl18;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let items23;
  let items25;
  let items28;
  let items29;
  let items30;
  let items31;
  let items7;
  let items8;
  let items9;
  let obj16;
  let obj20;
  let obj33;
  let obj8;
  let string2Result;
  let stringResult;
  let tmp68;
  let top;
  navigation = navigation.navigation;
  importDefault = undefined;
  dependencyMap = undefined;
  let ref2;
  let closure_10;
  let closure_11;
  let result1;
  let continueOnboarding;
  let callback;
  let disabled;
  let stringResult1;
  let tmp = importDefault;
  let tmp2 = dependencyMap;
  const route = navigation.route;
  let obj = SteamFriendMatchingExperimentDefault;
  let tmp3 = "batch" === obj.useConfig({ location: "mobile_nuf_steam_contact_sync" }).selectionStyle;
  importDefault = tmp3;
  let tmp4 = useSafeAreaInsetsDefault();
  ({ bottom, top } = tmp4);
  const tmp5 = useSteamContactSyncDefault(route.params.onComplete);
  dependencyMap = tmp5;
  let tmp6 = navigation;
  let obj2 = navigation(504);
  let items = [ref2];
  const items1 = [, ];
  ({ selected: arr2[0], sent: arr2[1] } = tmp5);
  const stateFromStores = obj2.useStateFromStores(items, () => {
    let relationshipType;
    const obj = SteamContactSyncUtils;
    return obj.countSteamContactSyncAddableFriends(closure_2.selected, closure_2.sent, (arg0) => relationshipType.getRelationshipType(arg0));
  }, items1);
  const status = tmp5.status;
  const result = tmp5.result;
  react = result;
  let ref = react.useRef(null);
  const ref1 = react.useRef(null);
  const tmp7 = ref2;
  ref2 = react.useRef(null);
  const obj4 = navigation(5908);
  const isScreenReaderEnabled = obj4.useIsScreenReaderEnabled();
  let friend_suggestions;
  if (result != null) {
    friend_suggestions = result.friend_suggestions;
  }
  if (friend_suggestions == null) {
    friend_suggestions = [];
  }
  const items2 = [tmp7];
  const items3 = [friend_suggestions, tmp5.sent];
  const tmp6Result = tmp6(504);
  const stateFromStores1 = tmp6Result.useStateFromStores(items2, () => {
    let relationshipType;
    const countSteamContactSyncAddableFriends = SteamContactSyncUtils.countSteamContactSyncAddableFriends;
    SteamContactSyncUtils;
    set = new Set(friend_suggestions.map((suggested_user) => suggested_user.suggested_user.id));
    return countSteamContactSyncAddableFriends(set, closure_2.sent, (arg0) => relationshipType.getRelationshipType(arg0));
  }, items3);
  closure_10 = tmp14;
  const items4 = ["ok", "sending", "send_failed"];
  const tmp15 = items4.includes(status) && friend_suggestions.length > 0;
  closure_11 = tmp15;
  const tmp6Result3 = tmp6(15733);
  result1 = tmp6Result3.shouldShowSteamContactSyncHeaderSkip(status, tmp15);
  let num = 0;
  const tmp17 = disabled;
  if (!result1) {
    num = top;
  }
  const tmp17Result = tmp17(bottom, num);
  continueOnboarding = tmp5.continueOnboarding;
  const items5 = [continueOnboarding];
  callback = obj3.useCallback(() => continueOnboarding("skip"), items5);
  const items6 = [navigation, result1, callback, status];
  const layoutEffect = obj3.useLayoutEffect(() => {
    let onPress;
    let obj = {
      headerShown: result1,
      headerRight(arg0) {
        let tmp = null;
        if (result1) {
          const obj = { disabled: "sending" === status, onPress };
          const tmp6 = batch(closure_2[33]);
          const merged = Object.assign(arg0);
          tmp = closure_10(tmp6, obj);
        }
        return tmp;
      }
    };
    navigation.setOptions(obj);
  }, items6);
  let tmp22 = tmp21;
  if (!tmp22) {
    tmp22 = "not_connected" === status;
  }
  let tmp24 = tmp23 || "saving_settings" === status || "searching" === status || "sending" === status;
  disabled = tmp24;
  let str5 = "exhausted";
  let tmp25 = "exhausted" === status;
  if (!tmp25) {
    tmp25 = "failed" === status && !tmp5.canRetry;
  }
  const obj5 = { linking: items7, saving_settings: items8, searching: items9, ok: items10, private: items11, rate_limited: items12, failed: items13, settings_failed: items14, exhausted: items15, synced: items16, send_failed: items17, sending: items18 };
  items7 = [_modDef2240.mHSHxr, _modDef2240.HjYonM];
  items8 = [_modDef2240.xqdwvV, _modDef2240.LhrX2c];
  items9 = [_modDef2240["SH0Ox/"], _modDef2240.C09pN7];
  items10 = [_modDef2240["+xCooa"], ];
  let allMatchesFiltered;
  if (result != null) {
    allMatchesFiltered = result.allMatchesFiltered;
  }
  const tmpResult = _modDef2240;
  items10[1] = allMatchesFiltered ? tmpResult.qx6Ati : tmpResult["1wIT4G"];
  items11 = [_modDef2240["3UcyRs"], _modDef2240.ATnSMN];
  items12 = [_modDef2240.huOqGt, _modDef2240.mkAWL4];
  items13 = [_modDef2240["H/iW7+"], _modDef2240.ypQt8y];
  items14 = [_modDef2240["H/iW7+"], _modDef2240["5vL4AB"]];
  items15 = [_modDef2240.Ib33Zx, _modDef2240.ujkMbv];
  items16 = [_modDef2240.P1RWr3, _modDef2240.exvUoJ];
  items17 = [_modDef2240["H/iW7+"], _modDef2240.wz4TgF];
  items18 = [_modDef2240.zWzOIQ, _modDef2240.lVEcDQ];
  let intl = tmp6(1114).intl;
  if (tmp22) {
    stringResult = intl.string(_modDef2240["YDd/RG"]);
  } else if (tmp15) {
    const obj6 = { count: friend_suggestions.length };
    stringResult = intl.formatToPlainString(_modDef2240.QWWdRE, obj6);
  } else {
    let tmp29 = str5;
    const string = intl.string;
    if (!tmp25) {
      tmp29 = status;
    }
    stringResult = string(obj5[tmp29][0]);
  }
  const intl2 = tmp6(1114).intl;
  const string2 = intl2.string;
  if (tmp22) {
    string2Result = string2(_modDef2240.KANwqr);
  } else if (tmp15) {
    let truncated;
    if (result != null) {
      truncated = result.truncated;
    }
    const tmpResult3 = _modDef2240;
    string2Result = string2(truncated ? tmpResult3["5CIkdG"] : tmpResult3.lVEcDQ);
  } else {
    if (!tmp25) {
      str5 = status;
    }
    string2Result = string2(obj5[str5][1]);
  }
  if ("send_failed" === status) {
    const intl4 = tmp6(1114).intl;
    stringResult1 = intl4.string(_modDef2240.wz4TgF);
  } else if ("not_connected" === status) {
    const intl3 = tmp6(1114).intl;
    const _HermesInternal2 = HermesInternal;
    stringResult1 = "" + stringResult + ". " + string2Result + " " + intl3.string(_modDef2240["3ZLAT/"]);
  } else {
    const _HermesInternal = HermesInternal;
    stringResult1 = "" + stringResult + ". " + string2Result;
  }
  if ("searching" !== status) {
    if ("linking" !== status) {
      let MagnifyingGlassIcon;
      if ("sending" !== status) {
        if ("private" === status) {
          MagnifyingGlassIcon = tmp6(6985).LockIcon;
        } else if ("rate_limited" === status) {
          MagnifyingGlassIcon = tmp6(6143).ClockIcon;
        } else if ("ok" === status) {
          MagnifyingGlassIcon = tmp6(9614).SteamNeutralIcon;
        } else {
          if ("synced" !== status) {
            if ("saving_settings" !== status) {
              MagnifyingGlassIcon = tmp6(7145).CircleXIcon;
            }
          }
          MagnifyingGlassIcon = tmp6(12839).RefreshIcon;
        }
      }
      const items19 = [isScreenReaderEnabled];
      const tmp6Result4 = tmp6(1510);
      const focusEffect = tmp6Result4.useFocusEffect(obj3.useCallback(() => {
        let closure_0;
        if (isScreenReaderEnabled) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(() => {
            const obj = navigation(closure_2[41]);
            const obj2 = { ref };
            return obj.setAccessibilityFocus(obj2);
          }, 300);
          return () => clearTimeout(closure_0);
        }
      }, items19));
      const items20 = [tmp15, isScreenReaderEnabled, status, stringResult1, tmp5.sent.size];
      const effect = obj3.useEffect(() => {
        const tmp = isScreenReaderEnabled;
        if (tmp) {
          let obj = SteamContactSyncUtils;
          const tmp4 = status;
          if (obj.shouldAnnounceSteamContactSyncStatus(status, closure_11, closure_2.sent.size)) {
            const tmp2Result = PlatformUtils;
            if (tmp2Result.isAndroid()) {
              const tmp2Result2 = SteamContactSyncUtils;
              const steamContactSyncFocusRef = tmp2Result2.getSteamContactSyncFocusRef(tmp4, ref1, ref2);
              const _setTimeout = setTimeout;
              const timeout = setTimeout(() => {
                const obj = navigation(closure_2_2[41]);
                const obj2 = { ref };
                return obj.setAccessibilityFocus(obj2);
              }, 400);
              return () => clearTimeout(closure_1);
            } else {
              const AccessibilityAnnouncer = tmp2(5407).AccessibilityAnnouncer;
              AccessibilityAnnouncer.announce(stringResult1, "polite");
            }
          }
        }
      }, items20);
      ref = obj3.useRef(0);
      const items21 = [isScreenReaderEnabled, status, tmp5.sent.size];
      const effect1 = obj3.useEffect(() => {
        if ("sending" !== status) {
          const tmp3 = isScreenReaderEnabled && closure_2.sent.size > ref.current;
          if (tmp3) {
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            const announce = AccessibilityAnnouncer.announce;
            const intl = intl19.intl;
            announce(intl.string(intl19.t.H0Ql7N), "polite");
          }
          ref.current = closure_2.sent.size;
        }
      }, items21);
      if (!tmp22) {
        let obj11;
        if ("linking" !== status) {
          if (tmp15) {
            if (stateFromStores > 0) {
              const obj7 = { text: intl8.formatToPlainString(_modDef2240.QavLSs, obj8), onPress: tmp5.addFriends };
              intl8 = tmp6(1114).intl;
              obj11 = obj7;
              obj8 = { count: stateFromStores };
            }
          }
          if ("synced" === status) {
            const obj9 = { text: intl7.string(_modDef2240.SrECX3), onPress: tmp5.retry };
            intl7 = tmp6(1114).intl;
            obj11 = obj9;
          } else {
            if ("private" !== status) {
              const obj10 = {
                text: intl6.string(_modDef2240["7BaW5X"]),
                onPress() {
                              return closure_2.continueOnboarding("continue");
                            }
              };
              intl6 = tmp6(1114).intl;
              obj11 = obj10;
            }
            if (tmp5.canRetry) {
              obj11 = { text: intl5.string(_modDef2240.FlyRVl), onPress: tmp5.retry };
              intl5 = tmp6(1114).intl;
            }
          }
        }
        let tmp43 = null;
        if (!tmp22) {
          tmp43 = null;
          if ("linking" !== status) {
            let string3Result;
            if (tmp15) {
              if (stateFromStores > 0) {
                let G7eYNa;
                const intl11 = tmp6(1114).intl;
                const string3 = intl11.string;
                if (tmp5.sent.size > 0) {
                  G7eYNa = _modDef2240["7BaW5X"];
                } else {
                  G7eYNa = _modDef2240.G7eYNa;
                }
                string3Result = string3(G7eYNa);
              }
              tmp43 = string3Result;
            }
            if ("private" !== status) {
              if ("failed" !== status) {
                const intl10 = tmp6(1114).intl;
                string3Result = intl10.string(_modDef2240["7BaW5X"]);
              }
              string3Result = null;
            }
          }
        }
        const obj12 = { style: tmp17Result.container, children: null };
        const items22 = [tmp17Result.content, ];
        let introContent = tmp21;
        const tmp48 = ref;
        if ("intro" === status) {
          introContent = tmp17Result.introContent;
        }
        const obj13 = { contentContainerStyle: items22, children: null };
        items22[1] = introContent;
        if (!tmp22) {
          let tmp45Result;
          if (!tmp15) {
            let tmp47Result;
            const obj14 = { style: tmp17Result.state, children: items23 };
            if ("linking" === status) {
              tmp47Result = tmp47(stringResult1, {});
            } else {
              const obj15 = { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: closure_10(MagnifyingGlassIcon, obj16) };
              obj16 = { size: "custom", style: tmp17Result.stateIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
              tmp47Result = tmp47(tmp46, obj15);
            }
            items23 = [tmp47Result, , , ];
            const obj17 = { ref, variant: "heading-xxl/semibold", color: "text-strong", style: tmp17Result.centered, children: stringResult };
            items23[1] = closure_10(tmp6(5925).Heading, obj17);
            const obj18 = { ref: ref1, variant: "body-md/normal", color: "text-subtle", style: tmp17Result.centered, children: string2Result };
            items23[2] = closure_10(tmp6(5925).Text, obj18);
            let tmp47Result7 = null;
            if ("private" === status) {
              const obj19 = { style: tmp17Result.stateSteps, children: closure_10(Text, obj20) };
              obj20 = { variant: "body-sm/normal", color: "text-subtle", children: intl12.string(_modDef2240.ruXIIJ) };
              Text = tmp6(5925).Text;
              intl12 = tmp6(1114).intl;
              tmp47Result7 = tmp47(tmp46, obj19);
            }
            items23[3] = tmp47Result7;
            tmp45Result = tmp45(tmp46, obj14);
          }
          obj13.children = tmp45Result;
          const items24 = [closure_10(tmp48, obj13), ];
          const obj21 = { style: tmp17Result.footer, children: items25 };
          const obj22 = { variant: "primary", size: "lg", text: null, onPress: null, disabled: tmp68, loading: "sending" === status || "linking" === status };
          ({ text: obj41.text, onPress: obj41.onPress } = obj11);
          tmp68 = tmp67;
          const Button2 = tmp6(5939).Button;
          if ("sending" !== status) {
            tmp68 = tmp23;
          }
          items25 = [closure_10(Button2, obj22), ];
          let tmp47Result8 = null;
          if (null != tmp43) {
            const obj23 = {
              variant: "secondary",
              size: "lg",
              text: tmp43,
              disabled: "sending" === status,
              onPress() {
                          continueOnboarding = closure_2.continueOnboarding;
                          const obj = SteamContactSyncUtils;
                          return continueOnboarding(obj.getSteamContactSyncSecondaryCompletionReason(status, closure_2.sent.size));
                        }
            };
            tmp47Result8 = tmp47(tmp6(5939).Button, obj23);
          }
          items25[1] = tmp47Result8;
          items24[1] = closure_11(ref1, obj21);
          obj12.children = items24;
          return closure_11(ref1, obj12);
        }
        let tmp47Result9 = null;
        if ("intro" === status) {
          tmp47Result9 = tmp47(ref, { landing: true });
        }
        const items26 = [tmp47Result9, , , ];
        const items27 = [tmp17Result.header, ];
        const obj24 = { style: items27, children: items29 };
        const tmp56 = "intro" === status && tmp17Result.introHeader;
        items27[1] = tmp56;
        let tmp45Result4 = null;
        if (tmp15) {
          const obj25 = { style: tmp17Result.connected, children: items28 };
          items28 = [closure_10(tmp6(9614).SteamNeutralIcon, { size: "sm", accessible: false }), ];
          const obj26 = { variant: "body-sm/medium", color: "text-muted", children: intl13.string(_modDef2240.zRaFky) };
          const Text2 = tmp6(5925).Text;
          intl13 = tmp6(1114).intl;
          items28[1] = closure_10(Text2, obj26);
          tmp45Result4 = tmp45(tmp46, obj25);
        }
        items29 = [tmp45Result4, , , , ];
        const obj27 = { ref, variant: "heading-xxl/semibold", color: "text-strong", style: centered, children: stringResult };
        centered = undefined;
        const Heading = tmp6(5925).Heading;
        if ("intro" === status) {
          centered = tmp17Result.centered;
        }
        items29[1] = closure_10(Heading, obj27);
        const obj28 = { ref: ref1, variant: "body-md/normal", color: "text-subtle", style: centered1, children: string2Result };
        centered1 = undefined;
        const Text3 = tmp6(5925).Text;
        if ("intro" === status) {
          centered1 = tmp17Result.centered;
        }
        items29[2] = closure_10(Text3, obj28);
        let tmp47Result10 = null;
        if ("not_connected" === status) {
          const obj29 = { ref: ref2, variant: "body-sm/normal", color: "text-feedback-critical", children: intl14.string(_modDef2240["3ZLAT/"]) };
          const Text4 = tmp6(5925).Text;
          intl14 = tmp6(1114).intl;
          tmp47Result10 = tmp47(Text4, obj29);
        }
        items29[3] = tmp47Result10;
        let tmp47Result11 = null;
        if ("send_failed" === status) {
          const obj30 = { ref: ref2, variant: "body-sm/normal", color: "text-feedback-critical", children: intl15.string(_modDef2240.wz4TgF) };
          const Text5 = tmp6(5925).Text;
          intl15 = tmp6(1114).intl;
          tmp47Result11 = tmp47(Text5, obj30);
        }
        items29[4] = tmp47Result11;
        items26[1] = closure_11(ref1, obj24);
        let tmp47Result12 = null;
        if (tmp22) {
          tmp47Result12 = null;
          if ("intro" !== status) {
            tmp47Result12 = tmp47(ref, {});
          }
        }
        items26[2] = tmp47Result12;
        let tmp45Result6 = null;
        if (!tmp22) {
          let tmp45Result5 = null;
          if (tmp3) {
            const obj31 = { style: tmp17Result.selection, children: items30 };
            const obj32 = { variant: "body-sm/normal", color: "text-muted", children: intl16.formatToPlainString(_modDef2240.MKzgz6, obj33) };
            const Text6 = tmp6(5925).Text;
            intl16 = tmp6(1114).intl;
            obj33 = { count: stateFromStores };
            items30 = [closure_10(Text6, obj32), ];
            const Button = tmp6(5939).Button;
            const intl17 = tmp6(1114).intl;
            const string4 = intl17.string;
            const tmpResult4 = _modDef2240;
            const obj34 = {
              size: "sm",
              variant: "tertiary",
              text: string4(stateFromStores1 > 0 && stateFromStores === stateFromStores1 ? tmpResult4["/nlKCk"] : tmpResult4.NiHVFX),
              disabled: tmp24,
              onPress() {
                          return closure_2.selectFriends(friend_suggestions.map((suggested_user) => suggested_user.suggested_user.id), !closure_10);
                        }
            };
            if (!tmp24) {
              tmp24 = 0 === stateFromStores1;
            }
            items30[1] = closure_10(Button, obj34);
            tmp45Result5 = tmp45(tmp46, obj31);
          }
          const obj35 = { children: items31 };
          items31 = [tmp45Result5, , ];
          const obj36 = {
            hasIcons: false,
            children: friend_suggestions.map((suggestion, index) => {
                      let findSteamMatch;
                      let selected;
                      let sent;
                      let steam_matches;
                      const obj = {
                        suggestion,
                        match: findSteamMatch(steam_matches, suggestion.suggested_user.id),
                        start: 0 === index,
                        end: index === friend_suggestions.length - 1,
                        sent: sent.has(suggestion.suggested_user.id),
                        disabled,
                        onAdd: closure_2.addFriend,
                        batch,
                        checked: selected.has(suggestion.suggested_user.id),
                        onSelect(arg0, arg1) {
                          const items = [arg0];
                          return closure_1_2.selectFriends(items, arg1);
                        }
                      };
                      steam_matches = undefined;
                      findSteamMatch = SteamContactSyncUtils.findSteamMatch;
                      SteamContactSyncUtils;
                      const tmp = authStore;
                      const tmp2 = closure_18;
                      if (_undefined != null) {
                        steam_matches = _undefined.steam_matches;
                      }
                      sent = closure_2.sent;
                      selected = closure_2.selected;
                      return tmp(tmp2, obj, suggestion.suggested_user.id);
                    })
          };
          const TableRowGroup = tmp6(7113).TableRowGroup;
          items31[1] = closure_10(TableRowGroup, obj36);
          const obj37 = { variant: "body-xs/normal", color: "text-muted", children: intl18.string(_modDef2240["e1L+ui"]) };
          const Text7 = tmp6(5925).Text;
          intl18 = tmp6(1114).intl;
          items31[2] = closure_10(Text7, obj37);
          tmp45Result6 = tmp45(tmp53, obj35);
        }
        const obj38 = { children: items26 };
        items26[3] = tmp45Result6;
        tmp45Result = tmp45(tmp53, obj38);
      }
      const obj39 = { text: intl9.string(_modDef2240.SlVYOX), onPress: tmp5.connect };
      intl9 = tmp6(1114).intl;
      obj11 = obj39;
    }
  }
  MagnifyingGlassIcon = tmp6(7587).MagnifyingGlassIcon;
};
