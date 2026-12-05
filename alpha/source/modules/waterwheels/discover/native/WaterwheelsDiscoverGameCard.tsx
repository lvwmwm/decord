// Module ID: 18334
// Function ID: 18335
// Name: WaterwheelsDiscoverGameCard
// Dependencies: [32, 19, 17, 2145, 21, 8767, 9543, 7310, 9386, 9545, 9547, 9376, 5218, 575, 9550, 9574, 9577, 1113, 2712, 5930, 1416, 10637, 5736, 5774, 504, 2161, 18335, 5727, 9397, 8953, 7890, 18336, 5763, 671, 9401, 2]
// Exports: default

// Module 18334 (WaterwheelsDiscoverGameCard)
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import _modDef2712 from "module_2712" /* 2712 */;
import LinearGradientDefault from "LinearGradient" /* 5763 */;
import FastImageDefault from "FastImage" /* 5930 */;
import MobilePhoneIcon from "MobilePhoneIcon" /* 7310 */;
import PlatformType from "PlatformType" /* 8767 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 8953 */;
import RobloxNeutralIcon from "RobloxNeutralIcon" /* 9376 */;
import XboxNeutralIcon from "XboxNeutralIcon" /* 9386 */;
import GameProfileRankPillDefault from "GameProfileRankPill" /* 9401 */;
import ScreenIcon from "ScreenIcon" /* 9543 */;
import PlaystationNeutralIcon from "PlaystationNeutralIcon" /* 9545 */;
import NintendoSwitchNeutralIcon from "NintendoSwitchNeutralIcon" /* 9547 */;
import useGameProfilePlatforms from "useGameProfilePlatforms" /* 9550 */;
import ServerIcon2 from "ServerIcon" /* 10637 */;
import useCoverColorDefault from "useCoverColor" /* 18335 */;
import WaterwheelsDiscoverGameAddButtonDefault from "WaterwheelsDiscoverGameAddButton" /* 18336 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GameStore from "GameStore" /* 2145 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const useGameProfilePlatformsDefault = useGameProfilePlatforms;
let _require, dependencyMap;

let StyleSheet;
let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let rect;
let rect1;
let size;
let size1;
let size2;
let size3;
function GamePlatforms(profile) {
  profile = profile.profile;
  let tmp = closure_11();
  const platform = tmp;
  const arr = useGameProfilePlatformsDefault(profile);
  obj = {
    style: tmp.meta,
    children: arr.map((item) => {
      let obj2;
      obj = { size: "custom", style: platform.platform, color: nativeDefault.colors.ICON_MUTED, accessibilityLabel: obj2.getGameProfilePlatformText(item) };
      const tmp = obj[item];
      obj2 = useGameProfilePlatforms;
      return metroImportAll(tmp, obj, item);
    })
  };
  return closure_8(closure_6, obj);
}
function GameMeta(arg0) {
  let closure_0;
  let closure_2;
  let data;
  let first;
  let gameId;
  let isLoading;
  let items1;
  let profile;
  let substr;
  ({ gameId, profile } = arg0);
  gameId = undefined;
  dependencyMap = undefined;
  const tmp = closure_11();
  _require = tmp;
  ({ data, isLoading } = gameId(9574)(gameId));
  const tmp4 = gameId(9574)(gameId);
  const filteredGuilds = gameId(9577)(gameId, data).filteredGuilds;
  let num;
  if (profile != null) {
    const communityGuildIds = profile.communityGuildIds;
    if (communityGuildIds != null) {
      num = communityGuildIds.length;
    }
  }
  if (num == null) {
    num = 0;
  }
  let tmp5 = null;
  if (num > 0) {
    tmp5 = gameId;
  }
  gameId = tmp5;
  [first, dependencyMap] = react.useState(null);
  const items = [tmp5];
  const effect = react.useEffect(() => {
    closure_2(gameId);
  }, items);
  if (null == data) {
    let obj2 = { style: tmp.meta };
    return closure_8(closure_6, obj2);
  }
  if (filteredGuilds.length < 3) {
    let tmp16 = null;
    if (null != profile) {
      let obj3 = { profile };
      tmp16 = closure_8(GamePlatforms, obj3);
    }
    return tmp16;
  } else {
    let formatToPlainStringResult;
    let tmp11;
    const _Math = Math;
    const _Math2 = Math;
    if (filteredGuilds.length < 10) {
      let tmp12 = _require;
      const intl2 = require("intl").intl;
      let obj4 = { count: filteredGuilds.length };
      formatToPlainStringResult = intl2.formatToPlainString(tmp2(2712)["3UaWuf"], obj4);
      tmp11 = _require;
    } else {
      const intl = require("intl").intl;
      obj = { count: tmp22 };
      formatToPlainStringResult = intl.formatToPlainString(tmp2(2712).CRxf9v, obj);
      tmp11 = _require;
    }
    let obj5 = { style: tmp.meta, children: items1 };
    let obj6 = {
      style: tmp.pile,
      children: substr.map((icon, index) => {
          let obj2;
          let obj4;
          let obj5;
          let obj6;
          let tmpResult;
          let communityOverlap;
          if (index > 0) {
            communityOverlap = closure_0.communityOverlap;
          }
          obj = { style: communityOverlap, children: metroImportAll(metroRequire, obj2) };
          obj2 = { style: closure_0.community, children: tmpResult };
          if (null != icon.icon) {
            const obj3 = { accessible: false, source: obj4, style: tmp5.image };
            obj4 = { uri: obj6.getGuildIconURL(obj5) };
            obj5 = { id: null, icon: null, size: 32 };
            ({ id: obj7.id, icon: obj7.icon } = icon);
            const tmp12 = FastImageDefault;
            obj6 = AvatarUtilsDefault;
            tmpResult = tmp(tmp12, obj3);
          } else {
            const obj12 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED, accessible: false };
            const ServerIcon = ServerIcon2.ServerIcon;
            tmpResult = tmp(ServerIcon, obj12);
          }
          return metroImportAll(metroRequire, obj, icon.id);
        })
    };
    substr = filteredGuilds.slice(0, 3);
    items1 = [closure_8(closure_6, obj6), ];
    const obj7 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: formatToPlainStringResult };
    items1[1] = closure_8(tmp11(5736).Text, obj7);
    return closure_9(closure_6, obj5);
  }
}
let _slicedToArray = _slicedToArray_mod;
({ Pressable: hasOwnProperty, StyleSheet, View: metroRequire } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let obj = { mobile: MobilePhoneIcon.MobilePhoneIcon };
obj[PlatformType.PlatformType.DESKTOP] = ScreenIcon.ScreenIcon;
obj[PlatformType.PlatformType.XBOX] = XboxNeutralIcon.XboxNeutralIcon;
obj[PlatformType.PlatformType.PLAYSTATION] = PlaystationNeutralIcon.PlaystationNeutralIcon;
obj[PlatformType.PlatformType.NINTENDO] = NintendoSwitchNeutralIcon.NintendoSwitchNeutralIcon;
obj[PlatformType.PlatformType.ROBLOX] = RobloxNeutralIcon.RobloxNeutralIcon;
let createStyles = createStyles_mod;
let obj2 = { row: obj3, header: obj4, identity: obj5, identityCopy: obj6, subtitle: obj7, subtitleIcon: size, name: { flexShrink: 1 }, icon: size1, shadow: obj8, card: obj9, art: { height: 140, width: "100%" }, image: obj10, body: rect, coverShadow: size2, cover: { width: 70, height: 100, borderRadius: 7, overflow: "hidden", alignItems: "center", justifyContent: "center" }, coverBorder: obj11, copy: obj12, text: obj13, meta: obj14, pile: { flexDirection: "row", alignItems: "center" }, community: size3, communityOverlap: obj15, platform: { width: 16, height: 16 }, rank: rect1 };
obj3 = { paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj5 = { flex: 1, minWidth: 0, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
obj6 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_4 };
obj7 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size = { width: nativeDefault.space.PX_12, height: nativeDefault.space.PX_12 };
size1 = { width: 40, height: 40, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj8 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
const merged = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
obj9 = { borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, overflow: "hidden" };
obj10 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
rect = { paddingHorizontal: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_12, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, position: "absolute", bottom: 0, left: 0, right: 0 };
size2 = { width: 70, height: 100, borderRadius: 7, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
const merged2 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj11 = { borderRadius: 7, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED };
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
obj12 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_12 };
obj13 = { gap: nativeDefault.space.PX_4 / 2 };
obj14 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: 16 };
size3 = { width: 16, height: 16, borderRadius: 5.4, alignItems: "center", justifyContent: "center", overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj15 = { marginLeft: -nativeDefault.space.PX_4 - 2, marginRight: -2, marginVertical: -2, borderWidth: 2, borderRadius: 7.4, borderColor: nativeDefault.colors.BACKGROUND_BASE_LOW, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
rect1 = { position: "absolute", top: nativeDefault.space.PX_12, left: nativeDefault.space.PX_12 };
let closure_11 = createStyles(obj2);
size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameCard.tsx");

export default function WaterwheelsDiscoverGameCard(game) {
  let _undefined;
  let attribution;
  let c3;
  let formatToPlainStringResult;
  let gameReason;
  let intl4;
  let items10;
  let items12;
  let items14;
  let items15;
  let items16;
  let items17;
  let items18;
  let items19;
  let items20;
  let items5;
  let items6;
  let items7;
  let items8;
  let items9;
  let obj11;
  let obj20;
  let obj23;
  let obj26;
  let obj29;
  let obj31;
  let tmp3;
  let tmp36;
  let tmp36Result6;
  let tmp37;
  game = game.game;
  ({ gameReason, attribution, onAction: importDefault, onAdded: dependencyMap } = game);
  _slicedToArray = undefined;
  let gameId1;
  const tmp = closure_11();
  [tmp3, c3] = gameId1.useState(0);
  _slicedToArray(gameId1.useState(0), 2);
  obj = game(5774);
  const scaledTextLineHeight = obj.useScaledTextLineHeight("body-sm/normal");
  let obj2 = game(5774);
  const scaledTextLineHeight1 = obj2.useScaledTextLineHeight("body-xs/medium");
  const result = 2 * Math.max(0, scaledTextLineHeight - 18);
  const result1 = 2 * Math.max(0, scaledTextLineHeight1 - 16);
  const items = [GameStore];
  const items1 = [game.gameId];
  const obj3 = game(504);
  const stateFromStores = obj3.useStateFromStores(items, () => GameStore.getGame(game.gameId), items1);
  gameId1 = undefined;
  const tmp10 = GameStore;
  if (attribution != null) {
    gameId1 = attribution.gameId;
  }
  const items2 = [tmp10];
  const items3 = [gameId1];
  const tmp4Result = game(504);
  const stateFromStores1 = tmp4Result.useStateFromStores(items2, () => {
    game = null;
    if (null != gameId1) {
      game = GameStore.getGame(tmp);
    }
    return game;
  }, items3);
  let coverUrl = game.coverUrl;
  if (coverUrl == null) {
    let coverURL;
    if (stateFromStores != null) {
      coverURL = stateFromStores.getCoverURL(70);
    }
    coverUrl = coverURL;
  }
  if (coverUrl == null) {
    coverUrl = null;
  }
  let sizedImageAssetURL = null;
  if (null != coverUrl) {
    const tmp4Result5 = game(2161);
    sizedImageAssetURL = tmp4Result5.getSizedImageAssetURL(coverUrl, { size: 70 });
  }
  let heroUrl = game.heroUrl;
  if (heroUrl == null) {
    let bannerURL;
    if (stateFromStores != null) {
      bannerURL = stateFromStores.getBannerURL(tmp3);
    }
    heroUrl = bannerURL;
  }
  if (heroUrl == null) {
    let screenshotURL;
    if (stateFromStores != null) {
      screenshotURL = stateFromStores.getScreenshotURL(0, tmp3);
    }
    heroUrl = screenshotURL;
  }
  if (heroUrl == null) {
    heroUrl = null;
  }
  let tmp21 = null;
  const gameId = game.gameId;
  const tmp20 = useCoverColorDefault;
  if (null == heroUrl) {
    tmp21 = sizedImageAssetURL;
  }
  let tmp20Result = tmp20(gameId, tmp21);
  const tmp4Result6 = game(5727);
  const token = tmp4Result6.useToken(tmp19(575).colors.BACKGROUND_BASE_LOW);
  let sizedImageAssetURL1 = null;
  const tmp4Result7 = game(5727);
  const token1 = tmp4Result7.useToken(tmp19(575).colors.BACKGROUND_MOD_SUBTLE);
  if (null != heroUrl) {
    sizedImageAssetURL1 = null;
    if (tmp3 > 0) {
      const obj4 = { size: tmp3 };
      const tmp4Result8 = game(2161);
      sizedImageAssetURL1 = tmp4Result8.getSizedImageAssetURL(heroUrl, obj4);
    }
  }
  let iconURL;
  if (stateFromStores != null) {
    iconURL = stateFromStores.getIconURL(40);
  }
  if (null != stateFromStores1) {
    const intl2 = tmp4(1113).intl;
    const obj5 = { game: stateFromStores1.name };
    formatToPlainStringResult = intl2.formatToPlainString(tmp19(2712)["J+/jOw"], obj5);
  } else {
    const intl = tmp4(1113).intl;
    formatToPlainStringResult = intl.string(tmp19(2712)["2q/u2J"]);
  }
  let description = null;
  if (game.description !== gameReason) {
    description = game.description;
  }
  let joined;
  if (stateFromStores != null) {
    const genres = stateFromStores.genres;
    const mapped = genres.map(tmp4(9397).getGenreText);
    joined = mapped.join(", ");
  }
  let isIntegerResult = null != game.l30Rank;
  if (isIntegerResult) {
    const _Number = Number;
    isIntegerResult = Number.isInteger(game.l30Rank);
  }
  if (isIntegerResult) {
    isIntegerResult = game.l30Rank > 0;
  }
  let formatToPlainStringResult1 = null;
  if (isIntegerResult) {
    const intl3 = tmp4(1113).intl;
    const obj6 = { rank: game.l30Rank };
    formatToPlainStringResult1 = intl3.formatToPlainString(tmp19(2712).mnK52O, obj6);
  }
  function openGame() {
    let obj2;
    obj = { type: WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME, value: obj2 };
    obj2 = { game_id: game.gameId };
    importDefault(obj, "identity");
  }
  const items4 = [game.name, description, gameReason, joined, formatToPlainStringResult1];
  const found = items4.filter((item) => null != item && "" !== item);
  const obj7 = { style: tmp.row, children: items10 };
  const obj8 = { style: tmp.header, children: items9 };
  const obj9 = { style: tmp.identity, accessibilityRole: "button", accessibilityLabel: items5.join(", "), onPress: openGame, children: items6 };
  items5 = [game.name, formatToPlainStringResult];
  const joined1 = found.join(", ");
  if (null != iconURL) {
    const obj10 = { accessible: false, source: obj11, style: tmp.icon };
    obj11 = { uri: iconURL };
    tmp37 = closure_8(tmp19(5930), obj10);
    tmp36 = closure_8;
  } else {
    tmp36 = closure_8;
    const obj12 = { style: tmp.icon };
    tmp37 = closure_8(tmp34, obj12);
  }
  items6 = [tmp37, ];
  const obj13 = { style: tmp.identityCopy, children: items7 };
  items7 = [, ];
  const obj14 = { variant: "body-md/medium", color: "text-default", lineClamp: 1, style: tmp.name, children: game.name };
  items7[0] = tmp36(game(5736).Text, obj14);
  const obj15 = { style: tmp.subtitle, children: items8 };
  const obj16 = { size: "custom", style: tmp.subtitleIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const GameControllerIcon = tmp4(7890).GameControllerIcon;
  items8 = [tmp36(GameControllerIcon, obj16), ];
  const obj17 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: formatToPlainStringResult };
  items8[1] = tmp36(game(5736).Text, obj17);
  items7[1] = closure_9(closure_6, obj15);
  items6[1] = closure_9(closure_6, obj13);
  items9 = [closure_9(closure_5, obj9), ];
  const obj18 = {
    gameId: game.gameId,
    gameName: game.name,
    onAdded() {
      return dependencyMap(game.gameId);
    }
  };
  items9[1] = tmp36(WaterwheelsDiscoverGameAddButtonDefault, obj18);
  items10 = [closure_9(closure_6, obj8), ];
  const items11 = [tmp.card, ];
  let num3 = 192;
  const obj19 = { style: tmp.shadow, children: closure_9(closure_5, obj20) };
  if (isIntegerResult) {
    num3 = 200;
  }
  items11[1] = { height: num3 + (result + result1) };
  obj20 = {
    style: items11,
    accessibilityRole: "button",
    accessibilityLabel: joined1,
    accessibilityHint: intl4.string(_modDef2712.xH6QTw),
    onPress: openGame,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout.width);
    },
    children: items16
  };
  intl4 = tmp4(1113).intl;
  let tmp36Result = null;
  const obj21 = { style: tmp.art, children: items12 };
  if (null != sizedImageAssetURL1) {
    const obj22 = { accessible: false, source: obj23, style: tmp.image, resizeMode: "cover" };
    obj23 = { uri: sizedImageAssetURL1 };
    tmp36Result = tmp36(tmp19(5930), obj22);
  }
  items12 = [tmp36Result, ];
  const tmp19Result = LinearGradientDefault;
  if (null != sizedImageAssetURL1) {
    const items13 = [, , ];
    const obj32 = _modDef671(token);
    const alphaResult = obj32.alpha(0);
    items13[0] = alphaResult.hex();
    const obj34 = _modDef671(token);
    const alphaResult1 = obj34.alpha(0.9);
    items13[1] = alphaResult1.hex();
    items13[2] = token;
    items14 = items13;
  } else {
    if (tmp20Result == null) {
      tmp20Result = token1;
    }
    items14 = [tmp20Result, token];
  }
  const obj24 = { colors: items14, locations: items15, style: tmp.image };
  items15 = undefined;
  if (null != sizedImageAssetURL1) {
    items15 = [0.17857, 0.65714, 0.97143];
  }
  items12[1] = tmp36(tmp19Result, obj24);
  items16 = [closure_9(closure_6, obj21), , ];
  let tmp36Result5 = null;
  if (isIntegerResult) {
    tmp36Result5 = null;
    if (null != game.l30Rank) {
      const obj25 = { style: tmp.rank, children: tmp36(GameProfileRankPillDefault, obj26) };
      obj26 = { rank: game.l30Rank, compact: true };
      tmp36Result5 = tmp36(tmp34, obj25);
    }
  }
  items16[1] = tmp36Result5;
  const obj27 = { style: tmp.body, children: items18 };
  const obj28 = { style: tmp.coverShadow, children: closure_9(closure_6, obj29) };
  obj29 = { style: tmp.cover, children: items17 };
  if (null != sizedImageAssetURL) {
    const obj30 = { accessible: false, source: obj31, style: tmp.image, resizeMode: "cover" };
    obj31 = { uri: sizedImageAssetURL };
    tmp36Result6 = tmp36(tmp19(5930), obj30);
  } else {
    const obj33 = { size: "md", color: nativeDefault.colors.ICON_MUTED, accessible: false };
    const GameControllerIcon2 = tmp4(7890).GameControllerIcon;
    tmp36Result6 = tmp36(GameControllerIcon2, obj33);
  }
  items17 = [tmp36Result6, ];
  const obj35 = { pointerEvents: "none", style: tmp.coverBorder };
  items17[1] = tmp36(closure_6, obj35);
  items18 = [tmp36(closure_6, obj28), ];
  let tmp36Result7 = null;
  const obj36 = { style: tmp.copy, children: items20 };
  const obj37 = { style: tmp.text, children: items19 };
  if (null != description) {
    const obj38 = { variant: "body-sm/normal", color: "text-default", lineClamp: 2, children: description };
    tmp36Result7 = tmp36(tmp4(5736).Text, obj38);
  }
  items19 = [tmp36Result7, ];
  let tmp36Result8 = null;
  if (null != joined) {
    tmp36Result8 = null;
    if ("" !== joined) {
      const obj39 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: joined };
      tmp36Result8 = tmp36(tmp4(5736).Text, obj39);
    }
  }
  items19[1] = tmp36Result8;
  items20 = [closure_9(closure_6, obj37), ];
  const obj40 = { gameId: game.gameId, profile: stateFromStores };
  items20[1] = tmp36(GameMeta, obj40);
  items18[1] = closure_9(closure_6, obj36);
  items16[2] = closure_9(closure_6, obj27);
  items10[1] = tmp36(closure_6, obj19);
  return closure_9(closure_6, obj7);
};
