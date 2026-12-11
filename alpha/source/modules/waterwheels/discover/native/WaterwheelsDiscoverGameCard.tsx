// Module ID: 18565
// Function ID: 18566
// Name: WaterwheelsDiscoverGameCard
// Dependencies: [32, 19, 17, 2146, 18561, 21, 18563, 8810, 9585, 7340, 9430, 9587, 9589, 9420, 5242, 575, 1381, 9592, 9616, 9619, 1113, 2689, 5958, 1416, 10791, 5762, 504, 2163, 18566, 5753, 9441, 8996, 7919, 18567, 5789, 671, 9445, 2]
// Exports: default

// Module 18565 (WaterwheelsDiscoverGameCard)
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import _modDef2689 from "module_2689" /* 2689 */;
import LinearGradientDefault from "LinearGradient" /* 5789 */;
import FastImageDefault from "FastImage" /* 5958 */;
import MobilePhoneIcon from "MobilePhoneIcon" /* 7340 */;
import PlatformType from "PlatformType" /* 8810 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 8996 */;
import RobloxNeutralIcon from "RobloxNeutralIcon" /* 9420 */;
import XboxNeutralIcon from "XboxNeutralIcon" /* 9430 */;
import GameProfileRankPillDefault from "GameProfileRankPill" /* 9445 */;
import ScreenIcon from "ScreenIcon" /* 9585 */;
import PlaystationNeutralIcon from "PlaystationNeutralIcon" /* 9587 */;
import NintendoSwitchNeutralIcon from "NintendoSwitchNeutralIcon" /* 9589 */;
import useGameProfilePlatforms from "useGameProfilePlatforms" /* 9592 */;
import ServerIcon2 from "ServerIcon" /* 10791 */;
import WaterwheelsDiscoverArtConstants from "WaterwheelsDiscoverArtConstants" /* 18561 */;
import useCoverColorDefault from "useCoverColor" /* 18566 */;
import WaterwheelsDiscoverGameAddButtonDefault from "WaterwheelsDiscoverGameAddButton" /* 18567 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GameStore from "GameStore" /* 2146 */;
import Fragment from "Fragment" /* 21 */;
import DiscoverShortWindowLayout from "DiscoverShortWindowLayout" /* 18563 */;
import createStyles_mod from "createStyles" /* 5242 */;
import PlatformUtils_mod from "PlatformUtils" /* 1381 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const useGameProfilePlatformsDefault = useGameProfilePlatforms;
let _require, dependencyMap;

let DISCOVER_ART_HEIGHT;
let DISCOVER_SHORT_WINDOW_ART_HEIGHT;
let PixelRatio;
let Platform;
let StyleSheet;
let c10;
let c9;
let hasOwnProperty;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj16;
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
  let tmp = closure_14();
  const platform = tmp;
  const arr = useGameProfilePlatformsDefault(profile);
  obj = {
    style: tmp.meta,
    children: arr.map((item) => {
      let obj2;
      obj = { size: "custom", style: platform.platform, color: nativeDefault.colors.ICON_MUTED, accessibilityLabel: obj2.getGameProfilePlatformText(item) };
      const tmp = obj[item];
      obj2 = useGameProfilePlatforms;
      return React4(tmp, obj, item);
    })
  };
  return closure_9(closure_6, obj);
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
  const tmp = closure_14();
  _require = tmp;
  ({ data, isLoading } = gameId(9616)(gameId));
  const tmp4 = gameId(9616)(gameId);
  const filteredGuilds = gameId(9619)(gameId, data).filteredGuilds;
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
    return closure_9(closure_6, obj2);
  }
  if (filteredGuilds.length < 3) {
    let tmp16 = null;
    if (null != profile) {
      let obj3 = { profile };
      tmp16 = closure_9(GamePlatforms, obj3);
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
      formatToPlainStringResult = intl2.formatToPlainString(tmp2(2689)["3UaWuf"], obj4);
      tmp11 = _require;
    } else {
      const intl = require("intl").intl;
      obj = { count: tmp22 };
      formatToPlainStringResult = intl.formatToPlainString(tmp2(2689).CRxf9v, obj);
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
          obj = { style: communityOverlap, children: React4(metroRequire, obj2) };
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
          return React4(metroRequire, obj, icon.id);
        })
    };
    substr = filteredGuilds.slice(0, 3);
    items1 = [closure_9(closure_6, obj6), ];
    const obj7 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: formatToPlainStringResult };
    items1[1] = closure_9(tmp11(5762).Text, obj7);
    return closure_10(closure_6, obj5);
  }
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ PixelRatio, Platform, Pressable: hasOwnProperty, StyleSheet, View: metroRequire } = react_native);
const MAX_ART_REQUEST_WIDTH = WaterwheelsDiscoverArtConstants.MAX_ART_REQUEST_WIDTH;
({ jsx: c9, jsxs: c10 } = Fragment);
const anchorGradientStopsToBottom = DiscoverShortWindowLayout.anchorGradientStopsToBottom;
let GAME_GRADIENT_STOPS = DiscoverShortWindowLayout.GAME_GRADIENT_STOPS;
let closure_11 = anchorGradientStopsToBottom(GAME_GRADIENT_STOPS, DiscoverShortWindowLayout.DISCOVER_ART_HEIGHT, DiscoverShortWindowLayout.DISCOVER_SHORT_WINDOW_ART_HEIGHT);
let c12 = 100;
let obj = { mobile: MobilePhoneIcon.MobilePhoneIcon };
obj[PlatformType.PlatformType.DESKTOP] = ScreenIcon.ScreenIcon;
obj[PlatformType.PlatformType.XBOX] = XboxNeutralIcon.XboxNeutralIcon;
obj[PlatformType.PlatformType.PLAYSTATION] = PlaystationNeutralIcon.PlaystationNeutralIcon;
obj[PlatformType.PlatformType.NINTENDO] = NintendoSwitchNeutralIcon.NintendoSwitchNeutralIcon;
obj[PlatformType.PlatformType.ROBLOX] = RobloxNeutralIcon.RobloxNeutralIcon;
let createStyles = createStyles_mod;
let obj2 = { row: obj3, header: obj4, identity: obj5, identityCopy: obj6, subtitle: obj7, subtitleIcon: size, name: { flexShrink: 1 }, icon: size1, shadow: obj8, card: obj9, art: { height: DISCOVER_ART_HEIGHT, width: "100%" }, shortArt: { height: DISCOVER_SHORT_WINDOW_ART_HEIGHT }, image: obj10, bannerImage: obj11, body: rect, coverShadow: size2, cover: { width: 70, height: 100, borderRadius: 7, overflow: "hidden", alignItems: "center", justifyContent: "center" }, coverBorder: obj12, copy: obj13, text: obj14, meta: obj15, pile: { flexDirection: "row", alignItems: "center" }, community: size3, communityOverlap: obj16, platform: { width: 16, height: 16 }, rank: rect1 };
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
let PlatformUtils = PlatformUtils_mod;
if (PlatformUtils.isAndroid()) {
  DISCOVER_ART_HEIGHT = PixelRatio.roundToNearestPixel(DiscoverShortWindowLayout.DISCOVER_ART_HEIGHT);
} else {
  DISCOVER_ART_HEIGHT = DiscoverShortWindowLayout.DISCOVER_ART_HEIGHT;
}
PlatformUtils = PlatformUtils_mod;
if (PlatformUtils.isAndroid()) {
  DISCOVER_SHORT_WINDOW_ART_HEIGHT = PixelRatio.roundToNearestPixel(DiscoverShortWindowLayout.DISCOVER_SHORT_WINDOW_ART_HEIGHT);
} else {
  DISCOVER_SHORT_WINDOW_ART_HEIGHT = DiscoverShortWindowLayout.DISCOVER_SHORT_WINDOW_ART_HEIGHT;
}
obj10 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj11 = { bottom: 1 / PixelRatio.get() };
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
rect = { paddingHorizontal: nativeDefault.space.PX_12, paddingBottom: nativeDefault.space.PX_12, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, position: "absolute", bottom: 0, left: 0, right: 0 };
size2 = { width: 70, height: 100, borderRadius: 7, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
const merged3 = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj12 = { borderRadius: 7, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED };
const merged4 = Object.assign(StyleSheet.absoluteFillObject);
obj13 = { flex: 1, minWidth: 0, gap: nativeDefault.space.PX_12 };
obj14 = { gap: nativeDefault.space.PX_4 / 2 };
obj15 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: 16 };
size3 = { width: 16, height: 16, borderRadius: 5.4, alignItems: "center", justifyContent: "center", overflow: "hidden", backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj16 = { marginLeft: -nativeDefault.space.PX_4 - 2, marginRight: -2, marginVertical: -2, borderWidth: 2, borderRadius: 7.4, borderColor: nativeDefault.colors.BACKGROUND_BASE_LOW, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
rect1 = { position: "absolute", top: nativeDefault.space.PX_12, left: nativeDefault.space.PX_12 };
let closure_14 = createStyles(obj2);
size = size_mod;
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameCard.tsx");

export default function WaterwheelsDiscoverGameCard(game) {
  let GAME_GRADIENT_STOPS;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let attribution;
  let c3;
  let c4;
  let c5;
  let formatToPlainStringResult;
  let gameReason;
  let intl4;
  let items10;
  let items13;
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
  let obj10;
  let obj19;
  let obj22;
  let obj25;
  let obj28;
  let obj30;
  let tmp10;
  let tmp50;
  let tmp50Result6;
  let tmp51;
  let tmp56;
  let tmp6;
  let tmp8;
  game = game.game;
  ({ gameReason, attribution, onAction: importDefault, onAdded: dependencyMap } = game);
  _slicedToArray = undefined;
  react = undefined;
  c5 = undefined;
  const tmp = closure_14();
  obj = game(18563);
  const discoverShortWindow = obj.useDiscoverShortWindow();
  [tmp6, c3] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  [tmp8, c4] = react.useState(null);
  _slicedToArray(react.useState(null), 2);
  [tmp10, c5] = react.useState(null);
  _slicedToArray(react.useState(null), 2);
  let obj2 = game(504);
  const items = [GameStore];
  const items1 = [game.gameId];
  const stateFromStores = obj2.useStateFromStores(items, () => GameStore.getGame(game.gameId), items1);
  let gameId1;
  const tmp11 = GameStore;
  if (attribution != null) {
    gameId1 = attribution.gameId;
  }
  const items2 = [tmp11];
  const items3 = [gameId1];
  const tmp2Result = game(504);
  const stateFromStores1 = tmp2Result.useStateFromStores(items2, () => {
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
    const tmp2Result5 = game(2163);
    sizedImageAssetURL = tmp2Result5.getSizedImageAssetURL(coverUrl, { size: 70 });
  }
  const bound = Math.min(tmp6, MAX_ART_REQUEST_WIDTH);
  let heroUrl = game.heroUrl;
  if (heroUrl == null) {
    let bannerURL;
    if (stateFromStores != null) {
      bannerURL = stateFromStores.getBannerURL(bound);
    }
    heroUrl = bannerURL;
  }
  if (heroUrl == null) {
    let screenshotURL;
    if (stateFromStores != null) {
      screenshotURL = stateFromStores.getScreenshotURL(0, bound);
    }
    heroUrl = screenshotURL;
  }
  if (heroUrl == null) {
    heroUrl = null;
  }
  let tmp23 = null;
  const gameId = game.gameId;
  const tmp22 = useCoverColorDefault;
  if (null == heroUrl) {
    tmp23 = sizedImageAssetURL;
  }
  let tmp22Result = tmp22(gameId, tmp23);
  const tmp2Result6 = game(5753);
  const token = tmp2Result6.useToken(tmp21(575).colors.BACKGROUND_BASE_LOW);
  let tmp27 = null != heroUrl;
  const tmp2Result7 = game(5753);
  const token1 = tmp2Result7.useToken(tmp21(575).colors.BACKGROUND_MOD_SUBTLE);
  if (tmp27) {
    tmp27 = tmp6 > 0;
  }
  let tmp28 = null;
  if (tmp27) {
    let sizedImageAssetURL1 = heroUrl;
    if (null != game.heroUrl) {
      const obj3 = { size: bound };
      const tmp2Result8 = game(2163);
      sizedImageAssetURL1 = tmp2Result8.getSizedImageAssetURL(heroUrl, obj3);
    }
    tmp28 = sizedImageAssetURL1;
  }
  if (discoverShortWindow) {
    GAME_GRADIENT_STOPS = closure_11;
  } else {
    GAME_GRADIENT_STOPS = tmp2(18563).GAME_GRADIENT_STOPS;
  }
  let iconURL;
  if (stateFromStores != null) {
    iconURL = stateFromStores.getIconURL(40);
  }
  if (null != stateFromStores1) {
    const intl2 = tmp2(1113).intl;
    const obj4 = { game: stateFromStores1.name };
    formatToPlainStringResult = intl2.formatToPlainString(tmp21(2689)["J+/jOw"], obj4);
  } else {
    const intl = tmp2(1113).intl;
    formatToPlainStringResult = intl.string(tmp21(2689)["2q/u2J"]);
  }
  let description = null;
  if (game.description !== gameReason) {
    description = game.description;
  }
  let joined;
  if (stateFromStores != null) {
    const genres = stateFromStores.genres;
    const mapped = genres.map(tmp2(9441).getGenreText);
    joined = mapped.join(", ");
  }
  let id;
  if (tmp8 != null) {
    id = tmp8.id;
  }
  let num3 = 0;
  if (id === game.gameId) {
    num3 = tmp8.height;
  }
  let isIntegerResult = null != game.l30Rank;
  const bound1 = Math.max(0, num3 - c12);
  const tmp35 = c12;
  if (isIntegerResult) {
    const _Number = Number;
    isIntegerResult = Number.isInteger(game.l30Rank);
  }
  if (isIntegerResult) {
    isIntegerResult = game.l30Rank > 0;
  }
  let num4 = 192;
  if (isIntegerResult) {
    num4 = 200;
  }
  let sum = num4 + bound1;
  let id1;
  if (tmp10 != null) {
    id1 = tmp10.id;
  }
  let num5 = 0;
  if (id1 === game.gameId) {
    num5 = tmp10.height;
  }
  const _Math = Math;
  let num6 = 0;
  const diff = sum - tmp2(18563).DISCOVER_SHORT_WINDOW_ART_DELTA;
  if (isIntegerResult) {
    const sum1 = tmp21(575).space.PX_12 + num5;
    const _Math2 = Math;
    const sum2 = sum1 + tmp21(575).space.PX_8;
    const sum3 = sum2 + Math.max(tmp35, num3);
    num6 = sum3 + tmp21(575).space.PX_12;
  }
  let formatToPlainStringResult1 = null;
  const maxResult = max(diff, num6);
  if (isIntegerResult) {
    const intl3 = tmp2(1113).intl;
    const obj5 = { rank: game.l30Rank };
    formatToPlainStringResult1 = intl3.formatToPlainString(tmp21(2689).mnK52O, obj5);
  }
  function openGame() {
    let obj2;
    obj = { type: WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME, value: obj2 };
    obj2 = { game_id: game.gameId };
    importDefault(obj, "identity");
  }
  const items4 = [game.name, description, gameReason, joined, formatToPlainStringResult1];
  const found = items4.filter((item) => null != item && "" !== item);
  const obj6 = { style: tmp.row, children: items10 };
  const obj7 = { style: tmp.header, children: items9 };
  const obj8 = { style: tmp.identity, accessibilityRole: "button", accessibilityLabel: items5.join(", "), onPress: openGame, children: items6 };
  items5 = [game.name, formatToPlainStringResult];
  const joined1 = found.join(", ");
  if (null != iconURL) {
    const obj9 = { accessible: false, source: obj10, style: tmp.icon };
    obj10 = { uri: iconURL };
    tmp51 = closure_9(tmp21(5958), obj9);
    tmp50 = closure_9;
  } else {
    tmp50 = closure_9;
    const obj11 = { style: tmp.icon };
    tmp51 = closure_9(tmp48, obj11);
  }
  items6 = [tmp51, ];
  const obj12 = { style: tmp.identityCopy, children: items7 };
  items7 = [, ];
  const obj13 = { variant: "body-md/medium", color: "text-default", lineClamp: 1, style: tmp.name, children: game.name };
  items7[0] = tmp50(game(5762).Text, obj13);
  const obj14 = { style: tmp.subtitle, children: items8 };
  const obj15 = { size: "custom", style: tmp.subtitleIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const GameControllerIcon = tmp2(7919).GameControllerIcon;
  items8 = [tmp50(GameControllerIcon, obj15), ];
  const obj16 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: formatToPlainStringResult };
  items8[1] = tmp50(game(5762).Text, obj16);
  items7[1] = closure_10(gameId1, obj14);
  items6[1] = closure_10(gameId1, obj12);
  items9 = [closure_10(c5, obj8), ];
  const obj17 = {
    gameId: game.gameId,
    gameName: game.name,
    onAdded() {
      return dependencyMap(game.gameId);
    }
  };
  items9[1] = tmp50(WaterwheelsDiscoverGameAddButtonDefault, obj17);
  items10 = [closure_10(gameId1, obj7), ];
  const items11 = [tmp.card, ];
  const obj18 = { style: tmp.shadow, children: closure_10(c5, obj19) };
  if (discoverShortWindow) {
    sum = maxResult;
  }
  items11[1] = { height: sum };
  obj19 = {
    style: items11,
    accessibilityRole: "button",
    accessibilityLabel: joined1,
    accessibilityHint: intl4.string(_modDef2689.xH6QTw),
    onPress: openGame,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout.width);
    },
    children: items16
  };
  intl4 = tmp2(1113).intl;
  const items12 = [tmp.art, ];
  const obj20 = { style: items12, children: items13 };
  const tmp53 = discoverShortWindow && tmp.shortArt;
  items12[1] = tmp53;
  let tmp50Result = null;
  if (null != tmp28) {
    const obj21 = { accessible: false, source: obj22, style: tmp.bannerImage, resizeMode: "cover" };
    obj22 = { uri: tmp28 };
    tmp50Result = tmp50(tmp21(5958), obj21);
  }
  items13 = [tmp50Result, ];
  const tmp21Result = LinearGradientDefault;
  if (null != tmp28) {
    const items14 = [, , ];
    const obj31 = _modDef671(token);
    const alphaResult = obj31.alpha(0);
    items14[0] = alphaResult.hex();
    const obj33 = _modDef671(token);
    const alphaResult1 = obj33.alpha(0.9);
    items14[1] = alphaResult1.hex();
    items14[2] = token;
    items15 = items14;
  } else {
    if (tmp22Result == null) {
      tmp22Result = token1;
    }
    items15 = [tmp22Result, token];
  }
  const obj23 = { colors: items15, locations: tmp56, style: tmp.image };
  tmp56 = undefined;
  if (null != tmp28) {
    tmp56 = GAME_GRADIENT_STOPS;
  }
  items13[1] = tmp50(tmp21Result, obj23);
  items16 = [closure_10(gameId1, obj20), , ];
  let tmp50Result5 = null;
  if (isIntegerResult) {
    tmp50Result5 = null;
    if (null != game.l30Rank) {
      const obj24 = {
        style: tmp.rank,
        onLayout(height) {
              obj = { id: game.gameId, height: height.nativeEvent.layout.height };
              return _undefined3(obj);
            },
        children: tmp50(GameProfileRankPillDefault, obj25)
      };
      obj25 = { rank: game.l30Rank, compact: true };
      tmp50Result5 = tmp50(tmp48, obj24, game.gameId);
    }
  }
  items16[1] = tmp50Result5;
  const obj26 = { style: tmp.body, children: items18 };
  const obj27 = { style: tmp.coverShadow, children: closure_10(gameId1, obj28) };
  obj28 = { style: tmp.cover, children: items17 };
  if (null != sizedImageAssetURL) {
    const obj29 = { accessible: false, source: obj30, style: tmp.image, resizeMode: "cover" };
    obj30 = { uri: sizedImageAssetURL };
    tmp50Result6 = tmp50(tmp21(5958), obj29);
  } else {
    const obj32 = { size: "md", color: nativeDefault.colors.ICON_MUTED, accessible: false };
    const GameControllerIcon2 = tmp2(7919).GameControllerIcon;
    tmp50Result6 = tmp50(GameControllerIcon2, obj32);
  }
  items17 = [tmp50Result6, ];
  const obj34 = { pointerEvents: "none", style: tmp.coverBorder };
  items17[1] = tmp50(gameId1, obj34);
  items18 = [tmp50(gameId1, obj27), ];
  let tmp50Result7 = null;
  const obj35 = {
    style: tmp.copy,
    onLayout(height) {
      obj = { id: game.gameId, height: height.nativeEvent.layout.height };
      return _undefined2(obj);
    },
    children: items20
  };
  const obj36 = { style: tmp.text, children: items19 };
  if (null != description) {
    const obj37 = { variant: "body-sm/normal", color: "text-default", lineClamp: 2, children: description };
    tmp50Result7 = tmp50(tmp2(5762).Text, obj37);
  }
  items19 = [tmp50Result7, ];
  let tmp50Result8 = null;
  if (null != joined) {
    tmp50Result8 = null;
    if ("" !== joined) {
      const obj38 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: joined };
      tmp50Result8 = tmp50(tmp2(5762).Text, obj38);
    }
  }
  items19[1] = tmp50Result8;
  items20 = [closure_10(gameId1, obj36), ];
  const obj39 = { gameId: game.gameId, profile: stateFromStores };
  items20[1] = tmp50(GameMeta, obj39);
  items18[1] = closure_10(gameId1, obj35, game.gameId);
  items16[2] = closure_10(gameId1, obj26);
  items10[1] = tmp50(gameId1, obj18);
  return closure_10(gameId1, obj6);
};
