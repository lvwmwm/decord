// Module ID: 13452
// Function ID: 13453
// Name: TypingIndicator
// Dependencies: [19, 17, 10137, 5928, 6284, 10179, 12949, 1392, 1071, 21, 12948, 504, 5398, 575, 12952, 13453, 6021, 1259, 13454, 7834, 7861, 13456, 1662, 5916, 5431, 5936, 5942, 13466, 1189, 5925, 13470, 2]
// Exports: hasTypingIndicatorContent, useTypingUserIdsForDisplay

// Module 13452 (TypingIndicator)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import native from "native" /* 5431 */;
import NicknameUtilsDefault from "NicknameUtils" /* 6021 */;
import useChatBottomManagerUIStore from "useChatBottomManagerUIStore" /* 10137 */;
import SlowmodeStore from "SlowmodeStore" /* 10179 */;
import CustomTypingIndicatorUtils from "CustomTypingIndicatorUtils" /* 13453 */;
import getViewedTypingIndicatorStyleAnalyticsDefault from "getViewedTypingIndicatorStyleAnalytics" /* 13454 */;
import openCustomTypingIndicatorAnnounceActionSheet from "openCustomTypingIndicatorAnnounceActionSheet" /* 13456 */;
import react from "react" /* 19 */;
import DevSettingsStore from "DevSettingsStore" /* 5928 */;
import RawGuildEmojiStore from "RawGuildEmojiStore" /* 6284 */;
import TypingStore from "TypingStore" /* 12949 */;
import UserStore from "UserStore" /* 1392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let currentUser;

let closure_12;
let closure_14;
let map1;
const f107549 = () => DevSettingsStore.get("preview_own_typing_indicator");
const f107550 = () => {
  currentUser = currentUser.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  return id;
};
function TypingIndicatorInner(channel) {
  let items13;
  let items14;
  let items15;
  let obj4;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp33Result;
  let transitionState;
  let typingUserIds;
  channel = channel.channel;
  ({ typingUserIds, transitionState } = channel);
  const cleanUp = channel.cleanUp;
  let stateFromStoresObject;
  let closure_6;
  let closure_7;
  let analyticsLocations;
  let sharedValue;
  let sharedValue1;
  let tmp = channel;
  let obj = channel(cleanUp[11]);
  let items = [closure_6];
  const stateFromStores = obj.useStateFromStores(items, () => closure_6.get("preview_own_typing_indicator"));
  let obj2 = { channelId: channel.id, guildId: channel.getGuildId(), typingUserIds };
  const tmp5 = transitionState(cleanUp[14]);
  const tmp5Result = tmp5(obj2);
  let first = null;
  if (1 === typingUserIds.length) {
    first = typingUserIds[0];
  }
  const items1 = [sharedValue, sharedValue1, closure_7];
  const items2 = [first, stateFromStores, channel];
  const tmpResult = tmp(cleanUp[11]);
  stateFromStoresObject = tmpResult.useStateFromStoresObject(items1, () => {
    let obj2;
    let obj3;
    if (null == first) {
      return { config: null, name: null };
    } else {
      let customTypingIndicatorConfig;
      const user = UserStore.getUser(tmp);
      const tmp17 = stateFromStores;
      if (tmp17) {
        let typingIndicatorStyle;
        if (user != null) {
          typingIndicatorStyle = user.typingIndicatorStyle;
        }
        if (typingIndicatorStyle == null) {
          typingIndicatorStyle = null;
        }
        customTypingIndicatorConfig = typingIndicatorStyle;
      } else {
        customTypingIndicatorConfig = TypingStore.getCustomTypingIndicatorConfig(tmp);
      }
      if (null != customTypingIndicatorConfig) {
        if (null != user) {
          const guildId = channel.getGuildId();
          let guildEmojis = null;
          if (null != guildId) {
            guildEmojis = RawGuildEmojiStore.getGuildEmojis(guildId);
          }
          const obj = { config: obj2.getViewableCustomTypingIndicatorConfig(customTypingIndicatorConfig, channel, first, guildEmojis), name: obj3.getName(guildId, channel.id, user) };
          obj2 = CustomTypingIndicatorUtils;
          obj3 = NicknameUtilsDefault;
          return obj;
        }
      }
      return { config: null, name: null };
    }
  }, items2);
  closure_6 = tmp9;
  closure_7 = stateFromStores.useEffectEvent(() => {
    const config = stateFromStoresObject.config;
    const tmp = null != config && null != first;
    if (tmp) {
      const obj = AnalyticsUtilsDefault;
      obj.track(AnalyticEvents.TYPING_INDICATOR_STYLE_SEEN, getViewedTypingIndicatorStyleAnalyticsDefault(channel, first, config));
    }
  });
  const items3 = [tmp9, , ];
  ({ id: arr4[1], type: arr4[2] } = channel);
  const effect = stateFromStores.useEffect(() => {
    const tmp = closure_6;
    if (tmp) {
      closure_7();
    }
  }, items3);
  const tmp4Result = transitionState(cleanUp[19]);
  analyticsLocations = tmp4Result(tmp4(tmp2[20]).CHAT_TYPING_INDICATOR).analyticsLocations;
  const items4 = [stateFromStoresObject, first, channel, analyticsLocations];
  const callback = stateFromStores.useCallback(() => {
    const config = stateFromStoresObject.config;
    const tmp = null != config && null != first;
    if (tmp) {
      const obj = AnalyticsUtilsDefault;
      obj.track(AnalyticEvents.TYPING_INDICATOR_STYLE_CLICKED, getViewedTypingIndicatorStyleAnalyticsDefault(channel, first, config));
    }
    const obj2 = openCustomTypingIndicatorAnnounceActionSheet;
    const result = obj2.openCustomTypingIndicatorAnnounceActionSheet(analyticsLocations);
  }, items4);
  const tmpResult6 = tmp(cleanUp[22]);
  sharedValue = tmpResult6.useSharedValue(undefined);
  const items5 = [sharedValue];
  const callback1 = stateFromStores.useCallback((nativeEvent) => {
    const result = sharedValue.set(nativeEvent.nativeEvent.layout);
  }, items5);
  const tmpResult7 = tmp(cleanUp[23]);
  const tmp15 = closure_15(tmpResult7.useToken(transitionState(cleanUp[13]).modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING));
  const tmpResult8 = tmp(cleanUp[22]);
  sharedValue1 = tmpResult8.useSharedValue(0);
  const items6 = [cleanUp, transitionState, sharedValue1];
  const effect1 = stateFromStores.useEffect(() => {
    if (transitionState === native.TransitionStates.YEETED) {
      const result = sharedValue1.set(0);
      cleanUp();
    }
  }, items6);
  const items7 = [closure_16, sharedValue];
  let c0;
  [tmp19, tmp20] = items7;
  const tmpResult9 = tmp(cleanUp[22]);
  class TypingIndicatorTsx1 {
    constructor() {
      return _undefined.get();
    }
  }
  const items8 = [tmp20];
  TypingIndicatorTsx1.__closure = items8;
  TypingIndicatorTsx1.__workletHash = 14813085565405;
  TypingIndicatorTsx1.__initData = tmp19;
  const items9 = [closure_17, sharedValue1, , ];
  const useAnimatedReaction = tmpResult9.useAnimatedReaction;
  items9[2] = tmp(cleanUp[25]).withSpring;
  items9[3] = tmp(cleanUp[26]).springStandard;
  c0 = undefined;
  let c1;
  let c2;
  [tmp21, tmp22, tmp23, tmp24] = items9;
  class TypingIndicatorTsx2 {
    constructor(arg0, arg1) {
      let tmp = arg0 !== arg1 && null != arg0;
      if (tmp) {
        const y = arg0.y;
        const height = arg0.height;
        const toFixedResult = y.toFixed(2);
        tmp = toFixedResult === height.toFixed(2);
      }
      if (tmp) {
        const result = _undefined.set(_undefined2(-arg0.height, c2, "respect-motion-settings"));
      }
    }
  }
  const items10 = [tmp22, tmp23, tmp24];
  TypingIndicatorTsx2.__closure = items10;
  TypingIndicatorTsx2.__workletHash = 3866076667250;
  TypingIndicatorTsx2.__initData = tmp21;
  const animatedReaction = useAnimatedReaction(TypingIndicatorTsx1, TypingIndicatorTsx2);
  const YEETED = tmp(tmp2[24]).TransitionStates.YEETED;
  const items11 = [closure_18, sharedValue, sharedValue1, transitionState, YEETED];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  [tmp26, tmp27, tmp28, tmp29, tmp30] = items11;
  const tmpResult10 = tmp(cleanUp[22]);
  class TypingIndicatorTsx3 {
    constructor() {
      let height;
      let items;
      let num;
      const value = _undefined.get();
      if (0 === _undefined2.get()) {
        num = 0;
      } else {
        num = 1;
      }
      const obj2 = { opacity: num, top: height, transform: items };
      height = undefined;
      if (value != null) {
        height = value.height;
      }
      items = [{ translateY: obj.get() }];
      ({ translateY: _undefined2.get() });
      return obj2;
    }
  }
  const items12 = [tmp27, tmp28, tmp29, tmp30];
  TypingIndicatorTsx3.__closure = items12;
  TypingIndicatorTsx3.__workletHash = 9477893416120;
  TypingIndicatorTsx3.__initData = tmp26;
  const animatedStyle = tmpResult10.useAnimatedStyle(TypingIndicatorTsx3);
  let obj3 = { style: items13, onLayout: callback1, children: closure_14(first, obj4) };
  items13 = [tmp15.typingWrapper, animatedStyle];
  obj4 = { style: tmp15.wrapperHoriz, children: items15 };
  const obj5 = { style: tmp15.horiz, children: tmp33Result };
  View = tmp4(tmp2[22]).View;
  if (null != stateFromStoresObject.config) {
    const obj6 = { config: null, username: null, onPress: callback };
    ({ config: obj13.config, name: obj13.username } = stateFromStoresObject);
    tmp33Result = tmp32(tmp4(tmp2[27]), obj6);
  } else {
    let tmp32Result3 = null;
    const tmp35 = closure_13;
    if (null != tmp5Result) {
      tmp32Result3 = tmp32(tmp(tmp2[28]).Ellipsis, {});
    }
    const obj7 = { children: items14 };
    items14 = [tmp32Result3, ];
    const obj8 = { style: tmp15.text, lineClamp: 1, maxFontSizeMultiplier: 2, variant: "body-xs/medium", color: "interactive-text-default", includeFontPadding: true, ellipsizeMode: "tail", children: tmp5Result };
    items14[1] = closure_12(tmp(cleanUp[29]).Text, obj8);
    tmp33Result = tmp33(tmp35, obj7);
  }
  items15 = [closure_12(first, obj5), ];
  let tmp32Result4 = null;
  if (channel.rateLimitPerUser > 0) {
    const obj9 = { channel, hasTypingText: null != tmp5Result, slowmodeType: analyticsLocations.SendMessage };
    tmp32Result4 = tmp32(tmp4(tmp2[30]), obj9);
  }
  items15[1] = tmp32Result4;
  return closure_12(View, obj3);
}
function renderTypingIndicator(arg0, arg1, transitionState, cleanUp) {
  const obj = { transitionState, cleanUp };
  const merged = Object.assign(arg1);
  return authStore2(TypingIndicatorInner, obj, arg0);
}
let View = react_native.View;
let closure_5 = useChatBottomManagerUIStore.useChatShowingAutoComplete;
const SlowmodeType = SlowmodeStore.SlowmodeType;
const AnalyticEvents = Constants.AnalyticEvents;
({ jsx: closure_12, Fragment: map1, jsxs: closure_14 } = Fragment);
let closure_15 = createStyles.createStyles((arg0) => {
  const obj = { typingWrapper: { paddingTop: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_PADDING_TOP, paddingBottom: 4, paddingHorizontal: 16, alignSelf: "stretch", backgroundColor: "transparent", paddingRight: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING, paddingLeft: 2 * arg0 }, wrapperHoriz: { justifyContent: "space-between", flexDirection: "row", alignItems: "center" }, horiz: { marginRight: nativeDefault.space.PX_8, alignItems: "center", flexDirection: "row", flex: 1 }, text: { flex: 1 } };
  ({ paddingTop: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_PADDING_TOP, paddingBottom: 4, paddingHorizontal: 16, alignSelf: "stretch", backgroundColor: "transparent", paddingRight: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING, paddingLeft: 2 * arg0 });
  ({ marginRight: nativeDefault.space.PX_8, alignItems: "center", flexDirection: "row", flex: 1 });
  return obj;
});
let closure_16 = { code: "(function TypingIndicatorTsx1(){let[typingIndicatorLayout]=this.__closure;return typingIndicatorLayout.get();})" };
let closure_17 = { code: "(function TypingIndicatorTsx2(current,prev){let[translateYValue,withSpring,springStandard]=this.__closure;if(current===prev)return;if(current==null)return;if(current.y.toFixed(2)!==current.height.toFixed(2))return;translateYValue.set(withSpring(-current.height,springStandard,'respect-motion-settings'));})" };
let closure_18 = { code: "(function TypingIndicatorTsx3(){let[typingIndicatorLayout,translateYValue,transitionState,workletTransitionStatesYeeted]=this.__closure;const layout=typingIndicatorLayout.get();return{opacity:translateYValue.get()===0||transitionState===workletTransitionStatesYeeted?0:1,top:layout===null||layout===void 0?void 0:layout.height,transform:[{translateY:translateYValue.get()}]};})" };
const memoResult = react.memo(function TypingIndicator(channel) {
  channel = channel.channel;
  let tmp = closure_5(channel.screenIndex);
  let closure_1 = tmp;
  let typingUserIds;
  let stateFromStores1;
  let id = channel.id;
  let obj = typingUserIds(stateFromStores1[10]);
  typingUserIds = obj.useTypingUserIds(id, 4);
  let items = [DevSettingsStore];
  const obj2 = typingUserIds(stateFromStores1[11]);
  const stateFromStores = obj2.useStateFromStores(items, f107549);
  const items1 = [UserStore];
  const obj3 = typingUserIds(stateFromStores1[11]);
  stateFromStores1 = obj3.useStateFromStores(items1, f107550);
  const items2 = [stateFromStores, stateFromStores1, typingUserIds];
  const memo = react.useMemo(() => {
    const tmp = stateFromStores;
    if (tmp) {
      let tmp4;
      if (null != stateFromStores1) {
        const items = [tmp2];
        tmp4 = items;
      }
      return tmp4;
    }
    tmp4 = typingUserIds;
  }, items2);
  const items3 = [channel, memo, tmp];
  const memo1 = react.useMemo(() => {
    let tmp3 = channel.rateLimitPerUser > 0;
    const tmp = channel;
    const tmp2 = closure_1;
    if (!tmp3) {
      tmp3 = arr.length > 0;
    }
    if (tmp3) {
      tmp3 = !tmp2;
    }
    let tmp4;
    if (tmp3) {
      tmp4 = { channel: tmp, typingUserIds: memo };
      const obj = { channel: tmp, typingUserIds: memo };
    }
    return tmp4;
  }, items3);
  const obj4 = { item: memo1, renderItem: renderTypingIndicator };
  return closure_12(typingUserIds(stateFromStores1[24]).TransitionItem, obj4);
});
let result = size.fileFinishedImporting("modules/chat/native/TypingIndicator.tsx");

export default memoResult;
export function hasTypingIndicatorContent(channel, typingUserIdsForDisplay, arg2) {
  return (channel.rateLimitPerUser > 0 || typingUserIdsForDisplay.length > 0) && !arg2;
}
export function useTypingUserIdsForDisplay(id, arg1) {
  let stateFromStores1;
  let typingUserIds;
  const obj = typingUserIds(stateFromStores1[10]);
  typingUserIds = obj.useTypingUserIds(id, arg1);
  const items = [DevSettingsStore];
  const obj2 = typingUserIds(stateFromStores1[11]);
  const stateFromStores = obj2.useStateFromStores(items, f107549);
  const items1 = [UserStore];
  const obj3 = typingUserIds(stateFromStores1[11]);
  stateFromStores1 = obj3.useStateFromStores(items1, f107550);
  const items2 = [stateFromStores, stateFromStores1, typingUserIds];
  return react.useMemo(() => {
    const tmp = stateFromStores;
    if (tmp) {
      let tmp4;
      if (null != stateFromStores1) {
        const items = [tmp2];
        tmp4 = items;
      }
      return tmp4;
    }
    tmp4 = typingUserIds;
  }, items2);
}
