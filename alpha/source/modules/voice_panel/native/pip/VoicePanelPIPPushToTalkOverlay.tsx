// Module ID: 20469
// Function ID: 20470
// Name: VoicePanelPIPPushToTalkOverlay
// Dependencies: [32, 19, 17, 2139, 11800, 21, 1661, 6806, 1189, 5327, 575, 11787, 11810, 11799, 20470, 1382, 5866, 20310, 7119, 1714, 1114, 20471, 2]
// Exports: default

// Module 20469 (VoicePanelPIPPushToTalkOverlay)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import _mod1714 from "module_1714" /* 1714 */;
import NativeViewDefault from "NativeView" /* 6806 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7119 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11800 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import MediaEngineStore from "MediaEngineStore" /* 2139 */;
import Fragment from "Fragment" /* 21 */;
import module_1661_mod from "module_1661" /* 1661 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size_mod from "module_2" /* 2 */;

let flag, importDefault, tmp3;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let size;
const StyleSheet = react_native.StyleSheet;
const PUSH_TO_TALK_PIP_PHYSICS = VoicePanelConstants.PUSH_TO_TALK_PIP_PHYSICS;
({ jsx: metroImportDefault, Fragment: metroImportAll, jsxs: c9 } = Fragment);
let module_1661 = module_1661_mod;
const NativeView = module_1661.createAnimatedComponent(NativeViewDefault);
module_1661 = module_1661_mod;
let closure_11 = module_1661.createAnimatedComponent(native.Icon);
const hitSlop = { top: 6, bottom: 6, left: 6, right: 6 };
let createStyles = createStyles_mod;
let obj = { iconContainer: size, overlay: obj2 };
size = { position: "absolute", width: 32, height: 32, alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.round };
createStyles = createStyles.createStyles;
obj2 = { backgroundColor: nativeDefault.colors.BLACK };
const merged = Object.assign(StyleSheet.absoluteFillObject);
let closure_13 = createStyles(obj);
let closure_14 = { code: "(function VoicePanelPIPPushToTalkOverlayTsx1(){let[isPushingToTalk,EXPANDED_ICON_SIZE,BASE_ICON_SIZE,withSpring,PUSH_TO_TALK_PIP_PHYSICS,white]=this.__closure;const padding=isPushingToTalk.get()?8*EXPANDED_ICON_SIZE/BASE_ICON_SIZE+8:8;return{right:withSpring(padding,PUSH_TO_TALK_PIP_PHYSICS),bottom:withSpring(padding,PUSH_TO_TALK_PIP_PHYSICS),transform:[{scale:withSpring(isPushingToTalk.get()?EXPANDED_ICON_SIZE/BASE_ICON_SIZE:1,PUSH_TO_TALK_PIP_PHYSICS)}],backgroundColor:withSpring(isPushingToTalk.get()?white:'rgba(0, 0, 0, 0.54)',PUSH_TO_TALK_PIP_PHYSICS)};})" };
let closure_15 = { code: "(function VoicePanelPIPPushToTalkOverlayTsx2(){let[withSpring,isPushingToTalk,black,white,PUSH_TO_TALK_PIP_PHYSICS]=this.__closure;return{tintColor:withSpring(isPushingToTalk.get()?black:white,PUSH_TO_TALK_PIP_PHYSICS)};})" };
let closure_16 = { code: "(function VoicePanelPIPPushToTalkOverlayTsx3(){let[withSpring,isPushingToTalk,PUSH_TO_TALK_PIP_PHYSICS,getVoicePanelPIPBorderRadius,workletPipStateWidth,workletPipStateHeight,isDockEnabled]=this.__closure;return{opacity:withSpring(isPushingToTalk.get()?0.5:0,PUSH_TO_TALK_PIP_PHYSICS),borderRadius:getVoicePanelPIPBorderRadius(workletPipStateWidth,workletPipStateHeight,isDockEnabled)};})" };
let closure_17 = { code: "(function VoicePanelPIPPushToTalkOverlayTsx4(event,success){let[scheduleOnRN,handlePushToTalk]=this.__closure;if(!success){return;}scheduleOnRN(handlePushToTalk,false);})" };
let closure_18 = { code: "(function VoicePanelPIPPushToTalkOverlayTsx5(){let[scheduleOnRN,handlePushToTalk]=this.__closure;scheduleOnRN(handlePushToTalk,true);})" };
let closure_19 = { code: "(function VoicePanelPIPPushToTalkOverlayTsx6(){let[scheduleOnRN,handlePushToTalk]=this.__closure;scheduleOnRN(handlePushToTalk,false);})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelPIPPushToTalkOverlay.tsx");

export default function VoicePanelPIPPushToTalkOverlay() {
  let accessibilityActions;
  let c1;
  let callback1;
  let closure_0;
  let closure_1;
  let height;
  let intl;
  let items13;
  let items14;
  let items15;
  let mediaEngine;
  let obj7;
  let obj8;
  let onAccessibilityAction;
  let require;
  let tmp12;
  let tmp13;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp8;
  let width;
  let tmp = require;
  const tmp2 = accessibilityActions;
  let obj = require("VoicePanelPIPStateContext");
  const pIPState = obj.usePIPState();
  const obj2 = callback1;
  const tmp4 = importDefault;
  const isDockEnabled = callback1.useContext(require("VoicePanelStateContext")).isDockEnabled;
  const tmp5 = closure_13();
  const obj3 = require("module_1661");
  const sharedValue = obj3.useSharedValue(false);
  const tmp7 = onAccessibilityAction(callback1.useState(false), 2);
  [tmp8, c1] = tmp7;
  let closure_2 = callback1.useRef(false);
  let items = [sharedValue];
  const callback = callback1.useCallback((current) => {
    if (current !== ref.current) {
      ref.current = current;
      const obj = sharedValue(accessibilityActions[11]);
      obj.setPushToTalkState(mediaEngine.getMediaEngine(), current);
      const result = sharedValue.set(current);
      _undefined(current);
    }
  }, items);
  let items1 = [callback];
  const effect = callback1.useEffect(() => () => callback(false), items1);
  let items2 = [sharedValue, tmp8, callback];
  const tmp11 = onAccessibilityAction(items2, 3);
  [tmp12, tmp13] = tmp11;
  require = tmp13;
  const tmp14 = tmp11[2];
  importDefault = tmp14;
  const tmp15 = require("usePushToTalkAccessibilityActions")(tmp13, tmp14);
  accessibilityActions = tmp15.accessibilityActions;
  onAccessibilityAction = tmp15.onAccessibilityAction;
  let items3 = [tmp14, tmp13];
  callback1 = callback1.useCallback(() => closure_1(!_require), items3);
  let items4 = [accessibilityActions];
  let items5 = [callback1, onAccessibilityAction];
  const memo = callback1.useMemo(() => {
    let items;
    const obj = PlatformUtils;
    if (obj.isIOS()) {
      items = accessibilityActions;
    } else {
      items = [{ name: "activate" }];
      HermesBuiltin.arraySpread(items, accessibilityActions, 1);
    }
    return items;
  }, items4);
  const callback2 = callback1.useCallback((nativeEvent) => {
    if ("activate" !== nativeEvent.nativeEvent.actionName) {
      onAccessibilityAction(nativeEvent);
    } else {
      callback1();
    }
  }, items5);
  const WHITE = require("native").unsafe_rawColors.WHITE;
  const BLACK = require("native").unsafe_rawColors.BLACK;
  const items6 = [closure_14, tmp12, 48, 32, , , ];
  const useAnimatedStyle = require("module_1661").useAnimatedStyle;
  require("module_1661");
  items6[4] = require("spring/spring").withSpring;
  items6[5] = PUSH_TO_TALK_PIP_PHYSICS;
  items6[6] = WHITE;
  let c0;
  c1 = undefined;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27] = items6;
  class VoicePanelPIPPushToTalkOverlayTsx1 {
    constructor() {
      let items;
      let str;
      let num = 8;
      if (_undefined.get()) {
        num = 8 * c1 / c2 + 8;
      }
      const rect = { right: _undefined2(num, c4), bottom: _undefined2(num, c4), transform: items, backgroundColor: _undefined2(str, c4) };
      let num2 = 1;
      if (_undefined.get()) {
        num2 = c1 / c2;
      }
      items = [{ scale: _undefined2(num2, c4) }];
      str = "rgba(0, 0, 0, 0.54)";
      ({ scale: _undefined2(num2, c4) });
      if (_undefined.get()) {
        str = c5;
      }
      return rect;
    }
  }
  const items7 = [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27];
  VoicePanelPIPPushToTalkOverlayTsx1.__closure = items7;
  VoicePanelPIPPushToTalkOverlayTsx1.__workletHash = 2861747547438;
  VoicePanelPIPPushToTalkOverlayTsx1.__initData = tmp21;
  const animatedStyle = useAnimatedStyle(VoicePanelPIPPushToTalkOverlayTsx1);
  const items8 = [closure_15, , , , , ];
  const useAnimatedStyle2 = tmp(tmp2[6]).useAnimatedStyle;
  tmp(tmp2[6]);
  items8[1] = tmp(tmp2[16]).withSpring;
  items8[2] = tmp12;
  items8[3] = BLACK;
  items8[4] = WHITE;
  items8[5] = PUSH_TO_TALK_PIP_PHYSICS;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35] = items8;
  class VoicePanelPIPPushToTalkOverlayTsx2 {
    constructor() {
      const obj = { tintColor: _undefined(_undefined.get() ? c2 : c3, c4) };
      return obj;
    }
  }
  const items9 = [tmp31, tmp32, tmp33, tmp34, tmp35];
  VoicePanelPIPPushToTalkOverlayTsx2.__closure = items9;
  VoicePanelPIPPushToTalkOverlayTsx2.__workletHash = 7041857478120;
  VoicePanelPIPPushToTalkOverlayTsx2.__initData = tmp30;
  const animatedStyle2 = useAnimatedStyle2(VoicePanelPIPPushToTalkOverlayTsx2);
  ({ height, width } = pIPState);
  const items10 = [closure_16, , , , , , , ];
  const useAnimatedStyle3 = tmp(tmp2[6]).useAnimatedStyle;
  tmp(tmp2[6]);
  items10[1] = tmp(tmp2[16]).withSpring;
  items10[2] = tmp12;
  items10[3] = PUSH_TO_TALK_PIP_PHYSICS;
  items10[4] = tmp(tmp2[17]).getVoicePanelPIPBorderRadius;
  items10[5] = width;
  items10[6] = height;
  items10[7] = isDockEnabled;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  let c6;
  [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45] = items10;
  class VoicePanelPIPPushToTalkOverlayTsx3 {
    constructor() {
      let num = 0;
      const tmp = c0;
      if (_undefined.get()) {
        num = 0.5;
      }
      const obj = { opacity: tmp(num, c2), borderRadius: _undefined2(c4, c5, c6) };
      return obj;
    }
  }
  const items11 = [tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45];
  VoicePanelPIPPushToTalkOverlayTsx3.__closure = items11;
  VoicePanelPIPPushToTalkOverlayTsx3.__workletHash = 2448236130450;
  VoicePanelPIPPushToTalkOverlayTsx3.__initData = tmp38;
  const items12 = [tmp14];
  const animatedStyle3 = useAnimatedStyle3(VoicePanelPIPPushToTalkOverlayTsx3);
  const obj5 = { pointerEvents: "none", style: items13 };
  items13 = [tmp5.overlay, animatedStyle3];
  const obj4 = { children: items14 };
  const memo1 = obj2.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp5;
    let tmp6;
    let tmp7;
    let tmp = require;
    const Gesture = LegacyBaseButton.Gesture;
    const Exclusive = Gesture.Exclusive;
    const Gesture2 = LegacyBaseButton.Gesture;
    const TapResult = Gesture2.Tap();
    const items = [closure_17, , ];
    const onEnd = TapResult.maxDistance(30).onEnd;
    TapResult.maxDistance(30);
    items[1] = _mod1714.scheduleOnRN;
    items[2] = closure_1;
    let c0;
    let c1;
    [tmp5, tmp6, tmp7] = items;
    class VoicePanelPIPPushToTalkOverlayTsx4 {
      constructor(arg0, arg1) {
        tmp = arg1;
        if (tmp) {
          tmp2 = closure_0;
          tmp3 = closure_1;
          flag = false;
          tmp4 = closure_0(closure_1, false);
        }
        return;
      }
    }
    const items1 = [tmp6, tmp7];
    VoicePanelPIPPushToTalkOverlayTsx4.__closure = items1;
    VoicePanelPIPPushToTalkOverlayTsx4.__workletHash = 8199148800599;
    VoicePanelPIPPushToTalkOverlayTsx4.__initData = tmp5;
    const onEndResult = onEnd(VoicePanelPIPPushToTalkOverlayTsx4);
    const Gesture3 = LegacyBaseButton.Gesture;
    const PanResult = Gesture3.Pan();
    const maxPointersResult = PanResult.maxPointers(1);
    const result = maxPointersResult.shouldCancelWhenOutside(false);
    const items2 = [closure_18, , ];
    const onBegin = result.onBegin;
    items2[1] = _mod1714.scheduleOnRN;
    items2[2] = closure_1;
    c0 = undefined;
    c1 = undefined;
    [tmp10, tmp11, tmp12] = items2;
    class VoicePanelPIPPushToTalkOverlayTsx5 {
      constructor() {
        tmp = closure_0(closure_1, true);
        return;
      }
    }
    const items3 = [tmp11, tmp12];
    VoicePanelPIPPushToTalkOverlayTsx5.__closure = items3;
    VoicePanelPIPPushToTalkOverlayTsx5.__workletHash = 1980257520389;
    VoicePanelPIPPushToTalkOverlayTsx5.__initData = tmp10;
    const items4 = [closure_19, , ];
    const onFinalize = onBegin(VoicePanelPIPPushToTalkOverlayTsx5).onFinalize;
    onBegin(VoicePanelPIPPushToTalkOverlayTsx5);
    items4[1] = _mod1714.scheduleOnRN;
    items4[2] = closure_1;
    c0 = undefined;
    c1 = undefined;
    [tmp14, tmp15, tmp16] = items4;
    class VoicePanelPIPPushToTalkOverlayTsx6 {
      constructor() {
        tmp = closure_0(closure_1, false);
        return;
      }
    }
    const items5 = [tmp15, tmp16];
    VoicePanelPIPPushToTalkOverlayTsx6.__closure = items5;
    VoicePanelPIPPushToTalkOverlayTsx6.__workletHash = 12119923250285;
    VoicePanelPIPPushToTalkOverlayTsx6.__initData = tmp14;
    return Exclusive(onEndResult, onFinalize(VoicePanelPIPPushToTalkOverlayTsx6));
  }, items12);
  items14 = [closure_7(NativeView, obj5), ];
  const obj6 = { gesture: memo1, children: closure_7(NativeView, obj7) };
  obj7 = { style: items15, hitSlop, accessible: true, accessibilityLabel: intl.string(tmp(tmp2[20]).t.Q8gkVL), accessibilityRole: "togglebutton", accessibilityState: { checked: tmp13 }, accessibilityActions: memo, onAccessibilityAction: callback2, onAccessibilityTap: callback1, children: closure_7(closure_11, obj8) };
  items15 = [tmp5.iconContainer, animatedStyle];
  const GestureDetector = tmp(tmp2[18]).GestureDetector;
  intl = tmp(tmp2[20]).intl;
  obj8 = { style: animatedStyle2, size: tmp(tmp2[8]).Icon.Sizes.SMALL_20, source: tmp4(tmp2[21]), disableColor: true };
  items14[1] = closure_7(GestureDetector, obj6);
  return closure_9(closure_8, obj4);
};
