// Module ID: 18413
// Function ID: 18414
// Name: WaterwheelsDiscoverCard
// Dependencies: [32, 19, 17, 5220, 5057, 1071, 21, 575, 5186, 5049, 504, 8924, 18414, 18395, 1113, 2682, 5721, 7569, 5745, 5698, 1381, 2162, 5903, 5707, 9317, 10687, 5734, 671, 18415, 18416, 18422, 18401, 18424, 1244, 2]
// Exports: default

// Module 18413 (WaterwheelsDiscoverCard)
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import Constants from "Constants" /* 1071 */;
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import ImageProxyUtils from "ImageProxyUtils" /* 2162 */;
import _modDef2682 from "module_2682" /* 2682 */;
import GuildRecordUtils from "GuildRecordUtils" /* 5049 */;
import useToken from "useToken" /* 5698 */;
import Text_Text from "Text/Text" /* 5707 */;
import LinearGradientDefault from "LinearGradient" /* 5734 */;
import useScaledTextLineHeight from "useScaledTextLineHeight" /* 5745 */;
import defaultMVCPConfig from "defaultMVCPConfig" /* 7569 */;
import DiscoverServerCountsDefault from "DiscoverServerCounts" /* 18415 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserGuildJoinRequestStore from "UserGuildJoinRequestStore" /* 5220 */;
import GuildStore from "GuildStore" /* 5057 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, set;

let Platform;
let StyleSheet;
let closure_12;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let size1;
let size2;
let unpackModuleId;
class ServerActionButton {
  constructor(server) {
    let guild;
    let request;
    let str2;
    server = server.server;
    let flag = server.fullWidth;
    if (flag === undefined) {
      flag = false;
    }
    let flag2 = server.grow;
    if (flag2 === undefined) {
      flag2 = false;
    }
    const onAction = server.onAction;
    let discoverGuildJoining;
    let tmp = server;
    let obj = server(discoverGuildJoining[13]);
    discoverGuildJoining = obj.useDiscoverGuildJoining(server.guildId);
    const guildId = server.guildId;
    let obj2 = server(discoverGuildJoining[10]);
    items = [GuildStore, UserGuildJoinRequestStore];
    const items1 = [guildId];
    const stateFromStores = obj2.useStateFromStores(items, () => {
      const obj = request;
      if (null == request.getRequest(guildId)) {
        let OPEN_GUILD;
        if (!obj.isDiscoverVerificationRequired(guildId)) {
          const obj2 = server(discoverGuildJoining[12]);
          OPEN_GUILD = obj2.selectDiscoverServerAction(guild.getGuild(tmp));
        }
        return OPEN_GUILD;
      }
      OPEN_GUILD = server(discoverGuildJoining[11]).WaterwheelsActionType.OPEN_GUILD;
    }, items1);
    const tmp5 = stateFromStores === server(discoverGuildJoining[11]).WaterwheelsActionType.OPEN_GUILD;
    const intl = server(discoverGuildJoining[14]).intl;
    const string = intl.string;
    const t = server(discoverGuildJoining[14]).t;
    const stringResult = string(tmp5 ? t["HO/oXl"] : t.VJlc0S);
    const intl2 = tmp(tmp2[14]).intl;
    const formatToPlainString = intl2.formatToPlainString;
    const tmp7 = onAction(discoverGuildJoining[15]);
    let str = "sm";
    const obj3 = { guild: server.name };
    const formatToPlainStringResult = formatToPlainString(tmp5 ? tmp7.qGeMEE : tmp7.NOfX8z, obj3);
    const Button = tmp(tmp2[16]).Button;
    const tmp9 = closure_11;
    if (flag) {
      str = "lg";
    }
    const obj4 = {
      size: str,
      variant: str2,
      grow: flag2,
      text: stringResult,
      accessibilityLabel: formatToPlainStringResult,
      loading: discoverGuildJoining,
      disabled: discoverGuildJoining,
      onPress: function handlePress() {
        let obj2;
        const tmp = discoverGuildJoining;
        if (!tmp) {
          const obj = { type: stateFromStores, value: obj2 };
          obj2 = { guild_id: server.guildId };
          onAction(obj, "button");
        }
      }
    };
    str2 = "primary";
    if (tmp5) {
      str2 = "secondary";
    }
    return tmp9(Button, obj4);
  }
}
function ServerRowCard(server) {
  let c2;
  let intl4;
  let intl5;
  let intl6;
  let items10;
  let items11;
  let items12;
  let items14;
  let items15;
  let items16;
  let items17;
  let items19;
  let items4;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj16;
  let obj27;
  let obj31;
  let tmp10;
  let tmp35;
  let tmp36;
  server = server.server;
  const onProfileOpen = server.onProfileOpen;
  c2 = undefined;
  let closure_3;
  const onAction = server.onAction;
  const tmp = closure_15();
  set = new Set();
  if (server.verified) {
    set.add(GuildFeatures.VERIFIED);
  }
  if (server.partnered) {
    set.add(GuildFeatures.PARTNERED);
  }
  let result = null;
  if (0 !== set.size) {
    const obj = { id: null, name: null, icon: null, features: set };
    ({ guildId: obj3.id, name: obj3.name } = server);
    const obj2 = GuildRecordUtils;
    result = obj2.constructFromPartialGuildRecord(obj);
  }
  [tmp10, c2] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  items = [server.guildId];
  const obj5 = defaultMVCPConfig;
  const tmp13 = _slicedToArray(obj5.useRecyclingState(3, items), 2);
  closure_3 = tmp15;
  const first = tmp13[0];
  const obj6 = useScaledTextLineHeight;
  const scaledTextLineHeight = obj6.useScaledTextLineHeight("body-sm/normal");
  const obj7 = useScaledTextLineHeight;
  const scaledTextLineHeight1 = obj7.useScaledTextLineHeight("body-xs/medium");
  const obj8 = useToken;
  const token = obj8.useToken(nativeDefault.colors.BACKGROUND_BASE_LOW);
  let str = server.description;
  const obj4 = react;
  if (str == null) {
    str = "";
  }
  const tmp20 = str.trim().length > 0;
  let num = 0;
  if (tmp20) {
    num = first;
  }
  let num2 = 140;
  const sum = tmp18(575).space.PX_192 + (scaledTextLineHeight - 18) * num + scaledTextLineHeight1;
  if (1 === num) {
    num2 = c13;
  }
  const diff = sum - 16;
  let tmp24 = items[Math.max(Math, 0, num - 1)];
  if (0 === num) {
    const sum1 = c13 + scaledTextLineHeight;
    let _Math = Math;
    const sum2 = c13 * tmp23[0][2] + scaledTextLineHeight;
    const diff1 = diff - tmp18(575).space.PX_12 - scaledTextLineHeight1;
    const minResult = min(sum2, diff1 - nativeDefault.space.PX_8);
    const items1 = [(c13 * items[0][0] + scaledTextLineHeight) / sum1, , ];
    const _Math2 = Math;
    items1[1] = Math.min(c13 * items[0][1] + scaledTextLineHeight, minResult) / sum1;
    items1[2] = minResult / sum1;
    tmp24 = items1;
    num2 = sum1;
  }
  let roundToNearestPixelResult = num2;
  const tmp11Result = PlatformUtils;
  if (tmp11Result.isAndroid()) {
    roundToNearestPixelResult = PixelRatio.roundToNearestPixel(num2);
  }
  const items2 = [tmp13[1]];
  let sizedImageAssetURL = null;
  const callback = obj4.useCallback((nativeEvent) => {
    if (nativeEvent.nativeEvent.lines.length > 0) {
      const _Math = Math;
      closure_3(Math.min(3, nativeEvent.nativeEvent.lines.length));
    }
  }, items2);
  if (null != server.bannerUrl) {
    sizedImageAssetURL = null;
    if (tmp10 > 0) {
      const obj9 = { size: tmp10 };
      const tmp11Result2 = ImageProxyUtils;
      sizedImageAssetURL = tmp11Result2.getSizedImageAssetURL(server.bannerUrl, obj9);
    }
  }
  const items3 = [, , , ];
  ({ name: arr3[0], description: arr3[1] } = server);
  let formatToPlainStringResult = null;
  if (Number.isFinite(server.online)) {
    formatToPlainStringResult = null;
    if (server.online >= 0) {
      const intl = tmp11(1113).intl;
      const obj10 = { membersOnline: server.online };
      formatToPlainStringResult = intl.formatToPlainString(tmp11(1113).t["LC+S+m"], obj10);
    }
  }
  items3[2] = formatToPlainStringResult;
  let formatToPlainStringResult1 = null;
  if (Number.isFinite(server.members)) {
    formatToPlainStringResult1 = null;
    if (server.members >= 0) {
      const intl2 = tmp11(1113).intl;
      const obj11 = { count: server.members };
      formatToPlainStringResult1 = intl2.formatToPlainString(tmp11(1113).t.zRl6XR, obj11);
    }
  }
  items3[3] = formatToPlainStringResult1;
  const found = items3.filter((item) => null != item && "" !== item);
  const obj12 = { style: tmp.row, children: items12 };
  const obj13 = { style: tmp.header, children: items11 };
  const obj14 = {
    style: tmp.identity,
    accessibilityRole: "button",
    accessibilityLabel: items4.join(", "),
    accessibilityHint: intl4.string(_modDef2682.nkweXX),
    onPress() {
      return onProfileOpen(server);
    },
    children: items7
  };
  items4 = [server.name, ];
  const joined = found.join(", ");
  const intl3 = tmp11(1113).intl;
  items4[1] = intl3.string(_modDef2682.xDj1c6);
  intl4 = tmp11(1113).intl;
  if (null != server.iconUrl) {
    const obj15 = { accessible: false, source: obj16, style: items5 };
    items5 = [, ];
    obj16 = { uri: server.iconUrl };
    ({ icon: arr6[0], serverIcon: arr6[1] } = tmp);
    tmp36 = unpackModuleId(tmp18(5903), obj15);
    tmp35 = unpackModuleId;
  } else {
    tmp35 = unpackModuleId;
    const obj17 = { style: items6 };
    items6 = [, ];
    ({ icon: arr5[0], serverIcon: arr5[1] } = tmp);
    tmp36 = unpackModuleId(tmp33, obj17);
  }
  items7 = [tmp36, ];
  const obj19 = { style: tmp.title, children: items8 };
  items8 = [, ];
  const obj18 = { style: tmp.identityCopy, children: items9 };
  const obj20 = { variant: "body-md/medium", color: "text-default", lineClamp: 1, style: tmp.name, children: server.name };
  items8[0] = tmp35(Text_Text.Text, obj20);
  let tmp35Result = null;
  if (null != result) {
    const obj21 = { guild: result, style: tmp.badge };
    tmp35Result = tmp35(tmp18(9317), obj21);
  }
  items8[1] = tmp35Result;
  items9 = [authStore2(metroImportDefault, obj19), ];
  const obj22 = { style: tmp.subtitle, children: items10 };
  const obj23 = { size: "custom", style: tmp.subtitleIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const ServerIcon = tmp11(10687).ServerIcon;
  items10 = [tmp35(ServerIcon, obj23), ];
  const obj24 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: intl5.string(_modDef2682.xDj1c6) };
  const Text = tmp11(5707).Text;
  intl5 = tmp11(1113).intl;
  items10[1] = tmp35(Text, obj24);
  items9[1] = authStore2(metroImportDefault, obj22);
  items7[1] = authStore2(metroImportDefault, obj18);
  items11 = [authStore2(metroRequire, obj14), tmp35(ServerActionButton, { server, onAction })];
  items12 = [authStore2(metroImportDefault, obj13), ];
  const items13 = [tmp.card, ];
  let tmp39 = null != server.bannerUrl;
  const obj25 = { style: tmp.shadow, children: authStore2(metroRequire, obj27) };
  if (tmp39) {
    tmp39 = { height: diff };
    const obj26 = { height: diff };
  }
  items13[1] = tmp39;
  obj27 = {
    style: items13,
    accessibilityRole: "button",
    accessibilityLabel: joined,
    accessibilityHint: intl6.string(_modDef2682.nkweXX),
    onPress() {
      return onProfileOpen(server);
    },
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout.width);
    },
    children: items17
  };
  intl6 = tmp11(1113).intl;
  let tmp32Result = null;
  if (null != server.bannerUrl) {
    const obj28 = { style: items14, children: items15 };
    items14 = [tmp.serverBanner, ];
    const obj29 = { height: roundToNearestPixelResult };
    items14[1] = obj29;
    let tmp35Result3 = null;
    if (null != sizedImageAssetURL) {
      const obj30 = { accessible: false, source: obj31, style: tmp.bannerImage, resizeMode: "cover" };
      obj31 = { uri: sizedImageAssetURL };
      tmp35Result3 = tmp35(tmp18(5903), obj30);
    }
    items15 = [tmp35Result3, ];
    const obj32 = { pointerEvents: "none", colors: items16, locations: tmp24, style: tmp.image };
    const tmp18Result = LinearGradientDefault;
    items16 = [, , ];
    const obj36 = _modDef671(token);
    const alphaResult = obj36.alpha(0);
    items16[0] = alphaResult.hex();
    const obj38 = _modDef671(token);
    const alphaResult1 = obj38.alpha(0.9);
    items16[1] = alphaResult1.hex();
    items16[2] = token;
    items15[1] = tmp35(tmp18Result, obj32);
    tmp32Result = tmp32(tmp33, obj28);
  }
  items17 = [tmp32Result, ];
  const items18 = [tmp.body, ];
  const obj33 = { style: items18, children: items19 };
  items18[1] = null != server.bannerUrl ? tmp.serverBody : tmp.serverBodyWithoutBanner;
  let tmp35Result4 = null;
  if (tmp20) {
    const obj34 = { variant: "body-sm/normal", color: "text-default", lineClamp: 3, onTextLayout: callback, children: server.description };
    tmp35Result4 = tmp35(tmp11(5707).Text, obj34);
  }
  items19 = [tmp35Result4, ];
  const obj35 = { members: server.members, online: server.online };
  items19[1] = tmp35(DiscoverServerCountsDefault, obj35);
  items17[1] = authStore2(metroImportDefault, obj33);
  items12[1] = tmp35(metroImportDefault, obj25);
  return authStore2(metroImportDefault, obj12);
}
function WaterwheelsDiscoverCardContent(entry) {
  let items2;
  let obj5;
  let obj6;
  let onProfileOpen;
  entry = entry.entry;
  ({ onGameAdded: dependencyMap, onProfileOpen } = entry);
  const onConnectionOpen = entry.onConnectionOpen;
  let onAction;
  let value;
  let tmp = closure_15();
  const card = entry.card;
  items = [entry, onAction];
  onAction = onConnectionOpen.useCallback((arg0, arg1) => onAction(entry, arg0, arg1), items);
  const items1 = [entry, onProfileOpen];
  const type = card.layout.type;
  if ("game_card" === type) {
    const obj2 = {
      game: card.layout.card,
      gameReason: card.layout.reason,
      attribution: card.layout.attribution,
      onAction,
      onAdded(arg0) {
          return dependencyMap(entry, arg0);
        }
    };
    return closure_11(onAction(18416), obj2);
  } else if ("server_row" === type) {
    const obj3 = { server: card.layout, onAction, onProfileOpen: tmp3 };
    return closure_11(ServerRowCard, obj3);
  } else if ("post" === type) {
    if ("connection" === card.type) {
      const actions = card.actions;
      value = actions.find((type) => type.type === entry(dependencyMap[11]).WaterwheelsActionType.OPEN_CONNECTION);
      const obj4 = { style: items2, children: closure_11(onAction(18422), obj5) };
      items2 = [, ];
      ({ row: arr4[0], connectionRow: arr4[1] } = tmp);
      obj5 = {
        onPress() {
              let provider;
              const tmp = onConnectionOpen;
              const tmp2 = entry;
              if (value != null) {
                provider = value.value.provider;
              }
              return tmp(tmp2, provider);
            }
      };
      return closure_11(closure_7, obj4);
    } else {
      const obj = { style: tmp.row, children: closure_11(onAction(18401), obj6) };
      obj6 = {
        post: card.layout,
        discoverSectionLabel: true,
        action: card.actions[0],
        onAction(arg0) {
              return callback(arg0, "button");
            }
      };
      return closure_11(closure_7, obj);
    }
  } else if ("carousel" === type) {
    return null;
  }
}
const PixelRatio = react_native.PixelRatio;
({ Platform, Pressable: metroRequire, StyleSheet, View: metroImportDefault } = react_native);
const GuildFeatures = Constants.GuildFeatures;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
const PX_40 = nativeDefault.space.PX_40;
let c13 = 148;
let items = [[0.23889, 0.86687, 0.98649], [0.23889, 0.83322, 0.94643], [0.23889, 0.70422, 0.79286]];
let createStyles = createStyles_mod;
let obj = { shadow: obj2, row: obj3, header: obj4, identity: obj5, identityCopy: obj6, subtitle: obj7, subtitleIcon: size, title: obj8, name: { flexShrink: 1 }, icon: size1, badge: size2, card: obj9, image: obj10, bannerImage: obj11, body: obj12, serverIcon: obj13, serverBanner: { position: "absolute", top: 0, left: 0, right: 0 }, serverBody: { flex: 1, justifyContent: "flex-end" }, serverBodyWithoutBanner: obj14, connectionRow: obj15 };
obj2 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
createStyles = createStyles.createStyles;
let merged = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj3 = { paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj5 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj6 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size = { width: nativeDefault.space.PX_12, height: nativeDefault.space.PX_12 };
obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size1 = { width: PX_40, height: PX_40, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
size2 = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16, marginRight: 0 };
obj9 = { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, overflow: "hidden" };
obj10 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj11 = { bottom: 1 / PixelRatio.get() };
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj12 = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 };
obj13 = { borderRadius: nativeDefault.radii.md, borderWidth: StyleSheet.hairlineWidth, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj14 = { padding: nativeDefault.space.PX_16 };
obj15 = { paddingVertical: nativeDefault.space.PX_16 };
let closure_15 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverCard.tsx");

export default function WaterwheelsDiscoverCard(entry) {
  let obj2;
  _require = entry;
  let obj = {
    fallback: null,
    resetKeys: items,
    onError(arg0) {
      let obj3;
      const obj2 = { tags: obj3 };
      obj3 = { feature: "waterwheels_discover", card_type: entry.entry.card.layout.type };
      const obj = SentryUtilsDefault;
      return obj.captureException(arg0, obj2);
    },
    children: closure_11(WaterwheelsDiscoverCardContent, obj2)
  };
  items = [entry.entry.key];
  obj2 = {};
  const ErrorBoundary = require("module_18424").ErrorBoundary;
  const merged = Object.assign(entry);
  return closure_11(ErrorBoundary, obj);
};
export { ServerActionButton };
