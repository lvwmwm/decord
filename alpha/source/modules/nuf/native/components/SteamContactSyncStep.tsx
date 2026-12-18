// Module ID: 15543
// Function ID: 15544
// Name: SteamContactSyncStep
// Dependencies: [32, 19, 17, 5269, 1071, 5967, 21, 575, 5327, 5360, 5349, 7606, 7607, 15544, 15545, 5846, 15546, 1114, 2207, 504, 6952, 6051, 7605, 5855, 1418, 10676, 10901, 5869, 1636, 15547, 5838, 7517, 6915, 6073, 9526, 12621, 7075, 1509, 5848, 1382, 5336, 7043, 2]
// Exports: default

// Module 15543 (SteamContactSyncStep)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl18 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5336 */;
import themes from "themes" /* 5349 */;
import native from "native" /* 5360 */;
import Constants2 from "Constants" /* 5967 */;
import LocalSvgDefault from "LocalSvg" /* 15544 */;
import AssetRegistry from "AssetRegistry" /* 15545 */;
import SteamContactSyncUtils from "SteamContactSyncUtils" /* 15546 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import RelationshipStore from "RelationshipStore" /* 5269 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5327 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault;

let c10;
let closure_12;
let hasOwnProperty;
let metroRequire;
let unpackModuleId;
function SteamHeroMark() {
  let result;
  let tmp2Result;
  const tmp = closure_15(0);
  const obj = native;
  const theme = obj.useThemeContext().theme;
  const obj2 = themes;
  if (obj2.isThemeLight(theme)) {
    tmp2Result = tmp2(7606);
  } else {
    tmp2Result = tmp2(7607);
  }
  const obj3 = { style: tmp.steamMark, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: authStore(LocalSvgDefault, size) };
  size = { asset: tmp2Result, width: result, height: result };
  result = 6 * closure_14 / 5;
  return authStore(metroRequire, obj3);
}
function EclipseHero() {
  let items;
  let obj2;
  let tmp2;
  const tmp = closure_15(0);
  const obj = { style: tmp.hero, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: unpackModuleId(metroRequire, obj2) };
  obj2 = { style: tmp.eclipse, children: items };
  const obj3 = { style: tmp.discordMark, children: authStore(tmp2, size) };
  size = { asset: AssetRegistry, width: map1, height: map1 };
  tmp2 = LocalSvgDefault;
  items = [authStore(metroRequire, obj3), ];
  const obj4 = { style: tmp.steamMask, children: authStore(SteamHeroMark, {}) };
  items[1] = authStore(metroRequire, obj4);
  return authStore(metroRequire, obj);
}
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
  const obj = { container: { flex: 1, paddingTop: num, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW }, content: { flexGrow: 1, padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 }, header: { gap: nativeDefault.space.PX_12 }, hero: { alignItems: "center", paddingVertical: nativeDefault.space.PX_8 }, eclipse: size, discordMark: size1, steamMask: size2, steamMark: size3, state: { flex: 1, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_20, paddingVertical: nativeDefault.space.PX_24 }, stateIcon: size4, centered: { textAlign: "center" }, stateSteps: { padding: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH }, avatar: size5, steamNameIcon: size6, stackedInfo: { gap: nativeDefault.space.PX_16 }, steamAvatarPlaceholder: { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE }, discordIdentity: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 }, discordText: { flex: 1 }, avatarContainer: size7, platformBadge: size8, platformBadgeIcon: size9, connected: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 }, footer: { flexShrink: 0, padding: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_16, gap: nativeDefault.space.PX_12 } };
  ({ flex: 1, paddingTop: num, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW });
  ({ flexGrow: 1, padding: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_24 });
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
  ({ flexShrink: 0, padding: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_16, gap: nativeDefault.space.PX_12 });
  return obj;
});
let closure_18 = react.memo(function MatchRow(arg0) {
  let ClydeIcon;
  let _undefined;
  let c1;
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
  let match;
  let obj10;
  let obj14;
  let obj16;
  let obj18;
  let obj26;
  let require;
  let sent;
  let start;
  let suggestion;
  let tmp21Result12;
  let tmp4Result;
  let tmp4Result4;
  let tmp4Result6;
  let tmp8;
  ({ sent, disabled, onAdd: require } = arg0);
  importDefault = undefined;
  let steamMatchIdentity;
  let suggested_user;
  ({ suggestion, match, start, end } = arg0);
  const tmp = closure_15(0);
  const obj = require("useToken");
  const token = obj.useToken(require("native").modules.mobile.TABLE_ROW_LABEL_TEXT_STYLE);
  const obj2 = require("useToken");
  const token1 = obj2.useToken(require("native").modules.mobile.TABLE_ROW_LABEL_COLOR);
  [tmp8, c1] = suggested_user(react.useState(null), 2);
  suggested_user(react.useState(null), 2);
  const obj3 = require("SteamContactSyncUtils");
  steamMatchIdentity = obj3.getSteamMatchIdentity(match, tmp8);
  let username = steamMatchIdentity.displayName;
  if (username == null) {
    username = steamMatchIdentity.username;
  }
  let formatToPlainStringResult = null;
  if (null != steamMatchIdentity.friendSince) {
    const intl = tmp2(tmp3[17]).intl;
    const obj4 = { date: steamMatchIdentity.friendSince };
    formatToPlainStringResult = intl.formatToPlainString(tmp4(tmp3[18])["7B2V7j"], obj4);
  }
  let username2 = formatToPlainStringResult;
  if (null != steamMatchIdentity.displayName) {
    username2 = steamMatchIdentity.username;
  }
  suggested_user = suggestion.suggested_user;
  const items = [RelationshipStore];
  const tmp2Result = require("get initialized");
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
  const intl2 = tmp2(tmp3[17]).intl;
  const string = intl2.string;
  const t = tmp2(tmp3[17]).t;
  const stringResult = string(sent ? t.dVT149 : t.OYkgVk);
  const tmp2Result2 = require("SteamContactSyncUtils");
  const discordMatchIdentity = tmp2Result2.getDiscordMatchIdentity(suggested_user);
  const name = discordMatchIdentity.name;
  let formatToPlainStringResult1 = null;
  if (null != discordMatchIdentity.username) {
    const intl3 = tmp2(tmp3[17]).intl;
    const obj5 = { username: discordMatchIdentity.username };
    formatToPlainStringResult1 = intl3.formatToPlainString(tmp4(tmp3[18])["TNHE/d"], obj5);
  }
  const items1 = [stringResult, , , , , ];
  let formatToPlainStringResult2 = null;
  if (null != steamMatchIdentity.displayName) {
    const intl4 = tmp2(tmp3[17]).intl;
    const obj6 = { name: steamMatchIdentity.displayName };
    formatToPlainStringResult2 = intl4.formatToPlainString(tmp4(tmp3[18]).MYCqlY, obj6);
  }
  items1[1] = formatToPlainStringResult2;
  let formatToPlainStringResult3 = null;
  if (null != steamMatchIdentity.username) {
    const intl5 = tmp2(tmp3[17]).intl;
    const obj7 = { username: steamMatchIdentity.username };
    formatToPlainStringResult3 = intl5.formatToPlainString(tmp4(tmp3[18]).oGho4N, obj7);
  }
  items1[2] = formatToPlainStringResult3;
  items1[3] = formatToPlainStringResult;
  let formatToPlainStringResult4 = null;
  if (null != name) {
    const intl6 = tmp2(tmp3[17]).intl;
    const obj8 = { name };
    formatToPlainStringResult4 = intl6.formatToPlainString(tmp4(tmp3[18]).cu1gOC, obj8);
  }
  items1[4] = formatToPlainStringResult4;
  items1[5] = formatToPlainStringResult1;
  const found = items1.filter(Boolean);
  const joined = found.join(", ");
  const obj9 = {
    start,
    end,
    label: closure_11(closure_6, obj10),
    labelLineClamp: 1,
    disabled,
    accessibilityLabel: joined,
    trailing: tmp21Result12,
    onPress() {
      return _require(suggested_user.id);
    }
  };
  let tmp22Result = null;
  obj10 = { style: tmp.stackedInfo, children: items6 };
  const TableRow = tmp2(tmp3[20]).TableRow;
  if (steamMatchIdentity.hasIdentity) {
    let tmp21Result;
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
      tmp21Result = tmp21(tmp4(tmp3[21]), obj13);
    } else {
      const obj15 = { style: items2, children: closure_10(tmp4Result, obj16) };
      items2 = [, ];
      ({ avatar: arr3[0], steamAvatarPlaceholder: arr3[1] } = tmp);
      obj16 = { source: require("AssetRegistry"), style: tmp.steamNameIcon, resizeMode: "contain", accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
      tmp4Result = require("FastImage");
      tmp21Result = tmp21(tmp23, obj15);
    }
    items3 = [tmp21Result, ];
    let tmp21Result7 = null;
    if (null != steamMatchIdentity.avatarURL) {
      const obj17 = { style: tmp.platformBadge, children: closure_10(tmp4Result4, obj18) };
      obj18 = { source: require("AssetRegistry"), style: tmp.platformBadgeIcon, resizeMode: "contain", accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
      tmp4Result4 = require("FastImage");
      tmp21Result7 = tmp21(tmp23, obj17);
    }
    items3[1] = tmp21Result7;
    items4 = [closure_11(closure_6, obj12), ];
    let tmp21Result8 = null;
    const obj19 = { style: tmp.discordText, children: items5 };
    if (null != username) {
      const obj20 = { variant: token, color: token1, lineClamp: 1, includeFontPadding: true, children: username };
      tmp21Result8 = tmp21(tmp2(tmp3[23]).Text, obj20);
    }
    items5 = [tmp21Result8, ];
    let tmp21Result9 = null;
    if (null != username2) {
      const obj21 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, children: username2 };
      tmp21Result9 = tmp21(tmp2(tmp3[23]).Text, obj21);
    }
    items5[1] = tmp21Result9;
    items4[1] = closure_11(closure_6, obj19);
    tmp22Result = tmp22(tmp23, obj11);
  }
  items6 = [tmp22Result, ];
  const obj22 = { style: tmp.discordIdentity, children: items8 };
  const obj23 = { style: tmp.avatarContainer, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items7 };
  const obj24 = { source: tmp4Result6.getUserAvatarSource(suggested_user, false, 40), style: tmp.avatar, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
  const tmp4Result5 = require("FastImage");
  tmp4Result6 = require("AvatarUtils");
  items7 = [closure_10(tmp4Result5, obj24), ];
  const obj25 = { style: tmp.platformBadge, children: closure_10(ClydeIcon, obj26) };
  obj26 = { size: "xxs", color: require("native").colors.TEXT_MUTED, accessible: false };
  ClydeIcon = tmp2(tmp3[25]).ClydeIcon;
  items7[1] = closure_10(closure_6, obj25);
  items8 = [closure_11(closure_6, obj23), ];
  let tmp21Result10 = null;
  const obj27 = { style: tmp.discordText, children: items9 };
  if (null != name) {
    const obj28 = { variant: token, color: token1, lineClamp: 1, includeFontPadding: true, children: name };
    tmp21Result10 = tmp21(tmp2(tmp3[23]).Text, obj28);
  }
  items9 = [tmp21Result10, ];
  let tmp21Result11 = null;
  if (null != formatToPlainStringResult1) {
    const obj29 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, children: formatToPlainStringResult1 };
    tmp21Result11 = tmp21(tmp2(tmp3[23]).Text, obj29);
  }
  items9[1] = tmp21Result11;
  items8[1] = closure_11(closure_6, obj27);
  items6[1] = closure_11(closure_6, obj22);
  if (sent) {
    const obj30 = {
      sendState: InviteSendStates.SENT,
      onPressSend() {
          return _require(suggested_user.id);
        }
    };
    tmp21Result12 = tmp21(tmp4(tmp3[26]), obj30);
  } else {
    const obj31 = {
      accessibilityRole: "none",
      text: stringResult,
      variant: "secondary",
      size: "sm",
      disabled,
      onPress() {
          return _require(suggested_user.id);
        }
    };
    tmp21Result12 = tmp21(tmp2(tmp3[27]).Button, obj31);
  }
  return closure_10(TableRow, obj9);
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/nuf/native/components/SteamContactSyncStep.tsx");

export default function SteamContactSyncStep(route) {
  let Text;
  let _undefined;
  let closure_0;
  let intl13;
  let intl14;
  let intl15;
  let intl16;
  let intl17;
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
  let items18;
  let items20;
  let items21;
  let items22;
  let items24;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj15;
  let obj19;
  let obj7;
  let string2Result;
  let stringResult;
  let tmp47;
  let tmp48;
  let status;
  dependencyMap = undefined;
  let ref1;
  let friend_suggestions;
  let hasItem;
  let stringResult1;
  let tmp = status;
  let tmp2 = dependencyMap;
  route = route.route;
  const rect = status(1636)();
  let tmp3 = closure_15(rect.bottom, rect.top);
  let tmp4 = status(15547)(route.params.onComplete);
  _require = tmp4;
  let tmp5 = _require;
  let obj = require("get initialized");
  const items = [friend_suggestions];
  const items1 = [, ];
  ({ selected: arr2[0], sent: arr2[1] } = tmp4);
  const stateFromStores = obj.useStateFromStores(items, () => {
    let relationshipType;
    const obj = SteamContactSyncUtils;
    return obj.countSteamContactSyncAddableFriends(closure_0.selected, closure_0.sent, (arg0) => relationshipType.getRelationshipType(arg0));
  }, items1);
  status = tmp4.status;
  const result = tmp4.result;
  dependencyMap = result;
  let obj2 = ref1;
  let ref = ref1.useRef(null);
  ref1 = ref1.useRef(null);
  const ref2 = ref1.useRef(null);
  const obj3 = require("useIsScreenReaderEnabled");
  const isScreenReaderEnabled = obj3.useIsScreenReaderEnabled();
  friend_suggestions = undefined;
  if (result != null) {
    friend_suggestions = result.friend_suggestions;
  }
  if (friend_suggestions == null) {
    friend_suggestions = [];
  }
  const items2 = ["ok", "sending", "send_failed"];
  hasItem = items2.includes(status);
  if (hasItem) {
    hasItem = friend_suggestions.length > 0;
  }
  let tmp12 = "intro" === status;
  if (!tmp12) {
    tmp12 = "not_connected" === status;
  }
  let str2 = "exhausted";
  let tmp13 = "exhausted" === status;
  if (!tmp13) {
    tmp13 = "failed" === status && !tmp4.canRetry;
  }
  const obj4 = { linking: items3, saving_settings: items4, searching: items5, ok: items6, private: items7, rate_limited: items8, failed: items9, settings_failed: items10, exhausted: items11, synced: items12, send_failed: items13, sending: items14 };
  items3 = [tmp(2207).mHSHxr, tmp(2207).HjYonM];
  items4 = [tmp(2207).xqdwvV, tmp(2207).LhrX2c];
  items5 = [tmp(2207)["SH0Ox/"], tmp(2207).C09pN7];
  items6 = [tmp(2207)["+xCooa"], ];
  let allMatchesFiltered;
  if (result != null) {
    allMatchesFiltered = result.allMatchesFiltered;
  }
  const tmpResult = tmp(2207);
  items6[1] = allMatchesFiltered ? tmpResult.qx6Ati : tmpResult["1wIT4G"];
  items7 = [tmp(2207)["3UcyRs"], tmp(2207).ATnSMN];
  items8 = [tmp(2207).huOqGt, tmp(2207).mkAWL4];
  items9 = [tmp(2207)["H/iW7+"], tmp(2207).ypQt8y];
  items10 = [tmp(2207)["H/iW7+"], tmp(2207)["5vL4AB"]];
  items11 = [tmp(2207).Ib33Zx, tmp(2207).ujkMbv];
  items12 = [tmp(2207).P1RWr3, tmp(2207).exvUoJ];
  items13 = [tmp(2207)["H/iW7+"], tmp(2207).wz4TgF];
  items14 = [tmp(2207).zWzOIQ, tmp(2207).lVEcDQ];
  let intl = tmp5(1114).intl;
  if (tmp12) {
    stringResult = intl.string(tmp(2207)["YDd/RG"]);
  } else if (hasItem) {
    const obj5 = { count: friend_suggestions.length };
    stringResult = intl.formatToPlainString(tmp(2207).QWWdRE, obj5);
  } else {
    let tmp17 = str2;
    const string = intl.string;
    if (!tmp13) {
      tmp17 = status;
    }
    stringResult = string(obj4[tmp17][0]);
  }
  const intl2 = tmp5(1114).intl;
  const string2 = intl2.string;
  if (tmp12) {
    string2Result = string2(tmp(2207).KANwqr);
  } else if (hasItem) {
    let truncated;
    if (result != null) {
      truncated = result.truncated;
    }
    const tmpResult2 = tmp(2207);
    string2Result = string2(truncated ? tmpResult2["5CIkdG"] : tmpResult2.lVEcDQ);
  } else {
    if (!tmp13) {
      str2 = status;
    }
    string2Result = string2(obj4[str2][1]);
  }
  if ("send_failed" === status) {
    const intl4 = tmp5(1114).intl;
    stringResult1 = intl4.string(tmp(2207).wz4TgF);
  } else if ("not_connected" === status) {
    const intl3 = tmp5(1114).intl;
    const _HermesInternal2 = HermesInternal;
    stringResult1 = "" + stringResult + ". " + string2Result + " " + intl3.string(tmp(2207)["3ZLAT/"]);
  } else {
    const _HermesInternal = HermesInternal;
    stringResult1 = "" + stringResult + ". " + string2Result;
  }
  if ("searching" !== status) {
    if ("linking" !== status) {
      let MagnifyingGlassIcon;
      if ("sending" !== status) {
        if ("private" === status) {
          MagnifyingGlassIcon = tmp5(6915).LockIcon;
        } else if ("rate_limited" === status) {
          MagnifyingGlassIcon = tmp5(6073).ClockIcon;
        } else if ("ok" === status) {
          MagnifyingGlassIcon = tmp5(9526).SteamNeutralIcon;
        } else {
          if ("synced" !== status) {
            if ("saving_settings" !== status) {
              MagnifyingGlassIcon = tmp5(7075).CircleXIcon;
            }
          }
          MagnifyingGlassIcon = tmp5(12621).RefreshIcon;
        }
      }
      const items15 = [isScreenReaderEnabled];
      const tmp5Result = tmp5(1509);
      const focusEffect = tmp5Result.useFocusEffect(obj2.useCallback(() => {
        if (isScreenReaderEnabled) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(() => {
            const obj = closure_0(c2[38]);
            const obj2 = { ref };
            return obj.setAccessibilityFocus(obj2);
          }, 300);
          return () => clearTimeout(closure_0);
        }
      }, items15));
      const items16 = [hasItem, isScreenReaderEnabled, status, stringResult1, tmp4.sent.size];
      const effect = obj2.useEffect(() => {
        let steamContactSyncFocusRef;
        const tmp = isScreenReaderEnabled;
        if (tmp) {
          let obj = SteamContactSyncUtils;
          const tmp4 = status;
          if (obj.shouldAnnounceSteamContactSyncStatus(status, hasItem, steamContactSyncFocusRef.sent.size)) {
            const tmp2Result = PlatformUtils;
            if (tmp2Result.isAndroid()) {
              const tmp2Result2 = SteamContactSyncUtils;
              steamContactSyncFocusRef = tmp2Result2.getSteamContactSyncFocusRef(tmp4, ref1, ref2);
              const _setTimeout = setTimeout;
              const timeout = setTimeout(() => {
                const obj = closure_2_0(_undefined[38]);
                const obj2 = { ref };
                return obj.setAccessibilityFocus(obj2);
              }, 400);
              return () => clearTimeout(closure_1);
            } else {
              const AccessibilityAnnouncer = tmp2(5336).AccessibilityAnnouncer;
              AccessibilityAnnouncer.announce(stringResult1, "polite");
            }
          }
        }
      }, items16);
      ref = obj2.useRef(0);
      const items17 = [isScreenReaderEnabled, status, tmp4.sent.size];
      const effect1 = obj2.useEffect(() => {
        if ("sending" !== status) {
          const tmp3 = isScreenReaderEnabled && closure_0.sent.size > ref.current;
          if (tmp3) {
            const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
            const announce = AccessibilityAnnouncer.announce;
            const intl = intl18.intl;
            announce(intl.string(intl18.t.H0Ql7N), "polite");
          }
          ref.current = closure_0.sent.size;
        }
      }, items17);
      if (!tmp12) {
        let obj10;
        if ("linking" !== status) {
          if (hasItem) {
            if (stateFromStores > 0) {
              const obj6 = { text: intl8.formatToPlainString(tmp(2207).QavLSs, obj7), onPress: tmp4.addFriends };
              intl8 = tmp5(1114).intl;
              obj10 = obj6;
              obj7 = { count: stateFromStores };
            }
          }
          if ("synced" === status) {
            const obj8 = { text: intl7.string(tmp(2207).SrECX3), onPress: tmp4.retry };
            intl7 = tmp5(1114).intl;
            obj10 = obj8;
          } else {
            if ("private" !== status) {
              const obj9 = {
                text: intl6.string(tmp(2207)["7BaW5X"]),
                onPress() {
                              return closure_0.continueOnboarding();
                            }
              };
              intl6 = tmp5(1114).intl;
              obj10 = obj9;
            }
            if (tmp4.canRetry) {
              obj10 = { text: intl5.string(tmp(2207).FlyRVl), onPress: tmp4.retry };
              intl5 = tmp5(1114).intl;
            }
          }
        }
        if (!tmp12) {
          let string3Result;
          let tmp34Result10;
          if ("linking" !== status) {
            if (hasItem) {
              if (stateFromStores > 0) {
                let G7eYNa;
                const intl11 = tmp5(1114).intl;
                const string3 = intl11.string;
                if (tmp4.sent.size > 0) {
                  G7eYNa = tmp(2207)["7BaW5X"];
                } else {
                  G7eYNa = tmp(2207).G7eYNa;
                }
                string3Result = string3(G7eYNa);
              }
            }
            if ("private" !== status) {
              if ("failed" !== status) {
                const intl10 = tmp5(1114).intl;
                string3Result = intl10.string(tmp(2207)["7BaW5X"]);
              }
              string3Result = null;
            }
          }
          const obj11 = { style: tmp3.container, children: null };
          const obj12 = { contentContainerStyle: tmp3.content, children: null };
          if (!tmp12) {
            let tmp32Result;
            if (!hasItem) {
              let tmp34Result;
              const obj13 = { style: tmp3.state, children: items18 };
              if ("linking" === status) {
                tmp34Result = tmp34(SteamHeroMark, {});
              } else {
                const obj14 = { accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: ref(MagnifyingGlassIcon, obj15) };
                obj15 = { size: "custom", style: tmp3.stateIcon, color: tmp(575).colors.ICON_MUTED, accessible: false };
                tmp34Result = tmp34(tmp33, obj14);
              }
              items18 = [tmp34Result, , , ];
              const obj16 = { ref, variant: "heading-xxl/semibold", color: "text-strong", style: tmp3.centered, children: stringResult };
              items18[1] = ref(tmp5(5855).Heading, obj16);
              const obj17 = { ref: ref1, variant: "body-md/normal", color: "text-subtle", style: tmp3.centered, children: string2Result };
              items18[2] = ref(tmp5(5855).Text, obj17);
              let tmp34Result6 = null;
              if ("private" === status) {
                const obj18 = { style: tmp3.stateSteps, children: ref(Text, obj19) };
                obj19 = { variant: "body-sm/normal", color: "text-subtle", children: intl13.string(tmp(2207).ruXIIJ) };
                Text = tmp5(5855).Text;
                intl13 = tmp5(1114).intl;
                tmp34Result6 = tmp34(tmp33, obj18);
              }
              items18[3] = tmp34Result6;
              tmp32Result = tmp32(tmp33, obj13);
            }
            obj12.children = tmp32Result;
            const items19 = [ref(tmp35, obj12), ];
            const obj20 = { style: tmp3.footer, children: items20 };
            const obj21 = { variant: "primary", size: "lg", text: null, onPress: null, disabled: tmp47, loading: tmp48 };
            ({ text: obj34.text, onPress: obj34.onPress } = obj10);
            tmp47 = tmp46;
            const Button = tmp5(5869).Button;
            if ("sending" !== status) {
              tmp47 = "linking" === status;
            }
            tmp48 = tmp46 || "linking" === status;
            items20 = [ref(Button, obj21), ];
            let tmp34Result7 = null;
            if (null != string3Result) {
              const obj22 = {
                variant: "secondary",
                size: "lg",
                text: string3Result,
                disabled: "sending" === status,
                onPress() {
                              return closure_0.continueOnboarding();
                            }
              };
              tmp34Result7 = tmp34(tmp5(5869).Button, obj22);
            }
            items20[1] = tmp34Result7;
            items19[1] = closure_11(isScreenReaderEnabled, obj20);
            obj11.children = items19;
            return closure_11(isScreenReaderEnabled, obj11);
          }
          let tmp32Result2 = null;
          const obj23 = { style: tmp3.header, children: items22 };
          if (hasItem) {
            const obj24 = { style: tmp3.connected, children: items21 };
            items21 = [ref(tmp5(9526).SteamNeutralIcon, { size: "sm", accessible: false }), ];
            const obj25 = { variant: "body-sm/medium", color: "text-muted", children: intl14.string(tmp(2207).zRaFky) };
            const Text2 = tmp5(5855).Text;
            intl14 = tmp5(1114).intl;
            items21[1] = ref(Text2, obj25);
            tmp32Result2 = tmp32(tmp33, obj24);
          }
          items22 = [tmp32Result2, , , , ];
          const obj26 = { ref, variant: "heading-xxl/semibold", color: "text-strong", children: stringResult };
          items22[1] = ref(tmp5(5855).Heading, obj26);
          const obj27 = { ref: ref1, variant: "body-md/normal", color: "text-subtle", children: string2Result };
          items22[2] = ref(tmp5(5855).Text, obj27);
          let tmp34Result8 = null;
          if ("not_connected" === status) {
            const obj28 = { ref: ref2, variant: "body-sm/normal", color: "text-feedback-critical", children: intl15.string(tmp(2207)["3ZLAT/"]) };
            const Text3 = tmp5(5855).Text;
            intl15 = tmp5(1114).intl;
            tmp34Result8 = tmp34(Text3, obj28);
          }
          items22[3] = tmp34Result8;
          let tmp34Result9 = null;
          if ("send_failed" === status) {
            const obj29 = { ref: ref2, variant: "body-sm/normal", color: "text-feedback-critical", children: intl16.string(tmp(2207).wz4TgF) };
            const Text4 = tmp5(5855).Text;
            intl16 = tmp5(1114).intl;
            tmp34Result9 = tmp34(Text4, obj29);
          }
          items22[4] = tmp34Result9;
          const items23 = [closure_11(isScreenReaderEnabled, obj23), ];
          if (tmp12) {
            tmp34Result10 = tmp34(EclipseHero, {});
          } else {
            const obj30 = { children: items24 };
            const obj31 = {
              hasIcons: false,
              children: friend_suggestions.map((suggestion, index) => {
                          let findSteamMatch;
                          let sent;
                          let steam_matches;
                          let tmp5;
                          let tmp7;
                          const obj = { suggestion, match: findSteamMatch(steam_matches, suggestion.suggested_user.id), start: 0 === index, end: index === friend_suggestions.length - 1, sent: sent.has(suggestion.suggested_user.id), disabled: tmp7, onAdd: tmp5.addFriend };
                          steam_matches = undefined;
                          findSteamMatch = SteamContactSyncUtils.findSteamMatch;
                          SteamContactSyncUtils;
                          const tmp = authStore;
                          const tmp2 = closure_18;
                          if (_undefined != null) {
                            steam_matches = _undefined.steam_matches;
                          }
                          sent = closure_0.sent;
                          tmp7 = "linking" === status;
                          tmp5 = closure_0;
                          if (!tmp7) {
                            tmp7 = "saving_settings" === tmp6;
                          }
                          if (!tmp7) {
                            tmp7 = "searching" === tmp6;
                          }
                          if (!tmp7) {
                            tmp7 = "sending" === tmp6;
                          }
                          return tmp(tmp2, obj, suggestion.suggested_user.id);
                        })
            };
            const TableRowGroup = tmp5(7043).TableRowGroup;
            items24 = [ref(TableRowGroup, obj31), ];
            const obj32 = { variant: "body-xs/normal", color: "text-muted", children: intl17.string(tmp(2207)["e1L+ui"]) };
            const Text5 = tmp5(5855).Text;
            intl17 = tmp5(1114).intl;
            items24[1] = ref(Text5, obj32);
            tmp34Result10 = tmp32(tmp40, obj30);
          }
          const obj33 = { children: items23 };
          items23[1] = tmp34Result10;
          tmp32Result = tmp32(tmp40, obj33);
        }
        const intl12 = tmp5(1114).intl;
        string3Result = intl12.string(tmp(2207).X14dsP);
      }
      const obj35 = { text: intl9.string(tmp(2207).SlVYOX), onPress: tmp4.connect };
      intl9 = tmp5(1114).intl;
      obj10 = obj35;
    }
  }
  MagnifyingGlassIcon = tmp5(7517).MagnifyingGlassIcon;
};
