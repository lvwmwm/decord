// Module ID: 18264
// Function ID: 18265
// Name: WaterwheelsDiscoverCard
// Dependencies: [32, 19, 17, 2144, 5025, 1071, 21, 575, 5154, 5017, 504, 18265, 8895, 1112, 2711, 5686, 6827, 5699, 5866, 2160, 5672, 9281, 10570, 18266, 18269, 18272, 18253, 18252, 2]
// Exports: default

// Module 18264 (WaterwheelsDiscoverCard)
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl6 from "intl" /* 1112 */;
import ImageProxyUtils from "ImageProxyUtils" /* 2160 */;
import _modDef2711 from "module_2711" /* 2711 */;
import GuildRecordUtils from "GuildRecordUtils" /* 5017 */;
import Text_Text from "Text/Text" /* 5672 */;
import LinearGradientDefault from "LinearGradient" /* 5699 */;
import FastImageDefault from "FastImage" /* 5866 */;
import _modDef6827 from "module_6827" /* 6827 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 8895 */;
import entry_data_ErrorBoundary from "entry_data/ErrorBoundary" /* 18252 */;
import DiscoverServerCountsDefault from "DiscoverServerCounts" /* 18266 */;
import WaterwheelsDiscoverGameAddButtonDefault from "WaterwheelsDiscoverGameAddButton" /* 18269 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GameStore from "GameStore" /* 2144 */;
import GuildStore from "GuildStore" /* 5025 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let set;

let StyleSheet;
let c10;
let hasOwnProperty;
let metroRequire;
let obj10;
let obj11;
let obj12;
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
    let joiningGuildIds;
    server = server.server;
    let flag = server.fullWidth;
    const variant = server.variant;
    if (flag === undefined) {
      flag = false;
    }
    let flag2 = server.grow;
    if (flag2 === undefined) {
      flag2 = false;
    }
    ({ joiningGuildIds, onAction: importDefault } = server);
    let stateFromStores;
    let flag3;
    if (joiningGuildIds != null) {
      flag3 = joiningGuildIds.has(server.guildId);
    }
    if (flag3 == null) {
      flag3 = false;
    }
    const guildId = server.guildId;
    let tmp = server;
    let obj = server(flag3[10]);
    const items = [GuildStore];
    const items1 = [guildId];
    stateFromStores = obj.useStateFromStores(items, () => {
      const obj = server(flag3[11]);
      return obj.selectDiscoverServerAction(guild.getGuild(guildId));
    }, items1);
    const tmp4 = stateFromStores === server(flag3[12]).WaterwheelsActionType.OPEN_GUILD;
    const intl = server(flag3[13]).intl;
    const string = intl.string;
    const t = server(flag3[13]).t;
    const stringResult = string(tmp4 ? t["HO/oXl"] : t.VJlc0S);
    const intl2 = tmp(tmp2[13]).intl;
    const formatToPlainString = intl2.formatToPlainString;
    const tmp6 = require("module_2711");
    let obj2 = { guild: server.name };
    let str = "sm";
    const formatToPlainStringResult = formatToPlainString(tmp4 ? tmp6.qGeMEE : tmp6.NOfX8z, obj2);
    const Button = tmp(tmp2[15]).Button;
    const tmp8 = closure_10;
    if (flag) {
      str = "lg";
    }
    const obj3 = {
      size: str,
      variant,
      grow: flag2,
      text: stringResult,
      accessibilityLabel: formatToPlainStringResult,
      loading: flag3,
      disabled: flag3,
      onPress: function handlePress() {
        let obj2;
        const tmp = flag3;
        if (!tmp) {
          const obj = { type: stateFromStores, value: obj2 };
          obj2 = { guild_id: server.guildId };
          importDefault(obj, "button");
        }
      }
    };
    return tmp8(Button, obj3);
  }
}
function CardArt(arg0) {
  let obj2;
  let obj3;
  let obj4;
  let obj5;
  let server;
  let tmp5;
  let tmp7;
  let tmp8;
  let tmp9;
  let uri;
  ({ uri, server } = arg0);
  if (server === undefined) {
    server = false;
  }
  const tmp = closure_14();
  let tmp3Result = null;
  if (null != uri) {
    const obj = { style: tmp.art, children: authStore(tmp7, obj2) };
    obj2 = { style: tmp.image, maskElement: authStore(tmp8, obj3), children: authStore(tmp5(5866), obj4) };
    obj3 = { colors: ["black", "black", "transparent"], locations: tmp9, style: tmp.image };
    tmp9 = undefined;
    tmp7 = _modDef6827;
    const tmp4 = metroRequire;
    tmp5 = importDefault;
    tmp8 = LinearGradientDefault;
    if (server) {
      tmp9 = closure_13;
    }
    obj4 = { accessible: false, source: obj5, style: tmp.image, resizeMode: "cover" };
    obj5 = { uri };
    tmp3Result = tmp3(tmp4, obj);
  }
  return tmp3Result;
}
function ServerRowCard(server) {
  let c2;
  let intl3;
  let intl4;
  let intl5;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let items9;
  let joiningGuildIds;
  let obj12;
  let onAction;
  let tmp10;
  let tmp27;
  let tmp28;
  server = server.server;
  const onProfileOpen = server.onProfileOpen;
  c2 = undefined;
  ({ joiningGuildIds, onAction } = server);
  const tmp = closure_14();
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
  let sizedImageAssetURL = null;
  _slicedToArray(react.useState(0), 2);
  if (null != server.bannerUrl) {
    sizedImageAssetURL = null;
    if (tmp10 > 0) {
      const obj5 = { size: tmp10 };
      const obj4 = ImageProxyUtils;
      sizedImageAssetURL = obj4.getSizedImageAssetURL(server.bannerUrl, obj5);
    }
  }
  const items = [, , , ];
  ({ name: arr[0], description: arr[1] } = server);
  let formatToPlainStringResult = null;
  if (Number.isFinite(server.members)) {
    formatToPlainStringResult = null;
    if (server.members >= 0) {
      const intl = intl6.intl;
      const obj6 = { count: server.members };
      formatToPlainStringResult = intl.formatToPlainString(intl6.t.zRl6XR, obj6);
    }
  }
  items[2] = formatToPlainStringResult;
  let formatToPlainStringResult1 = null;
  if (Number.isFinite(server.online)) {
    formatToPlainStringResult1 = null;
    if (server.online >= 0) {
      const intl2 = intl6.intl;
      const obj7 = { membersOnline: server.online };
      formatToPlainStringResult1 = intl2.formatToPlainString(intl6.t["LC+S+m"], obj7);
    }
  }
  items[3] = formatToPlainStringResult1;
  const found = items.filter((item) => null != item && "" !== item);
  const obj8 = { style: tmp.row, children: null };
  const obj9 = { style: tmp.header, children: items5 };
  const obj10 = {
    style: tmp.identity,
    accessibilityRole: "button",
    accessibilityLabel: server.name,
    accessibilityHint: intl3.string(_modDef2711.nkweXX),
    onPress() {
      return onProfileOpen(server);
    },
    children: items1
  };
  const joined = found.join(", ");
  intl3 = intl6.intl;
  if (null != server.iconUrl) {
    const obj11 = { accessible: false, source: obj12, style: tmp.icon };
    obj12 = { uri: server.iconUrl };
    tmp28 = authStore(tmp26(5866), obj11);
    tmp27 = authStore;
  } else {
    tmp27 = authStore;
    const obj13 = { style: tmp.icon };
    tmp28 = authStore(tmp22, obj13);
  }
  items1 = [tmp28, ];
  const obj15 = { style: tmp.title, children: items2 };
  items2 = [, ];
  const obj14 = { style: tmp.identityCopy, children: items3 };
  const obj16 = { variant: "body-md/medium", color: "text-default", lineClamp: 1, style: tmp.name, children: server.name };
  items2[0] = tmp27(Text_Text.Text, obj16);
  let tmp27Result = null;
  if (null != result) {
    const obj17 = { guild: result, style: tmp.badge };
    tmp27Result = tmp27(tmp26(9281), obj17);
  }
  items2[1] = tmp27Result;
  items3 = [unpackModuleId(metroRequire, obj15), ];
  const obj18 = { style: tmp.subtitle, children: items4 };
  const obj19 = { size: "custom", style: tmp.subtitleIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const ServerIcon = tmp24(10570).ServerIcon;
  items4 = [tmp27(ServerIcon, obj19), ];
  const obj20 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: intl4.string(_modDef2711.xDj1c6) };
  const Text = tmp24(5672).Text;
  intl4 = tmp24(1112).intl;
  items4[1] = tmp27(Text, obj20);
  items3[1] = unpackModuleId(metroRequire, obj18);
  items1[1] = unpackModuleId(metroRequire, obj14);
  items5 = [unpackModuleId(hasOwnProperty, obj10), tmp27(ServerActionButton, { server, variant: "primary", joiningGuildIds, onAction })];
  const items6 = [unpackModuleId(metroRequire, obj9), ];
  const obj21 = {
    style: tmp.card,
    accessibilityRole: "button",
    accessibilityLabel: joined,
    accessibilityHint: intl5.string(_modDef2711.nkweXX),
    onPress() {
      return onProfileOpen(server);
    },
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout.width);
    },
    children: null
  };
  intl5 = tmp24(1112).intl;
  if (null != server.bannerUrl) {
    let tmp27Result3;
    if (null == sizedImageAssetURL) {
      const obj22 = { style: tmp.art };
      tmp27Result3 = tmp27(tmp22, obj22);
    }
    const items7 = [tmp27Result3, ];
    const items8 = [tmp.body, ];
    const obj23 = { style: items8, children: items9 };
    const tmp32 = null != server.bannerUrl && tmp.serverOverlap;
    items8[1] = tmp32;
    let tmp27Result4 = null;
    if (null != server.description) {
      tmp27Result4 = null;
      if ("" !== server.description) {
        const obj24 = { variant: "body-sm/normal", color: "text-default", lineClamp: 3, children: server.description };
        tmp27Result4 = tmp27(tmp24(5672).Text, obj24);
      }
    }
    items9 = [tmp27Result4, ];
    const obj25 = { members: null, online: null };
    ({ members: obj26.members, online: obj26.online } = server);
    items9[1] = tmp27(DiscoverServerCountsDefault, obj25);
    items7[1] = unpackModuleId(metroRequire, obj23);
    obj21.children = items7;
    items6[1] = unpackModuleId(hasOwnProperty, obj21);
    obj8.children = items6;
    return unpackModuleId(metroRequire, obj8);
  }
  tmp27Result3 = tmp27(CardArt, { uri: sizedImageAssetURL, server: true });
}
function GameCard(game) {
  let gameReason;
  let intl;
  let items3;
  let items4;
  let items5;
  let items6;
  let items7;
  let obj13;
  let obj16;
  let obj6;
  let tmp11;
  let tmp11Result4;
  let tmp12;
  game = game.game;
  ({ gameReason, onAction: importDefault } = game);
  const tmp = closure_14();
  let obj = game(504);
  const items = [GameStore];
  const items1 = [game.gameId];
  const stateFromStores = obj.useStateFromStores(items, () => GameStore.getGame(game.gameId), items1);
  let iconURL;
  if (stateFromStores != null) {
    iconURL = stateFromStores.getIconURL(PX_40);
  }
  let description = null;
  if (game.description !== gameReason) {
    description = game.description;
  }
  function openGame() {
    let obj2;
    const obj = { type: WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME, value: obj2 };
    obj2 = { game_id: game.gameId };
    return importDefault(obj, "identity");
  }
  const items2 = [game.name, description];
  const found = items2.filter((item) => null != item);
  const heroUrl = game.heroUrl;
  let obj2 = { style: tmp.row, children: items6 };
  const obj3 = { style: tmp.header, children: items5 };
  const obj4 = { style: tmp.identity, accessibilityRole: "button", accessibilityLabel: game.name, onPress: openGame, children: items3 };
  const joined = found.join(", ");
  if (null != iconURL) {
    const obj5 = { accessible: false, source: obj6, style: tmp.icon };
    obj6 = { uri: iconURL };
    tmp12 = closure_10(FastImageDefault, obj5);
    tmp11 = closure_10;
  } else {
    tmp11 = closure_10;
    const obj7 = { style: tmp.icon };
    tmp12 = closure_10(tmp9, obj7);
  }
  items3 = [tmp12, ];
  const obj8 = { style: tmp.identityCopy, children: items4 };
  items4 = [, ];
  const obj9 = { variant: "body-md/medium", color: "text-default", lineClamp: 1, style: tmp.name, children: game.name };
  items4[0] = tmp11(game(5672).Text, obj9);
  let tmp11Result = null;
  if (null != gameReason) {
    tmp11Result = null;
    if ("" !== gameReason) {
      const obj10 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: gameReason };
      tmp11Result = tmp11(tmp2(5672).Text, obj10);
    }
  }
  items4[1] = tmp11Result;
  items3[1] = closure_11(closure_6, obj8);
  items5 = [closure_11(closure_5, obj4), ];
  const obj11 = { gameId: game.gameId, gameName: game.name };
  items5[1] = tmp11(WaterwheelsDiscoverGameAddButtonDefault, obj11);
  items6 = [closure_11(closure_6, obj3), ];
  if (null != heroUrl) {
    const obj12 = { style: tmp.card, children: closure_11(closure_5, obj13) };
    obj13 = { accessibilityRole: "button", accessibilityLabel: joined, accessibilityHint: intl.string(_modDef2711.xH6QTw), onPress: openGame, children: items7 };
    intl = tmp2(1112).intl;
    const obj14 = { uri: heroUrl };
    items7 = [tmp11(CardArt, obj14), ];
    let tmp11Result3 = null;
    if (null != description) {
      const items8 = [tmp.body, ];
      const tmp20 = null != heroUrl && tmp.overlap;
      items8[1] = tmp20;
      const obj15 = { style: items8, children: tmp11(game(5672).Text, obj16) };
      obj16 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 3, children: description };
      tmp11Result3 = tmp11(tmp9, obj15);
    }
    items7[1] = tmp11Result3;
    tmp11Result4 = tmp11(tmp9, obj12);
  } else {
    tmp11Result4 = null;
  }
  items6[1] = tmp11Result4;
  return closure_11(closure_6, obj2);
}
function WaterwheelsDiscoverCardContent(entry) {
  let obj5;
  let obj6;
  let provider;
  let tmp13;
  entry = entry.entry;
  const onProfileOpen = entry.onProfileOpen;
  const onConnectionOpen = entry.onConnectionOpen;
  let onAction;
  let iter;
  const joiningGuildIds = entry.joiningGuildIds;
  let tmp = closure_14();
  const card = entry.card;
  const items = [entry, onAction];
  onAction = onAction.useCallback((arg0, arg1) => onAction(entry, arg0, arg1), items);
  const items1 = [entry, onProfileOpen];
  const type = card.layout.type;
  if ("game_card" === type) {
    const obj2 = { game: card.layout.card, gameReason: card.layout.reason, onAction };
    return closure_10(GameCard, obj2);
  } else if ("server_row" === type) {
    const obj3 = { server: card.layout, joiningGuildIds, onAction, onProfileOpen: tmp3 };
    return closure_10(ServerRowCard, obj3);
  } else if ("post" === type) {
    if ("connection" === card.type) {
      const actions = card.actions;
      iter = actions.find((type) => type.type === entry(onProfileOpen[12]).WaterwheelsActionType.OPEN_CONNECTION);
      const obj4 = { style: tmp.row, children: closure_10(tmp13, obj5) };
      obj5 = {
        post: card.layout,
        provider,
        onPress() {
              let provider;
              const tmp = onConnectionOpen;
              const tmp2 = entry;
              if (iter != null) {
                provider = iter.value.provider;
              }
              return tmp(tmp2, provider);
            }
      };
      provider = undefined;
      const tmp10 = closure_6;
      tmp13 = onAction(onProfileOpen[25]);
      if (iter != null) {
        provider = iter.value.provider;
      }
      return closure_10(tmp10, obj4);
    } else {
      const obj = { style: tmp.row, children: closure_10(onAction(onProfileOpen[26]), obj6) };
      obj6 = {
        post: card.layout,
        discoverSectionLabel: true,
        action: card.actions[0],
        onAction(arg0) {
              return callback(arg0, "button");
            }
      };
      return closure_10(closure_6, obj);
    }
  } else if ("carousel" === type) {
    return null;
  }
}
({ Pressable: hasOwnProperty, View: metroRequire, StyleSheet } = react_native);
const GuildFeatures = Constants.GuildFeatures;
({ jsx: c10, jsxs: unpackModuleId } = Fragment);
const sum = nativeDefault.space.PX_128 + nativeDefault.space.PX_12;
const PX_40 = nativeDefault.space.PX_40;
let closure_13 = [0, 0.7, 1];
let createStyles = createStyles_mod;
let obj = { row: obj2, header: obj3, identity: obj4, identityCopy: obj5, subtitle: obj6, subtitleIcon: size, title: obj7, name: { flexShrink: 1 }, icon: size1, badge: size2, card: obj8, art: { height: sum, width: "100%" }, image: obj9, body: obj10, overlap: obj11, serverOverlap: obj12 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj4 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj5 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj6 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size = { width: nativeDefault.space.PX_12, height: nativeDefault.space.PX_12 };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size1 = { width: PX_40, height: PX_40, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
size2 = { width: nativeDefault.space.PX_16, height: nativeDefault.space.PX_16, marginRight: 0 };
obj8 = { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, overflow: "hidden" };
obj9 = {};
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj10 = { padding: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 };
obj11 = { marginTop: -nativeDefault.space.PX_32 };
obj12 = { marginTop: -nativeDefault.space.PX_12 };
let closure_14 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverCard.tsx");

export default function WaterwheelsDiscoverCard(entry) {
  let obj2;
  const obj = { fallback: null, children: authStore(WaterwheelsDiscoverCardContent, obj2) };
  obj2 = {};
  const ErrorBoundary = entry_data_ErrorBoundary.ErrorBoundary;
  const merged = Object.assign(entry);
  return authStore(ErrorBoundary, obj, entry.entry.key);
};
export { ServerActionButton };
