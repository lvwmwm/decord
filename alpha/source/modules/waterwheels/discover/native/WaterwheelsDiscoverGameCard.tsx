// Module ID: 18498
// Function ID: 18499
// Name: WaterwheelsDiscoverGameCard
// Dependencies: [32, 19, 17, 2146, 18495, 21, 8763, 9539, 7301, 9383, 9541, 9543, 9373, 5204, 575, 1381, 9546, 9570, 9573, 1113, 2685, 5921, 1416, 10746, 5725, 504, 2163, 18499, 5716, 9394, 8949, 7878, 18500, 5752, 671, 9398, 2]
// Exports: default

// Module 18498 (WaterwheelsDiscoverGameCard)
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import AvatarUtilsDefault from "AvatarUtils" /* 1416 */;
import _modDef2685 from "module_2685" /* 2685 */;
import LinearGradientDefault from "LinearGradient" /* 5752 */;
import FastImageDefault from "FastImage" /* 5921 */;
import MobilePhoneIcon from "MobilePhoneIcon" /* 7301 */;
import PlatformType from "PlatformType" /* 8763 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 8949 */;
import RobloxNeutralIcon from "RobloxNeutralIcon" /* 9373 */;
import XboxNeutralIcon from "XboxNeutralIcon" /* 9383 */;
import GameProfileRankPillDefault from "GameProfileRankPill" /* 9398 */;
import ScreenIcon from "ScreenIcon" /* 9539 */;
import PlaystationNeutralIcon from "PlaystationNeutralIcon" /* 9541 */;
import NintendoSwitchNeutralIcon from "NintendoSwitchNeutralIcon" /* 9543 */;
import useGameProfilePlatforms from "useGameProfilePlatforms" /* 9546 */;
import ServerIcon2 from "ServerIcon" /* 10746 */;
import WaterwheelsDiscoverArtConstants from "WaterwheelsDiscoverArtConstants" /* 18495 */;
import useCoverColorDefault from "useCoverColor" /* 18499 */;
import WaterwheelsDiscoverGameAddButtonDefault from "WaterwheelsDiscoverGameAddButton" /* 18500 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GameStore from "GameStore" /* 2146 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const useGameProfilePlatformsDefault = useGameProfilePlatforms;
let _require, dependencyMap;

let PixelRatio;
let Platform;
let StyleSheet;
let c10;
let c9;
let hasOwnProperty;
let metroRequire;
let num;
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
  let tmp = closure_12();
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
  const tmp = closure_12();
  _require = tmp;
  ({ data, isLoading } = gameId(9570)(gameId));
  const tmp4 = gameId(9570)(gameId);
  const filteredGuilds = gameId(9573)(gameId, data).filteredGuilds;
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
      formatToPlainStringResult = intl2.formatToPlainString(tmp2(2685)["3UaWuf"], obj4);
      tmp11 = _require;
    } else {
      const intl = require("intl").intl;
      obj = { count: tmp22 };
      formatToPlainStringResult = intl.formatToPlainString(tmp2(2685).CRxf9v, obj);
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
    items1[1] = closure_9(tmp11(5725).Text, obj7);
    return closure_10(closure_6, obj5);
  }
}
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ PixelRatio, Platform, Pressable: hasOwnProperty, StyleSheet, View: metroRequire } = react_native);
const MAX_ART_REQUEST_WIDTH = WaterwheelsDiscoverArtConstants.MAX_ART_REQUEST_WIDTH;
({ jsx: c9, jsxs: c10 } = Fragment);
let obj = { mobile: MobilePhoneIcon.MobilePhoneIcon };
obj[PlatformType.PlatformType.DESKTOP] = ScreenIcon.ScreenIcon;
obj[PlatformType.PlatformType.XBOX] = XboxNeutralIcon.XboxNeutralIcon;
obj[PlatformType.PlatformType.PLAYSTATION] = PlaystationNeutralIcon.PlaystationNeutralIcon;
obj[PlatformType.PlatformType.NINTENDO] = NintendoSwitchNeutralIcon.NintendoSwitchNeutralIcon;
obj[PlatformType.PlatformType.ROBLOX] = RobloxNeutralIcon.RobloxNeutralIcon;
let createStyles = createStyles_mod;
let obj2 = { row: obj3, header: obj4, identity: obj5, identityCopy: obj6, subtitle: obj7, subtitleIcon: size, name: { flexShrink: 1 }, icon: size1, shadow: obj8, card: obj9, art: { height: num, width: "100%" }, image: obj10, bannerImage: obj11, body: rect, coverShadow: size2, cover: { width: 70, height: 100, borderRadius: 7, overflow: "hidden", alignItems: "center", justifyContent: "center" }, coverBorder: obj12, copy: obj13, text: obj14, meta: obj15, pile: { flexDirection: "row", alignItems: "center" }, community: size3, communityOverlap: obj16, platform: { width: 16, height: 16 }, rank: rect1 };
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
num = 140;
if (PlatformUtils.isAndroid()) {
  num = PixelRatio.roundToNearestPixel(140);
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
let closure_12 = createStyles(obj2);
size = size_mod;
const result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameCard.tsx");

export default function WaterwheelsDiscoverGameCard(game) {
  let _undefined;
  let _undefined2;
  let attribution;
  let c3;
  let c4;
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
  let obj18;
  let obj21;
  let obj24;
  let obj27;
  let obj29;
  let obj9;
  let tmp3;
  let tmp39;
  let tmp39Result6;
  let tmp40;
  let tmp5;
  game = game.game;
  ({ gameReason, attribution, onAction: importDefault, onAdded: dependencyMap } = game);
  _slicedToArray = undefined;
  react = undefined;
  const tmp = closure_12();
  [tmp3, c3] = react.useState(0);
  _slicedToArray(react.useState(0), 2);
  [tmp5, c4] = react.useState(null);
  _slicedToArray(react.useState(null), 2);
  obj = game(504);
  const items = [GameStore];
  const items1 = [game.gameId];
  const stateFromStores = obj.useStateFromStores(items, () => GameStore.getGame(game.gameId), items1);
  let gameId1;
  const tmp8 = GameStore;
  if (attribution != null) {
    gameId1 = attribution.gameId;
  }
  const items2 = [tmp8];
  const items3 = [gameId1];
  const tmp6Result = game(504);
  const stateFromStores1 = tmp6Result.useStateFromStores(items2, () => {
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
    const tmp6Result5 = game(2163);
    sizedImageAssetURL = tmp6Result5.getSizedImageAssetURL(coverUrl, { size: 70 });
  }
  const bound = Math.min(tmp3, MAX_ART_REQUEST_WIDTH);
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
  let tmp20 = null;
  const gameId = game.gameId;
  const tmp19 = useCoverColorDefault;
  if (null == heroUrl) {
    tmp20 = sizedImageAssetURL;
  }
  let tmp19Result = tmp19(gameId, tmp20);
  const tmp6Result6 = game(5716);
  const token = tmp6Result6.useToken(tmp18(575).colors.BACKGROUND_BASE_LOW);
  let tmp24 = null != heroUrl;
  const tmp6Result7 = game(5716);
  const token1 = tmp6Result7.useToken(tmp18(575).colors.BACKGROUND_MOD_SUBTLE);
  if (tmp24) {
    tmp24 = tmp3 > 0;
  }
  let tmp25 = null;
  if (tmp24) {
    let sizedImageAssetURL1 = heroUrl;
    if (null != game.heroUrl) {
      let obj2 = { size: bound };
      const tmp6Result8 = game(2163);
      sizedImageAssetURL1 = tmp6Result8.getSizedImageAssetURL(heroUrl, obj2);
    }
    tmp25 = sizedImageAssetURL1;
  }
  let iconURL;
  if (stateFromStores != null) {
    iconURL = stateFromStores.getIconURL(40);
  }
  if (null != stateFromStores1) {
    const intl2 = tmp6(1113).intl;
    const obj3 = { game: stateFromStores1.name };
    formatToPlainStringResult = intl2.formatToPlainString(tmp18(2685)["J+/jOw"], obj3);
  } else {
    const intl = tmp6(1113).intl;
    formatToPlainStringResult = intl.string(tmp18(2685)["2q/u2J"]);
  }
  let description = null;
  if (game.description !== gameReason) {
    description = game.description;
  }
  let joined;
  if (stateFromStores != null) {
    const genres = stateFromStores.genres;
    const mapped = genres.map(tmp6(9394).getGenreText);
    joined = mapped.join(", ");
  }
  let id;
  if (tmp5 != null) {
    id = tmp5.id;
  }
  let num3 = 0;
  if (id === game.gameId) {
    num3 = tmp5.height;
  }
  let isIntegerResult = null != game.l30Rank;
  const bound1 = Math.max(0, num3 - 100);
  if (isIntegerResult) {
    const _Number = Number;
    isIntegerResult = Number.isInteger(game.l30Rank);
  }
  if (isIntegerResult) {
    isIntegerResult = game.l30Rank > 0;
  }
  let formatToPlainStringResult1 = null;
  if (isIntegerResult) {
    const intl3 = tmp6(1113).intl;
    const obj4 = { rank: game.l30Rank };
    formatToPlainStringResult1 = intl3.formatToPlainString(tmp18(2685).mnK52O, obj4);
  }
  function openGame() {
    let obj2;
    obj = { type: WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME, value: obj2 };
    obj2 = { game_id: game.gameId };
    importDefault(obj, "identity");
  }
  const items4 = [game.name, description, gameReason, joined, formatToPlainStringResult1];
  const found = items4.filter((item) => null != item && "" !== item);
  const obj5 = { style: tmp.row, children: items10 };
  const obj6 = { style: tmp.header, children: items9 };
  const obj7 = { style: tmp.identity, accessibilityRole: "button", accessibilityLabel: items5.join(", "), onPress: openGame, children: items6 };
  items5 = [game.name, formatToPlainStringResult];
  const joined1 = found.join(", ");
  if (null != iconURL) {
    const obj8 = { accessible: false, source: obj9, style: tmp.icon };
    obj9 = { uri: iconURL };
    tmp40 = closure_9(tmp18(5921), obj8);
    tmp39 = closure_9;
  } else {
    tmp39 = closure_9;
    const obj10 = { style: tmp.icon };
    tmp40 = closure_9(tmp37, obj10);
  }
  items6 = [tmp40, ];
  const obj11 = { style: tmp.identityCopy, children: items7 };
  items7 = [, ];
  const obj12 = { variant: "body-md/medium", color: "text-default", lineClamp: 1, style: tmp.name, children: game.name };
  items7[0] = tmp39(game(5725).Text, obj12);
  const obj13 = { style: tmp.subtitle, children: items8 };
  const obj14 = { size: "custom", style: tmp.subtitleIcon, color: nativeDefault.colors.ICON_MUTED, accessible: false };
  const GameControllerIcon = tmp6(7878).GameControllerIcon;
  items8 = [tmp39(GameControllerIcon, obj14), ];
  const obj15 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, style: tmp.name, children: formatToPlainStringResult };
  items8[1] = tmp39(game(5725).Text, obj15);
  items7[1] = closure_10(closure_6, obj13);
  items6[1] = closure_10(closure_6, obj11);
  items9 = [closure_10(gameId1, obj7), ];
  const obj16 = {
    gameId: game.gameId,
    gameName: game.name,
    onAdded() {
      return dependencyMap(game.gameId);
    }
  };
  items9[1] = tmp39(WaterwheelsDiscoverGameAddButtonDefault, obj16);
  items10 = [closure_10(closure_6, obj6), ];
  const items11 = [tmp.card, ];
  let num4 = 192;
  const obj17 = { style: tmp.shadow, children: closure_10(gameId1, obj18) };
  if (isIntegerResult) {
    num4 = 200;
  }
  items11[1] = { height: num4 + bound1 };
  obj18 = {
    style: items11,
    accessibilityRole: "button",
    accessibilityLabel: joined1,
    accessibilityHint: intl4.string(_modDef2685.xH6QTw),
    onPress: openGame,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout.width);
    },
    children: items16
  };
  intl4 = tmp6(1113).intl;
  let tmp39Result = null;
  const obj19 = { style: tmp.art, children: items12 };
  if (null != tmp25) {
    const obj20 = { accessible: false, source: obj21, style: tmp.bannerImage, resizeMode: "cover" };
    obj21 = { uri: tmp25 };
    tmp39Result = tmp39(tmp18(5921), obj20);
  }
  items12 = [tmp39Result, ];
  const tmp18Result = LinearGradientDefault;
  if (null != tmp25) {
    const items13 = [, , ];
    const obj30 = _modDef671(token);
    const alphaResult = obj30.alpha(0);
    items13[0] = alphaResult.hex();
    const obj32 = _modDef671(token);
    const alphaResult1 = obj32.alpha(0.9);
    items13[1] = alphaResult1.hex();
    items13[2] = token;
    items14 = items13;
  } else {
    if (tmp19Result == null) {
      tmp19Result = token1;
    }
    items14 = [tmp19Result, token];
  }
  const obj22 = { colors: items14, locations: items15, style: tmp.image };
  items15 = undefined;
  if (null != tmp25) {
    items15 = [0.17857, 0.65714, 0.97143];
  }
  items12[1] = tmp39(tmp18Result, obj22);
  items16 = [closure_10(closure_6, obj19), , ];
  let tmp39Result5 = null;
  if (isIntegerResult) {
    tmp39Result5 = null;
    if (null != game.l30Rank) {
      const obj23 = { style: tmp.rank, children: tmp39(GameProfileRankPillDefault, obj24) };
      obj24 = { rank: game.l30Rank, compact: true };
      tmp39Result5 = tmp39(tmp37, obj23);
    }
  }
  items16[1] = tmp39Result5;
  const obj25 = { style: tmp.body, children: items18 };
  const obj26 = { style: tmp.coverShadow, children: closure_10(closure_6, obj27) };
  obj27 = { style: tmp.cover, children: items17 };
  if (null != sizedImageAssetURL) {
    const obj28 = { accessible: false, source: obj29, style: tmp.image, resizeMode: "cover" };
    obj29 = { uri: sizedImageAssetURL };
    tmp39Result6 = tmp39(tmp18(5921), obj28);
  } else {
    const obj31 = { size: "md", color: nativeDefault.colors.ICON_MUTED, accessible: false };
    const GameControllerIcon2 = tmp6(7878).GameControllerIcon;
    tmp39Result6 = tmp39(GameControllerIcon2, obj31);
  }
  items17 = [tmp39Result6, ];
  const obj33 = { pointerEvents: "none", style: tmp.coverBorder };
  items17[1] = tmp39(closure_6, obj33);
  items18 = [tmp39(closure_6, obj26), ];
  let tmp39Result7 = null;
  const obj34 = {
    style: tmp.copy,
    onLayout(height) {
      obj = { id: game.gameId, height: height.nativeEvent.layout.height };
      return _undefined2(obj);
    },
    children: items20
  };
  const obj35 = { style: tmp.text, children: items19 };
  if (null != description) {
    const obj36 = { variant: "body-sm/normal", color: "text-default", lineClamp: 2, children: description };
    tmp39Result7 = tmp39(tmp6(5725).Text, obj36);
  }
  items19 = [tmp39Result7, ];
  let tmp39Result8 = null;
  if (null != joined) {
    tmp39Result8 = null;
    if ("" !== joined) {
      const obj37 = { variant: "body-xs/medium", color: "text-subtle", lineClamp: 1, children: joined };
      tmp39Result8 = tmp39(tmp6(5725).Text, obj37);
    }
  }
  items19[1] = tmp39Result8;
  items20 = [closure_10(closure_6, obj35), ];
  const obj38 = { gameId: game.gameId, profile: stateFromStores };
  items20[1] = tmp39(GameMeta, obj38);
  items18[1] = closure_10(closure_6, obj34, game.gameId);
  items16[2] = closure_10(closure_6, obj25);
  items10[1] = tmp39(closure_6, obj17);
  return closure_10(closure_6, obj5);
};
