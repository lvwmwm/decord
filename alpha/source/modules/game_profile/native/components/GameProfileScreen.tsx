// Module ID: 9602
// Function ID: 9603
// Name: GameProfileScreen
// Dependencies: [32, 19, 17, 9603, 21, 5398, 575, 5939, 1114, 8909, 9604, 6113, 9606, 9572, 7001, 1662, 9601, 9607, 5951, 1715, 9608, 9613, 9630, 5834, 9632, 7818, 7161, 9633, 9631, 9635, 9813, 9823, 9824, 7823, 2]
// Exports: default

// Module 9602 (GameProfileScreen)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import components_Button_Button from "components/Button/Button" /* 5939 */;
import GameProfileActionCreatorsDefault from "GameProfileActionCreators" /* 9601 */;
import GameProfileAnalyticUtils from "GameProfileAnalyticUtils" /* 9606 */;
import getGameProfileStoreWebsiteDataDefault from "getGameProfileStoreWebsiteData" /* 9613 */;
import GameProfileStoreLinksActionSheet from "GameProfileStoreLinksActionSheet" /* 9632 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import GameProfileStore from "GameProfileStore" /* 9603 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const GameProfileStoreLinksActionSheetDefault = GameProfileStoreLinksActionSheet;
let set;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let obj2;
let obj3;
function GetButton(onPress) {
  let intl;
  let intl2;
  onPress = onPress.onPress;
  const obj = { variant: "primary", size: "sm", text: intl.string(intl3.t.l8JeHg), onPress, accessibilityLabel: intl2.string(intl3.t.Vsxqmz) };
  const Button = components_Button_Button.Button;
  intl = intl3.intl;
  intl2 = intl3.intl;
  return metroImportAll(Button, obj);
}
({ View: hasOwnProperty, ActivityIndicator: metroRequire } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { loadingContainer: obj2, scrollView: obj3, stickyHeader: { position: "absolute", top: 0, left: 0, right: 0 } };
obj2 = { flex: 1, justifyContent: "center", alignItems: "center", minHeight: 300, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
let closure_10 = createStyles(obj);
let closure_12 = { code: "(function GameProfileScreenTsx1(){let[heroHeaderHeight,scrollY,STICKY_HEADER_HEIGHT]=this.__closure;return heroHeaderHeight.get()>0&&scrollY.get()>=heroHeaderHeight.get()-STICKY_HEADER_HEIGHT;})" };
let closure_13 = { code: "(function GameProfileScreenTsx2(isVisible,wasVisible){let[stickyHeaderVisible,withTiming,scheduleOnRN,setIsStickyHeaderVisible]=this.__closure;if(isVisible!==wasVisible){stickyHeaderVisible.set(withTiming(isVisible?1:0,{duration:150}));scheduleOnRN(setIsStickyHeaderVisible,isVisible);}})" };
let closure_14 = { code: "(function GameProfileScreenTsx3(){let[interpolate,stickyHeaderVisible,STICKY_HEADER_HEIGHT]=this.__closure;return{transform:[{translateY:interpolate(stickyHeaderVisible.get(),[0,1],[-1*STICKY_HEADER_HEIGHT,0])}]};})" };
let closure_15 = { code: "(function GameProfileScreenTsx4(){let[scrollY,storeLinksSectionBottomY,STICKY_HEADER_HEIGHT]=this.__closure;return scrollY.get()>storeLinksSectionBottomY.get()-STICKY_HEADER_HEIGHT;})" };
let closure_16 = { code: "(function GameProfileScreenTsx5(shouldShow,prevShouldShow){let[scheduleOnRN,setShowGetButton]=this.__closure;if(shouldShow!==prevShouldShow){scheduleOnRN(setShowGetButton,shouldShow);}})" };
let result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileScreen.tsx");

export default function GameProfileScreen(hideClaim) {
  let bottomSheetClose;
  let bottomSheetRef;
  let data;
  let isLoading;
  let items24;
  let items26;
  let obj10;
  let obj6;
  let selectionVersion;
  let str;
  let str2;
  let tmp26;
  let tmp27;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp56;
  let tmp5Result4;
  let flag = hideClaim.hideClaim;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = hideClaim.hideLinks;
  if (flag2 === undefined) {
    flag2 = false;
  }
  const gameId = hideClaim.gameId;
  const source = hideClaim.source;
  const sourceUserId = hideClaim.sourceUserId;
  let num = hideClaim.initialScrollOffset;
  if (num === undefined) {
    num = 0;
  }
  let ref;
  let closure_11;
  let sharedValue1;
  let sharedValue3;
  let first2;
  let gameProfileStoreWebsites;
  let memo;
  let ref2;
  let ref3;
  let callback1;
  selectionVersion = undefined;
  let first3;
  let closure_22;
  let callback3;
  const initialTab = hideClaim.initialTab;
  let tmp = ref();
  let tmp2 = flag2;
  let tmp3 = source;
  let obj = flag2(source[9]);
  const bottomSheetRef1 = obj.useBottomSheetRef();
  ({ bottomSheetRef, bottomSheetClose } = bottomSheetRef1);
  const tmp6 = gameId(source[10]);
  const tmp6Result = tmp6(gameId(source[11]).openURL);
  let closure_5 = tmp6Result;
  let obj2 = num;
  const viewId = sourceUserId(num.useState(() => {
    const obj = flag2(source[12]);
    return obj.generateViewId();
  }), 1)[0];
  ref = num.useRef(null);
  let obj3 = flag2(source[13]);
  const game = obj3.useGame(gameId);
  ({ data, isLoading } = game);
  let tmp12 = gameId(source[14])(data);
  const tmp13 = sourceUserId(num.useState(null), 2);
  const first1 = tmp13[0];
  let name;
  const tmp15 = tmp13[1];
  if (data != null) {
    name = data.name;
  }
  const tmp2Result = tmp2(tmp3[15]);
  const sharedValue = tmp2Result.useSharedValue(0);
  ref = obj2.useRef(false);
  closure_11 = obj2.useRef(false);
  let items = [gameId, num];
  let items1 = [gameId];
  const callback = obj2.useCallback(() => {
    closure_11.current = true;
    const obj = GameProfileActionCreatorsDefault;
    const result = obj.clearGameProfilePendingReturn(gameId);
    let tmp3 = num > 0;
    const tmp2 = num;
    if (tmp3) {
      tmp3 = !ref.current;
    }
    if (tmp3) {
      ref.current = true;
      const current = ref.current;
      if (current != null) {
        const obj2 = { y: tmp2, animated: false };
        current.scrollTo(obj2);
      }
    }
  }, items);
  const effect = obj2.useEffect(() => () => {
    if (!ref.current) {
      const obj = gameId(source[16]);
      const result = obj.clearGameProfilePendingReturn(closure_1_1);
    }
  }, items1);
  let id;
  const tmp5Result = gameId(tmp3[17]);
  if (data != null) {
    id = data.id;
  }
  tmp5Result({ gameId: id, scrollY: sharedValue });
  const tmp2Result8 = tmp2(tmp3[15]);
  sharedValue1 = tmp2Result8.useSharedValue(0);
  const tmp2Result9 = tmp2(tmp3[15]);
  const sharedValue2 = tmp2Result9.useSharedValue(0);
  [tmp26, tmp27] = sourceUserId(obj2.useState(false), 2);
  sourceUserId(obj2.useState(false), 2);
  const items2 = [sharedValue1, sharedValue1, sharedValue, 56];
  let c0;
  let c1;
  let c2;
  [tmp29, tmp30, tmp31, tmp32] = items2;
  const tmp2Result10 = tmp2(tmp3[15]);
  class GameProfileScreenTsx1 {
    constructor() {
      let tmp = _undefined.get() > 0;
      const obj = _undefined;
      if (tmp) {
        const value = _undefined2.get();
        tmp = value >= obj.get() - c2;
      }
      return tmp;
    }
  }
  const items3 = [tmp30, tmp31, tmp32];
  GameProfileScreenTsx1.__closure = items3;
  GameProfileScreenTsx1.__workletHash = 9423056791928;
  GameProfileScreenTsx1.__initData = tmp29;
  const items4 = [sharedValue3, sharedValue2, , , ];
  const useAnimatedReaction = tmp2Result10.useAnimatedReaction;
  items4[2] = tmp2(tmp3[18]).withTiming;
  items4[3] = tmp2(tmp3[19]).scheduleOnRN;
  items4[4] = tmp27;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  [tmp33, tmp34, tmp35, tmp36, tmp37] = items4;
  class GameProfileScreenTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        num = 0;
        set = _undefined.set;
        const tmp2 = c1;
        if (arg0) {
          num = 1;
        }
        const result = set(tmp2(num, { duration: 150 }));
        _undefined2(c3, arg0);
      }
    }
  }
  const items5 = [tmp34, tmp35, tmp36, tmp37];
  GameProfileScreenTsx2.__closure = items5;
  GameProfileScreenTsx2.__workletHash = 7563632076181;
  GameProfileScreenTsx2.__initData = tmp33;
  const animatedReaction = useAnimatedReaction(GameProfileScreenTsx1, GameProfileScreenTsx2);
  const items6 = [first2, , , ];
  const useAnimatedStyle = tmp2(tmp3[15]).useAnimatedStyle;
  tmp2(tmp3[15]);
  items6[1] = tmp2(tmp3[15]).interpolate;
  items6[2] = sharedValue2;
  items6[3] = 56;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp40, tmp41, tmp42, tmp43] = items6;
  class GameProfileScreenTsx3 {
    constructor() {
      let items;
      let items1;
      const obj = { transform: items1 };
      const obj2 = { translateY: _undefined(_undefined2.get(), [0, 1], items) };
      items = [-1 * c2, 0];
      items1 = [obj2];
      return obj;
    }
  }
  const items7 = [tmp41, tmp42, tmp43];
  GameProfileScreenTsx3.__closure = items7;
  GameProfileScreenTsx3.__workletHash = 8094450176409;
  GameProfileScreenTsx3.__initData = tmp40;
  const animatedStyle = useAnimatedStyle(GameProfileScreenTsx3);
  const tmp2Result12 = tmp2(tmp3[15]);
  sharedValue3 = tmp2Result12.useSharedValue(Infinity);
  const tmp8Result3 = sourceUserId(obj2.useState(false), 2);
  first2 = tmp8Result3[0];
  const items8 = [gameProfileStoreWebsites, sharedValue, sharedValue3, 56];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  const tmp48 = tmp8Result3[1];
  [tmp50, tmp51, tmp52, tmp53] = items8;
  const tmp2Result13 = tmp2(tmp3[15]);
  class GameProfileScreenTsx4 {
    constructor() {
      const value = _undefined.get();
      return value > _undefined2.get() - c2;
    }
  }
  const items9 = [tmp51, tmp52, tmp53];
  GameProfileScreenTsx4.__closure = items9;
  GameProfileScreenTsx4.__workletHash = 6575373828455;
  GameProfileScreenTsx4.__initData = tmp50;
  const items10 = [memo, , ];
  const useAnimatedReaction2 = tmp2Result13.useAnimatedReaction;
  items10[1] = tmp2(tmp3[19]).scheduleOnRN;
  items10[2] = tmp48;
  c0 = undefined;
  c1 = undefined;
  [tmp54, tmp55, tmp56] = items10;
  class GameProfileScreenTsx5 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  const items11 = [tmp55, tmp56];
  GameProfileScreenTsx5.__closure = items11;
  GameProfileScreenTsx5.__workletHash = 2265918368241;
  GameProfileScreenTsx5.__initData = tmp54;
  const animatedReaction2 = useAnimatedReaction2(GameProfileScreenTsx4, GameProfileScreenTsx5);
  const tmp2Result14 = tmp2(tmp3[20]);
  gameProfileStoreWebsites = tmp2Result14.useGameProfileStoreWebsites(data);
  const items12 = [gameProfileStoreWebsites];
  memo = obj2.useMemo(() => {
    const mapped = gameProfileStoreWebsites.map(getGameProfileStoreWebsiteDataDefault);
    return mapped.filter((item) => null != item);
  }, items12);
  ref2 = obj2.useRef(undefined);
  ref3 = obj2.useRef(null);
  const items13 = [name];
  const effect1 = obj2.useEffect(() => {
    ref2.current = name;
  }, items13);
  const items14 = [first1];
  const effect2 = obj2.useEffect(() => {
    ref3.current = first1;
  }, items14);
  const items15 = [gameId, viewId, source];
  callback1 = obj2.useCallback((action) => {
    let guildId;
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    const communityGuildId = obj.communityGuildId;
    const similarGameId = obj.similarGameId;
    const obj2 = GameProfileAnalyticUtils;
    const guildIdAndVerifiedFromInvite = obj2.getGuildIdAndVerifiedFromInvite(ref3.current);
    let str = ref2.current;
    const trackGameProfileAction = GameProfileAnalyticUtils.trackGameProfileAction;
    GameProfileAnalyticUtils;
    if (str == null) {
      str = "";
    }
    const obj3 = { gameName: str, gameId, action, similarGameId, viewId, guildId, isVerified: null == communityGuildId && guildIdAndVerifiedFromInvite.isVerified, source };
    guildId = communityGuildId;
    if (communityGuildId == null) {
      guildId = guildIdAndVerifiedFromInvite.guildId;
    }
    const result = trackGameProfileAction(obj3);
  }, items15);
  ({ navigation, selectionVersion } = gameId(tmp3[22])(callback1, initialTab));
  const selectedTab = navigation.selectedTab;
  gameId(tmp3[22])(callback1, initialTab);
  const tmp8Result4 = sourceUserId(obj2.useState(0), 2);
  first3 = tmp8Result4[0];
  closure_22 = tmp8Result4[1];
  const items16 = [first3];
  const callback2 = obj2.useCallback((nativeEvent) => {
    closure_22(nativeEvent.nativeEvent.layout.height);
  }, []);
  const items17 = [selectionVersion];
  const memo1 = obj2.useMemo(() => ({ paddingBottom: first3 }), items16);
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (selectionVersion > 0) {
      const current = ref.current;
      if (current != null) {
        current.scrollTo({ y: 0, animated: false });
      }
    }
  }, items17);
  const items18 = [memo, callback1, tmp6Result];
  callback3 = obj2.useCallback(() => {
    let obj;
    let tmp12;
    let tmp14;
    if (1 === memo.length) {
      const first = _slicedToArray(arr, 1)[0];
      callback1(first.action);
      closure_5(first.url);
    } else if (memo.length > 1) {
      const obj2 = { key: GameProfileStoreLinksActionSheet.ACTION_SHEET_KEY, content: tmp12(tmp14, obj), stackingBehavior: "stack" };
      const showActionSheet = ActionSheetActionCreators.showActionSheet;
      ActionSheetActionCreators;
      let str = ref2.current;
      tmp12 = metroImportAll;
      tmp14 = GameProfileStoreLinksActionSheetDefault;
      if (str == null) {
        str = "";
      }
      obj = { gameName: str, websiteButtons: memo, trackAction: callback1 };
      showActionSheet(obj2);
    }
  }, items18);
  const items19 = [gameId, source, sourceUserId, viewId];
  const effect3 = obj2.useEffect(() => {
    let str;
    const obj = { source, viewId, gameId, gameName: str, authorId: sourceUserId, profileType: GameProfileAnalyticUtils.GameProfileTypes.FullProfile };
    str = ref2.current;
    const trackGameProfileOpen = GameProfileAnalyticUtils.trackGameProfileOpen;
    GameProfileAnalyticUtils;
    if (str == null) {
      str = "";
    }
    trackGameProfileOpen(obj);
  }, items19);
  const items20 = [gameId, source, sourceUserId, viewId];
  const effect4 = obj2.useEffect(() => () => {
    let guildId;
    let isVerified;
    let similarGames;
    let str;
    const obj = flag2(source[12]);
    const guildIdAndVerifiedFromInvite = obj.getGuildIdAndVerifiedFromInvite(ref2.current);
    ({ guildId, isVerified } = guildIdAndVerifiedFromInvite);
    const obj2 = { viewId, gameId, gameName: str, playedFriendIds: [], playedFriendsData: [], similarGames, guildId, isVerified };
    str = ref.current;
    const trackGameProfileClose = flag2(source[12]).trackGameProfileClose;
    flag2(source[12]);
    const tmp3 = gameId;
    if (str == null) {
      str = "";
    }
    similarGames = ref.getSimilarGames(tmp3);
    if (similarGames == null) {
      similarGames = [];
    }
    const result = trackGameProfileClose(obj2);
  }, items20);
  const items21 = [sharedValue1];
  const items22 = [sharedValue3];
  const callback4 = obj2.useCallback((arg0) => {
    const result = sharedValue1.set(arg0);
  }, items21);
  const items23 = [flag2, memo, first2, callback3];
  const callback5 = obj2.useCallback((arg0) => {
    const result = sharedValue3.set(arg0);
  }, items22);
  const memo2 = obj2.useMemo(() => {
    let onPress;
    let fn;
    if (!flag2) {
      if (memo.length > 0) {
        if (first2) {
          fn = () => {
            const obj = { onPress };
            return first1(closure_11, obj);
          };
        }
      }
    }
    return fn;
  }, items23);
  const obj4 = { ref: bottomSheetRef, startExpanded: true, scrollable: true, handleDisabled: true, onExpand: callback, children: null };
  if (!isLoading) {
    let tmp81;
    let tmp81Result6;
    if (null != data) {
      tmp81 = first1;
      const obj5 = { ref, style: tmp.scrollView, contentContainerStyle: memo1, lockableScrollableContentOffsetY: sharedValue, children: name(tmp5Result4, obj6) };
      const BottomSheetScrollView = tmp2(tmp3[26]).BottomSheetScrollView;
      obj6 = { obscured: tmp12, children: items24 };
      tmp5Result4 = gameId(tmp3[27]);
      let tmp81Result = selectedTab === tmp2(tmp3[28]).GameProfileNavTab.OVERVIEW;
      if (tmp81Result) {
        const obj7 = { hideClaim: flag, hideLinks: flag2, game: data, invite: first1, viewId, source, trackAction: callback1, onGuildInviteResolved: tmp15, closeModal: gameId(tmp3[23]).hideAllActionSheets, scrollY: sharedValue, websiteButtons: memo, onStoreLinksMeasured: callback5, onHeaderHeightMeasured: callback4 };
        const tmp5Result5 = gameId(tmp3[29]);
        if (flag2) {
          memo = [];
        }
        tmp81Result = tmp81(tmp5Result5, obj7);
      }
      items24 = [tmp81Result, ];
      let tmp81Result5 = selectedTab === tmp2(tmp3[28]).GameProfileNavTab.COMMUNITIES;
      if (tmp81Result5) {
        const obj8 = { game: data, viewId, scrollY: sharedValue, trackAction: callback1, closeModal: gameId(tmp3[23]).hideAllActionSheets };
        const tmp5Result6 = gameId(tmp3[30]);
        tmp81Result5 = tmp81(tmp5Result6, obj8);
      }
      items24[1] = tmp81Result5;
      tmp81Result6 = tmp81(BottomSheetScrollView, obj5);
    }
    const items25 = [tmp81Result6, , , ];
    let tmp81Result7 = !tmp12;
    if (tmp81Result7) {
      const obj9 = { style: items26, pointerEvents: str, accessibilityElementsHidden: !tmp26, importantForAccessibility: str2, children: tmp81(gameId(tmp3[31]), obj10) };
      items26 = [tmp.stickyHeader, animatedStyle];
      str = "none";
      const View = tmp5(tmp3[15]).View;
      if (tmp26) {
        str = "box-none";
      }
      str2 = "no-hide-descendants";
      if (tmp26) {
        str2 = "auto";
      }
      obj10 = { game: data, headerRight: memo2 };
      tmp81Result7 = tmp81(View, obj9);
    }
    items25[1] = tmp81Result7;
    let tmp81Result8 = !isLoading && null != data;
    if (tmp81Result8) {
      const obj11 = { game: data, navigation, onLayout: callback2 };
      tmp81Result8 = tmp81(tmp5(tmp3[32]), obj11);
    }
    items25[2] = tmp81Result8;
    const obj12 = { variant: "overlay", onPress: bottomSheetClose };
    items25[3] = tmp81(tmp2(tmp3[33]).ActionSheetHeaderBar, obj12);
    obj4.children = items25;
    return name(tmp75, obj4);
  }
  const obj13 = { style: tmp.loadingContainer, children: first1(viewId, { animating: true, size: "large" }) };
  tmp81Result6 = first1(closure_5, obj13);
  tmp81 = first1;
};
