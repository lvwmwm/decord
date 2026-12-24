// Module ID: 20481
// Function ID: 20482
// Name: VoicePanelUI
// Dependencies: [32, 19, 17, 5578, 9135, 8181, 12117, 12115, 5592, 12118, 21, 3, 5936, 5398, 575, 1662, 1634, 12116, 1637, 7189, 10150, 1715, 12121, 20482, 5836, 20483, 12155, 20411, 5916, 12123, 14799, 13494, 12127, 20467, 13547, 5710, 20484, 6162, 20486, 20487, 7834, 7861, 1266, 20488, 7826, 20489, 20510, 20543, 20548, 20551, 20552, 10110, 20553, 20555, 20565, 20574, 2]

// Module 20481 (VoicePanelUI)
import LoggerDefault from "Logger" /* 3 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import _mod1662 from "module_1662" /* 1662 */;
import CallConstants from "CallConstants" /* 5592 */;
import spring_spring from "spring/spring" /* 5936 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7834 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import VoicePanelControlsConstants from "VoicePanelControlsConstants" /* 12115 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 12116 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 12118 */;
import useWindowDimensionsSharedValueDefault from "useWindowDimensionsSharedValue" /* 13494 */;
import useGlobalStatusIndicatorState from "useGlobalStatusIndicatorState" /* 14799 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5578 */;
import AppFreezeStore from "AppFreezeStore" /* 9135 */;
import VoicePanelStore from "VoicePanelStore" /* 8181 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12117 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import MetaQuestUtils from "MetaQuestUtils" /* 1634 */;
import size_mod from "module_2" /* 2 */;

const module_1662 = _mod1662;
let _Math5, _Math6, _require, absolute, absolute1, absoluteY, activateResult, active, dependencyMap, diff1, diff2, failResult, flag, flag2, flag3, flag4, flag5, floor, max, maxResult, num2, num3, num4, num5, num6, obj1, point, point1, result4, result5, set, set2, set2Result, state, tmp27Result, tmp27Result1, value1, velocityY;

let DEFAULT_BORDER_RADIUS;
let DEFAULT_BORDER_RADIUS_PIP;
let DRAWER_SPRING_PHYSICS;
let LAYOUT_PHYSICS;
let MODE_CHANGE_PHYSICS;
let ScrollView;
let VOICE_PANEL_CHUNK_DIVISOR;
let c10;
let closure_14;
let closure_18;
let closure_19;
let closure_20;
let metroRequire;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let tmp;
let tmp10;
let tmp13;
let tmp14;
let tmp19;
let tmp2;
let tmp20;
let tmp21;
let tmp22;
let tmp3;
let tmp7;
let tmp8;
let tmp9;
let unpackModuleId;
const _mod1715 = tmp3(1715);
const ExternalPipDefault = tmp(5710);
const ReleaseChannelUtils = tmp3(6162);
const closeVoicePanelsDefault = tmp2(10110);
const cheapWorkletShallowEqual = tmp3(10150);
const updateSharedValueIfChangedDefault = tmp(12121);
const calculateVoicePanelHeaderSpecsDefault = tmp2(12123);
const VoicePanelPIPStateContext = tmp3(12127);
const roundToNearestPixelDefault = tmp(13547);
const PanelSizeUtils = tmp3(20467);
const useControlsLockDefault = tmp2(20482);
const VoicePanelDockSheet = tmp3(20484);
const VoicePanelDockSheetLayersDefault = tmp(20486);
const voicePanelLayoutTransitionDefault = tmp(20487);
const useControlsHoverGestureDefault = tmp2(20488);
const VoicePanelHeaderDefault = tmp2(20489);
const VoicePanelCardViewDefault = tmp2(20510);
const VoicePanelPreJoinContentDefault = tmp2(20543);
const VoicePanelVoiceChannelAppDefault = tmp2(20548);
const VoicePanelSystemUIManagerDefault = tmp2(20551);
const VoicePanelAccessibilityViewDefault = tmp2(20552);
const VoicePanelDismissableContentDefault = tmp2(20553);
const VoicePanelControlsDefault = tmp2(20574);
function NOOP() {

}
function log() {
  const items = [...HermesBuiltin.copyRestArgs()];
  log.log.apply(items);
}
function AnimatedWrapper(arg0) {
  let DISMISSED;
  let PANEL;
  let View3;
  let children;
  let connected;
  let controlsSpecs;
  let dockEntryProgress;
  let dockHeight;
  let dockMinimizeProgress;
  let dockPressProgress;
  let dockSheetLeft;
  let dockSheetWidth;
  let focused;
  let isDockConnected;
  let isDockEnabled2;
  let isHeldElsewhere;
  let items22;
  let mode;
  let obj7;
  let preJoinContentSize;
  let safeArea;
  let sheetExitProgress;
  let sheetMorphOrigin;
  let tmp101;
  let tmp102;
  let tmp106;
  let tmp107;
  let tmp108;
  let tmp113;
  let tmp114;
  let tmp116;
  let tmp117;
  let tmp118;
  let tmp12;
  let tmp121Result;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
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
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp56;
  let tmp57;
  let tmp58;
  let tmp59;
  let tmp60;
  let tmp61;
  let tmp65;
  let tmp66;
  let tmp67;
  let tmp68;
  let tmp69;
  let tmp7;
  let tmp70;
  let tmp71;
  let tmp72;
  let tmp73;
  let tmp74;
  let tmp75;
  let tmp76;
  let tmp77;
  let tmp8;
  let tmp80;
  let tmp81;
  let tmp82;
  let tmp83;
  let tmp84;
  let tmp85;
  let tmp86;
  let tmp87;
  let tmp88;
  let tmp89;
  let tmp90;
  let tmp91;
  let tmp92;
  let tmp93;
  let tmp94;
  let tmp95;
  let tmp96;
  let useReducedMotion;
  let windowDimensions;
  let wrapperDimensions;
  let wrapperOffset;
  let wrapperSurfaceLayerStyles;
  let wrapperSurfaceStyles;
  let wrapperTransformStyles;
  ({ wrapperOffset, children } = arg0);
  let obj = react;
  let tmp = importDefault;
  let tmp2 = dependencyMap;
  let animatedStyle;
  let animatedStyle2;
  let animatedStyle3;
  const isDockEnabled = react.useContext(VoicePanelStateContextDefault).isDockEnabled;
  obj2 = useGlobalStatusIndicatorState;
  const height = obj2.useGlobalStatusIndicatorState().height;
  const tmp4 = closure_27();
  _require = tmp4;
  const context = react.useContext(VoicePanelStateContextDefault);
  ({ wrapperDimensions, connected, dockPressProgress, dockSheetLeft, dockSheetWidth, sheetMorphOrigin, isDockConnected, isDockEnabled: isDockEnabled2, dockMinimizeProgress, mode, windowDimensions, controlsSpecs, dockEntryProgress, dockHeight, focused, isHeldElsewhere, preJoinContentSize, safeArea, sheetExitProgress, useReducedMotion } = context);
  let tmp6 = useWindowDimensionsSharedValueDefault({ ignoreKeyboard: true });
  let obj3 = _mod1662;
  let items = [closure_53, controlsSpecs];
  let c0;
  [tmp7, tmp8] = items;
  class VoicePanelUITsx26 {
    constructor() {
      return _undefined.get().height;
    }
  }
  let items1 = [tmp8];
  VoicePanelUITsx26.__closure = items1;
  VoicePanelUITsx26.__workletHash = 10614477099225;
  VoicePanelUITsx26.__initData = tmp7;
  const derivedValue = obj3.useDerivedValue(VoicePanelUITsx26);
  ({ DISMISSED, PANEL } = VoicePanelModes);
  const tmp3Result = VoicePanelPIPStateContext;
  const pIPState = tmp3Result.usePIPState();
  const PIP = VoicePanelModes.PIP;
  let items2 = [closure_54, mode, connected, isHeldElsewhere, windowDimensions, safeArea, focused, pIPState, derivedValue, preJoinContentSize, height];
  c0 = undefined;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22] = items2;
  const tmp3Result8 = _mod1662;
  class VoicePanelUITsx27 {
    constructor() {
      let value;
      const obj = { modeToSet: _undefined.get(), connected: value, windowWidth: _undefined4.get().width, windowHeight: _undefined4.get().height, safeArea: _undefined5.get(), focused: _undefined6.get(), pipState, controlsHeight: _undefined7.get(), preJoinContentSize: _undefined8.get(), globalStatusIndicatorHeight };
      value = _undefined2.get() || _undefined3.get();
      return obj;
    }
  }
  let items3 = [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22];
  VoicePanelUITsx27.__closure = items3;
  VoicePanelUITsx27.__workletHash = 14624497623411;
  VoicePanelUITsx27.__initData = tmp12;
  let items4 = [closure_55, , , , , , , , , , , , ];
  const useAnimatedReaction = tmp3Result8.useAnimatedReaction;
  items4[1] = cheapWorkletShallowEqual.cheapWorkletShallowEqual;
  items4[2] = PIP;
  items4[3] = isDockEnabled2;
  items4[4] = wrapperDimensions;
  items4[5] = PANEL;
  items4[6] = updateSharedValueIfChangedDefault;
  items4[7] = wrapperOffset;
  items4[8] = PanelSizeUtils.getMaxPanelWidth;
  items4[9] = PanelSizeUtils.getPanelX;
  items4[10] = roundToNearestPixelDefault;
  items4[11] = DISMISSED;
  items4[12] = windowDimensions;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  let c10;
  let c11;
  [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35] = items4;
  class VoicePanelUITsx28 {
    constructor(arg0, windowHeight) {
      let connected;
      let controlsHeight;
      let drawerX;
      let drawerY;
      let modeToSet;
      let preJoinContentSize;
      let safeArea;
      let windowWidth;
      const tmp = c0;
      const tmp2 = windowHeight;
      if (!tmp(arg0, tmp2)) {
        ({ modeToSet, connected, windowWidth, windowHeight, safeArea } = arg0);
        ({ controlsHeight, preJoinContentSize, globalStatusIndicatorHeight } = arg0);
        let tmp6 = null == windowHeight;
        if (!tmp6) {
          tmp6 = windowHeight === windowHeight.windowHeight && windowWidth === windowHeight.windowWidth && safeArea.top === windowHeight.safeArea.top && safeArea.bottom === windowHeight.safeArea.bottom && safeArea.left === windowHeight.safeArea.left && safeArea.right === windowHeight.safeArea.right;
        }
        const value = _undefined.get();
        ({ drawerX, drawerY } = value);
        const diff = windowHeight - globalStatusIndicatorHeight;
        if (modeToSet === c4) {
          if (connected) {
            obj2 = { drawerWidth: windowWidth, drawerHeight: diff, drawerX: 0, drawerY: 0, animated: tmp6, mode: modeToSet };
            _undefined2(_undefined, obj2);
            _undefined2(c6, { gestureActive: false });
          } else {
            const obj3 = { windowWidth, connected, safeAreaLeft: null, safeAreaRight: null };
            ({ left: obj5.safeAreaLeft, right: obj5.safeAreaRight } = safeArea);
            const tmp22 = _undefined3(obj3);
            const _Math = Math;
            const obj4 = { drawerWidth: tmp22, drawerHeight: diff, drawerX: _undefined4(windowWidth, tmp22), drawerY: _undefined5(Math.max(diff - preJoinContentSize - controlsHeight - safeArea.bottom, diff - 0.8 * diff)), animated: tmp6, mode: modeToSet };
            _undefined4(windowWidth, tmp22);
            _undefined2(_undefined, obj4);
          }
        } else {
          if (modeToSet === c1) {
            const tmp11 = c2;
            if (tmp11) {
              const obj6 = { drawerWidth: windowWidth, drawerHeight: diff, drawerX: 0, drawerY: 0, animated: tmp6, mode: modeToSet };
              _undefined2(_undefined, obj6);
            }
          }
          if (modeToSet === c10) {
            const tmp13 = c2 && _undefined.get().mode === c1;
            if (!connected) {
              let obj7;
              if (!tmp13) {
                obj7 = { drawerY: _undefined6.get().height + 60, mode: modeToSet };
              }
              _undefined2(_undefined, obj7);
              _undefined2(c6, { gestureActive: false, x: 0, y: 0 });
            }
            obj7 = { mode: modeToSet };
            const obj13 = { mode: modeToSet };
          }
        }
      }
    }
  }
  let items5 = [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35];
  VoicePanelUITsx28.__closure = items5;
  VoicePanelUITsx28.__workletHash = 7728976910164;
  VoicePanelUITsx28.__initData = tmp23;
  const animatedReaction = useAnimatedReaction(VoicePanelUITsx27, VoicePanelUITsx28);
  const items6 = [closure_57, useReducedMotion, wrapperDimensions, wrapperOffset, connected, closure_56, mode, DISMISSED, , , , , , , , , , , , , , , , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  _mod1662;
  items6[8] = _mod1715.scheduleOnRN;
  items6[9] = ExternalPipDefault.updateSourceTrackingView;
  items6[10] = isDockEnabled2;
  items6[11] = VoicePanelDockSheet.getDockSheetTransform;
  items6[12] = isDockConnected;
  items6[13] = dockMinimizeProgress;
  items6[14] = dockHeight;
  items6[15] = tmp6;
  items6[16] = height;
  items6[17] = sheetMorphOrigin;
  items6[18] = dockEntryProgress;
  items6[19] = sheetExitProgress;
  items6[20] = dockPressProgress;
  items6[21] = spring_spring.withSpring;
  items6[22] = gesture;
  items6[23] = obj2;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  let c12;
  let c13;
  let c14;
  let c15;
  let c16;
  let c17;
  let c18;
  let c19;
  let c20;
  let c21;
  let c22;
  [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61] = items6;
  class VoicePanelUITsx30 {
    constructor() {
      let drawerX;
      let drawerY;
      let gestureActive2;
      let items2;
      let obj10;
      let tmp11;
      let tmp12;
      let tmp13;
      let tmp14;
      let tmp15;
      let y;
      const value = _undefined.get();
      let gestureActive = !value;
      if (gestureActive) {
        gestureActive = _undefined2.get().animated;
      }
      if (!gestureActive) {
        gestureActive = _undefined3.get().gestureActive;
      }
      const value4 = _undefined3.get();
      ({ gestureActive: gestureActive2, y } = value4);
      const x = value4.x;
      const value5 = _undefined2.get();
      ({ drawerY, drawerX } = value5);
      const value6 = _undefined4.get();
      let tmp7 = !value6;
      obj2 = _undefined2;
      if (tmp7) {
        if (!gestureActive2) {
          gestureActive2 = 0 !== y;
        }
        tmp7 = gestureActive2;
      }
      let sum1 = drawerX;
      let sum = drawerY;
      if (tmp7) {
        const _Math = Math;
        sum = drawerY + Math.max(y, 0);
        sum1 = drawerX + x;
      }
      const items = [c4, c5, c6, c7, c8];
      [tmp11, tmp12, tmp13, tmp14, tmp15] = items;
      class VoicePanelUITsx29 {
        constructor(arg0) {
          tmp = arg0;
          if (tmp) {
            tmp2 = closure_0;
            tmp3 = closure_1;
            tmp = closure_0.get() !== closure_1;
          }
          if (tmp) {
            tmp4 = closure_2;
            tmp5 = closure_3;
            tmp6 = closure_2(closure_3);
          }
          return;
        }
      }
      const items1 = [tmp12, tmp13, tmp14, tmp15];
      VoicePanelUITsx29.__closure = items1;
      VoicePanelUITsx29.__workletHash = 14607522956649;
      VoicePanelUITsx29.__initData = tmp11;
      let tmp17 = null;
      if (c9) {
        const obj3 = { connected: _undefined6.get(), progress: _undefined7.get(), wrapperDimensions: obj2.get(), dockHeight: _undefined8.get(), dockBottom: _undefined9.get().height - c15, dockJoinMorphOrigin: _undefined10.get(), dockEntryProgress: _undefined11.get(), sheetExitProgress: _undefined12.get(), dockPressProgress: _undefined13.get() };
        tmp17 = _undefined5(obj3);
      }
      if (null != tmp17) {
        const obj4 = { transform: items2 };
        items2 = [{ translateX: tmp17.translateX }, , ];
        const obj5 = { translateX: tmp17.translateX };
        const obj6 = { translateY: tmp17.translateY };
        items2[1] = obj6;
        const obj7 = { scale: tmp17.scale };
        items2[2] = obj7;
        obj10 = obj4;
      } else {
        let items5;
        let str = "animate-never";
        let str2 = "animate-never";
        const tmp28 = _undefined3.get().gestureActive ? c21 : c22;
        if (gestureActive) {
          str2 = "animate-always";
        }
        const items3 = [{ translateX: _undefined2(sum1, tmp28, str2, VoicePanelUITsx29) }, ];
        const obj8 = { translateX: _undefined2(sum1, tmp28, str2, VoicePanelUITsx29) };
        const tmp33 = _undefined3.get().gestureActive ? c21 : c22;
        if (gestureActive) {
          str = "animate-always";
        }
        items3[1] = { translateY: _undefined2(sum, tmp33, str, VoicePanelUITsx29) };
        const obj9 = { translateY: _undefined2(sum, tmp33, str, VoicePanelUITsx29) };
        if (c9) {
          const items4 = [{ scale: 1 }];
          items5 = items4;
        } else {
          items5 = [];
        }
        obj10 = { transform: items3 };
        HermesBuiltin.arraySpread(items3, items5, 2);
      }
      return obj10;
    }
  }
  const items7 = [tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61];
  VoicePanelUITsx30.__closure = items7;
  VoicePanelUITsx30.__workletHash = 4874951832540;
  VoicePanelUITsx30.__initData = tmp38;
  animatedStyle = useAnimatedStyle(VoicePanelUITsx30);
  const tmp3Result10 = VoicePanelDockSheet;
  const dockSheetSurfaceFills = tmp3Result10.useDockSheetSurfaceFills();
  const backgroundColor = tmp4.maskDefaultBackground.backgroundColor;
  const items8 = [closure_58, isDockEnabled2, , , , , , , , , , , ];
  const useAnimatedStyle2 = _mod1662.useAnimatedStyle;
  _mod1662;
  items8[2] = VoicePanelDockSheet.getDockSheetSurfaceStyle;
  items8[3] = isDockConnected;
  items8[4] = dockPressProgress;
  items8[5] = sheetMorphOrigin;
  items8[6] = mode;
  items8[7] = dockMinimizeProgress;
  items8[8] = dockSheetLeft;
  items8[9] = dockSheetWidth;
  items8[10] = wrapperDimensions;
  items8[11] = dockSheetSurfaceFills;
  items8[12] = PANEL;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  [tmp65, tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76, tmp77] = items8;
  class VoicePanelUITsx31 {
    constructor() {
      let str;
      const tmp = c0;
      if (tmp) {
        const obj = { connected: _undefined2.get(), dockPressProgress: _undefined3.get(), dockJoinMorphOrigin: _undefined4.get(), mode: _undefined5.get(), sheetMorphProgress: 1 - _undefined6.get(), sheetLeft: _undefined7.get(), sheetWidth: _undefined8.get(), wrapperDimensions: _undefined9.get() };
        size = _undefined(obj, c10);
      } else {
        size = { width: _undefined9.get().drawerWidth, height: _undefined9.get().drawerHeight, pointerEvents: str };
        str = "none";
        if (_undefined5.get() === c11) {
          str = "auto";
        }
      }
      return size;
    }
  }
  const items9 = [tmp66, tmp67, tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76, tmp77];
  VoicePanelUITsx31.__closure = items9;
  VoicePanelUITsx31.__workletHash = 10964780217257;
  VoicePanelUITsx31.__initData = tmp65;
  animatedStyle2 = useAnimatedStyle2(VoicePanelUITsx31);
  const items10 = [closure_59, isDockEnabled2, , , , , , , , , , , , , , , ];
  const useAnimatedStyle3 = _mod1662.useAnimatedStyle;
  _mod1662;
  items10[2] = VoicePanelDockSheet.getDockSheetShape;
  items10[3] = isDockConnected;
  items10[4] = sheetMorphOrigin;
  items10[5] = dockMinimizeProgress;
  items10[6] = dockSheetLeft;
  items10[7] = dockSheetWidth;
  items10[8] = wrapperDimensions;
  items10[9] = VoicePanelDockSheet.getDockSheetShadowOpacity;
  items10[10] = dockPressProgress;
  items10[11] = computeBorderRadii;
  items10[12] = mode;
  items10[13] = connected;
  items10[14] = spring_spring.withSpring;
  items10[15] = authStore;
  items10[16] = backgroundColor;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  [tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95, tmp96] = items10;
  class VoicePanelUITsx32 {
    constructor() {
      let str;
      let value;
      const tmp = c0;
      if (tmp) {
        obj2 = { opacity: _undefined8(value, 1 - _undefined4.get()) };
        const obj3 = { connected: _undefined2.get(), dockJoinMorphOrigin: _undefined3.get(), sheetMorphProgress: 1 - _undefined4.get(), sheetLeft: _undefined5.get(), sheetWidth: _undefined6.get(), wrapperDimensions: _undefined7.get() };
        const merged = Object.assign(_undefined(obj3));
        value = _undefined9.get();
        return obj2;
      } else {
        const obj = { mode: _undefined11.get(), connected: _undefined12.get() };
        const obj4 = { borderRadius: _undefined13(_undefined10(obj), c14), backgroundColor: str };
        str = "transparent";
        if (!_undefined12.get()) {
          str = c15;
        }
        return obj4;
      }
    }
  }
  const items11 = [tmp81, tmp82, tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95, tmp96];
  VoicePanelUITsx32.__closure = items11;
  VoicePanelUITsx32.__workletHash = 4813057673218;
  VoicePanelUITsx32.__initData = tmp80;
  animatedStyle3 = useAnimatedStyle3(VoicePanelUITsx32);
  if (!ReleaseChannelUtils.isStable) {
    const items12 = [closure_60, windowDimensions];
    c0 = undefined;
    [tmp101, tmp102] = items12;
    const tmp3Result13 = _mod1662;
    class VoicePanelUITsx33 {
      constructor() {
        return _undefined.get();
      }
    }
    const items13 = [tmp102];
    VoicePanelUITsx33.__closure = items13;
    VoicePanelUITsx33.__workletHash = 11289230546412;
    VoicePanelUITsx33.__initData = tmp101;
    const items14 = [closure_61, , ];
    const useAnimatedReaction2 = tmp3Result13.useAnimatedReaction;
    items14[1] = _mod1715.scheduleOnRN;
    items14[2] = log;
    c0 = undefined;
    c1 = undefined;
    [tmp106, tmp107, tmp108] = items14;
    class VoicePanelUITsx34 {
      constructor(arg0) {
        _undefined(c1, "Window dimensions changed:", JSON.stringify(arg0));
      }
    }
    const items15 = [tmp107, tmp108];
    VoicePanelUITsx34.__closure = items15;
    VoicePanelUITsx34.__workletHash = 9854052507414;
    VoicePanelUITsx34.__initData = tmp106;
    const animatedReaction2 = useAnimatedReaction2(VoicePanelUITsx33, VoicePanelUITsx34);
    const items16 = [closure_62, wrapperDimensions];
    c0 = undefined;
    [tmp113, tmp114] = items16;
    const tmp104 = log;
    const tmp3Result14 = _mod1662;
    class VoicePanelUITsx35 {
      constructor() {
        return _undefined.get();
      }
    }
    const items17 = [tmp114];
    VoicePanelUITsx35.__closure = items17;
    VoicePanelUITsx35.__workletHash = 740820331178;
    VoicePanelUITsx35.__initData = tmp113;
    class VoicePanelUITsx26 {
      constructor() {
        return _undefined.get().height;
      }
    }
    const items18 = [closure_63, , ];
    const useAnimatedReaction3 = tmp3Result14.useAnimatedReaction;
    items18[1] = _mod1715.scheduleOnRN;
    items18[2] = tmp104;
    c0 = undefined;
    c1 = undefined;
    [tmp116, tmp117, tmp118] = items18;
    class VoicePanelUITsx36 {
      constructor(arg0) {
        _undefined(c1, "Wrapper dimensions changed:", JSON.stringify(arg0));
      }
    }
    const items19 = [tmp117, tmp118];
    VoicePanelUITsx36.__closure = items19;
    VoicePanelUITsx36.__workletHash = 13802443686923;
    VoicePanelUITsx36.__initData = tmp116;
    const animatedReaction3 = useAnimatedReaction3(VoicePanelUITsx35, VoicePanelUITsx36);
  }
  const items20 = [tmp4.wrapper, animatedStyle2, animatedStyle3, animatedStyle];
  const memo = obj.useMemo(() => ({ wrapperRootStyles: wrapper.wrapper, wrapperTransformStyles: animatedStyle, wrapperSurfaceStyles: animatedStyle2, wrapperSurfaceLayerStyles: animatedStyle3 }), items20);
  ({ wrapperTransformStyles, wrapperSurfaceStyles, wrapperSurfaceLayerStyles } = memo);
  let obj4 = { style: memo.wrapperRootStyles, pointerEvents: "box-none", children: tmp121Result };
  const View = module_1662.View;
  if (isDockEnabled) {
    let obj5 = { wrapperTransformStyles, wrapperSurfaceStyles, wrapperSurfaceLayerStyles, children };
    tmp121Result = tmp121(VoicePanelDockSheetLayersDefault, obj5);
  } else {
    let obj6 = { style: wrapperTransformStyles, pointerEvents: "box-none", children: closure_19(View3, obj7) };
    const View2 = module_1662.View;
    obj7 = { style: wrapperSurfaceStyles, layout: voicePanelLayoutTransitionDefault, children: items22 };
    View3 = module_1662.View;
    class VoicePanelUITsx33 {
      constructor() {
        return _undefined.get();
      }
    }
    const items21 = [StyleSheet.absoluteFill, wrapperSurfaceLayerStyles];
    tmp123[0] = items21;
    items22 = [closure_18(module_1662.View, tmp123), children];
    tmp121Result = tmp121(View2, obj6);
  }
  return closure_18(View, obj4);
}
const StyleSheet = react_native.StyleSheet;
({ Pressable: metroRequire, ScrollView } = react_native);
({ BORDER_RADIUS_PHYSICS: c10, DEFAULT_BORDER_RADIUS, DRAWER_SPRING_PHYSICS, IS_IOS: unpackModuleId, MODE_CHANGE_PHYSICS, VOICE_PANEL_CHUNK_DIVISOR } = VoicePanelConstants);
const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
({ LAYOUT_PHYSICS, DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE: closure_14, DEFAULT_BORDER_RADIUS_PIP } = VoicePanelConstants);
const VoicePanelControlsModes = VoicePanelControlsConstants.VoicePanelControlsModes;
const isActivityParticipant = CallConstants.isActivityParticipant;
const POP_RESISTANCE = MorphablePanelConstants.POP_RESISTANCE;
({ jsx: closure_18, jsxs: closure_19, Fragment: closure_20 } = Fragment);
const tmp5 = new LoggerDefault("VoicePanelUI");
log = tmp5;
let obj = { damping: 0 };
let merged = Object.assign(LAYOUT_PHYSICS);
let items = [{ code: "(function scrollViewLayoutTransition_VoicePanelUITsx1(values){let[withSpring,LAYOUT_PHYSICS,EMBEDDED_ACTIVITY_ORIENTATION_UPDATE_SAFE_LAYOUT_PHYSICS]=this.__closure;return{animations:{originX:withSpring(values.targetOriginX,LAYOUT_PHYSICS,'respect-motion-settings'),originY:withSpring(values.targetOriginY,LAYOUT_PHYSICS,'respect-motion-settings'),width:withSpring(values.targetWidth,EMBEDDED_ACTIVITY_ORIENTATION_UPDATE_SAFE_LAYOUT_PHYSICS,'respect-motion-settings'),height:withSpring(values.targetHeight,EMBEDDED_ACTIVITY_ORIENTATION_UPDATE_SAFE_LAYOUT_PHYSICS,'respect-motion-settings')},initialValues:{originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight}};})" }, spring_spring.withSpring, LAYOUT_PHYSICS, obj];
[tmp7, tmp8, tmp9, tmp10] = items;
function scrollViewLayoutTransition(originX) {
  const obj = { animations: size, initialValues: { originX: originX.currentOriginX, originY: originX.currentOriginY, width: originX.currentWidth, height: originX.currentHeight } };
  size = { originX: _undefined(originX.targetOriginX, c1, "respect-motion-settings"), originY: _undefined(originX.targetOriginY, c1, "respect-motion-settings"), width: _undefined(originX.targetWidth, c2, "respect-motion-settings"), height: _undefined(originX.targetHeight, c2, "respect-motion-settings") };
  return obj;
}
let items1 = [tmp8, tmp9, tmp10];
scrollViewLayoutTransition.__closure = items1;
scrollViewLayoutTransition.__workletHash = 6834185196614;
scrollViewLayoutTransition.__initData = tmp7;
let obj2 = { mass: 0.3, damping: 100, stiffness: 100 };
let merged1 = Object.assign(DRAWER_SPRING_PHYSICS);
let obj3 = { mass: 2 };
const merged2 = Object.assign(MODE_CHANGE_PHYSICS);
let items2 = [{ code: "(function computeViewableChunksFromScrollPosition_VoicePanelUITsx2(scrollPosition,windowHeight,contentHeight,extraChunks=1){let[VOICE_PANEL_CHUNK_DIVISOR]=this.__closure;const chunkSize=Math.ceil(windowHeight/VOICE_PANEL_CHUNK_DIVISOR);let start=Math.max(Math.floor(scrollPosition/chunkSize)-extraChunks,0);const end=Math.min(start+VOICE_PANEL_CHUNK_DIVISOR+extraChunks*2,Math.ceil(contentHeight/chunkSize));start=Math.max(end-VOICE_PANEL_CHUNK_DIVISOR-extraChunks*2,0);return{start:start,end:end};})" }, VOICE_PANEL_CHUNK_DIVISOR];
[tmp13, tmp14] = items2;
function computeViewableChunksFromScrollPosition(arg0, arg1, arg2) {
  let num = arg3;
  if (arg3 === undefined) {
    num = 1;
  }
  const rounded = Math.ceil(arg1 / c0);
  const sum = Math.max(Math.floor(arg0 / rounded) - num, 0) + c0 + 2 * num;
  const minResult = min(sum, Math.ceil(arg2 / rounded));
  const obj = { start: Math.max(minResult - c0 - 2 * num, 0), end: minResult };
  return obj;
}
let items3 = [tmp14];
computeViewableChunksFromScrollPosition.__closure = items3;
computeViewableChunksFromScrollPosition.__workletHash = 804730160053;
computeViewableChunksFromScrollPosition.__initData = tmp13;
let createStyles = createStyles_mod;
let obj4 = { accessibilityView: obj5, wrapper: obj6, maskDefaultBackground: obj7, scrollView: obj8, scrollViewContent: { flexGrow: 1, flexShrink: 0 }, shade: obj9, shadePressable: { flexGrow: 1 } };
obj5 = { overflow: "hidden" };
createStyles = createStyles.createStyles;
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
obj6 = { alignItems: "flex-start", zIndex: 1 };
const merged4 = Object.assign(StyleSheet.absoluteFillObject);
obj7 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER };
obj8 = { borderTopLeftRadius: DEFAULT_BORDER_RADIUS, borderTopRightRadius: DEFAULT_BORDER_RADIUS };
const merged5 = Object.assign(StyleSheet.absoluteFillObject);
obj9 = { backgroundColor: nativeDefault.colors.MOBILE_VOICE_PANEL_BACKGROUND, zIndex: 0 };
let closure_27 = createStyles(obj4);
let closure_28 = module_1662.createAnimatedComponent(ScrollView);
let closure_29 = MetaQuestUtils.isMetaQuest();
let closure_30 = { code: "(function VoicePanelUITsx3(){let[gestureState,connected,mode]=this.__closure;return{gestureActive:gestureState.get().active,connected:connected.get(),mode:mode.get()};})" };
let closure_31 = { code: "(function VoicePanelUITsx4(props,previous){let[cheapWorkletShallowEqual,workletVoicePanelModesPanel,scheduleOnRN,setPanelFullscreen,setPanelOpen,workletVoicePanelModesPip,setPanelPIP]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{gestureActive:gestureActive,connected:connected,mode:mode}=props;if(!connected||gestureActive||mode!==workletVoicePanelModesPanel){scheduleOnRN(setPanelFullscreen,false);}else{scheduleOnRN(setPanelFullscreen,true);}if(mode===workletVoicePanelModesPanel){scheduleOnRN(setPanelOpen,true);}else{scheduleOnRN(setPanelOpen,false);}if(mode===workletVoicePanelModesPip){scheduleOnRN(setPanelPIP,true);}else{scheduleOnRN(setPanelPIP,false);}})" };
let closure_32 = { code: "(function VoicePanelUITsx5(){let[mode]=this.__closure;return mode.get();})" };
let closure_33 = { code: "(function VoicePanelUITsx6(mode,previous){let[workletVoicePanelModesDismissed,updateSharedValueIfChanged,gestureState]=this.__closure;if(mode===workletVoicePanelModesDismissed&&previous!==workletVoicePanelModesDismissed){updateSharedValueIfChanged(gestureState,{cancel:false,active:false});}})" };
let closure_34 = { code: "(function VoicePanelUITsx7(){let[mode,workletVoicePanelModesPanel,focused]=this.__closure;var _focused$get;return mode.get()===workletVoicePanelModesPanel?(_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id:undefined;})" };
let closure_35 = { code: "(function VoicePanelUITsx8(manualId,previousManualId){let[scheduleOnRN,handleFocusChange]=this.__closure;if(manualId!==previousManualId){scheduleOnRN(handleFocusChange,manualId);}})" };
let closure_36 = { code: "(function VoicePanelUITsx9(){let[connected,mode,workletVoicePanelModesPip,controlsSpecs,workletVoicePanelControlsModesHidden,scheduleOnRN,showControls,hideControls]=this.__closure;if(!connected.get())return;if(mode.get()===workletVoicePanelModesPip){}else if(controlsSpecs.get().mode===workletVoicePanelControlsModesHidden){scheduleOnRN(showControls,{debounce:true});}else{scheduleOnRN(hideControls,{debounce:true});}})" };
let closure_37 = { code: "(function VoicePanelUITsx10(event,manager){let[IS_IOS,windowDimensions,safeArea,gestureState,isFocusedVideoZoomed,mode,workletVoicePanelModesPanel,controlsSpecs,workletVoicePanelControlsModesDrawer]=this.__closure;const touch=event.allTouches[0];if(IS_IOS&&touch!=null&&touch.absoluteY>windowDimensions.get().height-safeArea.get().bottom){gestureState.set({...gestureState.get(),cancel:true});manager.activate();return;}if(isFocusedVideoZoomed.get()||mode.get()===workletVoicePanelModesPanel&&controlsSpecs.get().mode===workletVoicePanelControlsModesDrawer){gestureState.set({...gestureState.get(),cancel:true});manager.fail();}})" };
let closure_38 = { code: "(function VoicePanelUITsx11(event){let[gestureState,isDockEnabled,mode,VoicePanelModes,updateSharedValueIfChanged,wrapperOffset,connected,workletVoicePanelModesPanel,controlsSpecs,workletVoicePanelControlsModesFloatingDefault,scheduleOnRN,workletControlsLockLock]=this.__closure;if(gestureState.get().cancel)return;if(!isDockEnabled||mode.get()===VoicePanelModes.PANEL){updateSharedValueIfChanged(wrapperOffset,{x:0,y:0});}gestureState.set({absoluteXStart:event.absoluteX,absoluteYStart:event.absoluteY,active:false,cancel:false,requiresPop:connected.get()&&mode.get()===workletVoicePanelModesPanel});if(controlsSpecs.get().mode===workletVoicePanelControlsModesFloatingDefault){scheduleOnRN(workletControlsLockLock);}})" };
let closure_39 = { code: "(function VoicePanelUITsx12(event,manager){let[workletStateBegan,gestureState,mode,workletVoicePanelModesPanel,scrollPosition,isQuest,MIN_GESTURE_MOVE,focused,isDockEnabled,workletVoicePanelModesPip,scheduleOnRN,triggerIOSHaptic,updateSharedValueIfChanged,wrapperOffset,lockScrolling]=this.__closure;if(event.state!==workletStateBegan||gestureState.get().active||gestureState.get().cancel)return;const{absoluteY:absoluteY,absoluteX:absoluteX}=event.changedTouches[0];const yDiff=gestureState.get().absoluteYStart-absoluteY;const xDiff=gestureState.get().absoluteXStart-absoluteX;const absoluteMovement=Math.max(Math.abs(yDiff),Math.abs(xDiff));const isNotPullDownGesture=Math.abs(xDiff)>=Math.abs(yDiff)||yDiff>0;let startGesture=false;if(mode.get()===workletVoicePanelModesPanel){var _focused$get;const scrollPos=Math.floor(scrollPosition.get());if(yDiff<0&&scrollPos<=0){if(isQuest){startGesture=absoluteMovement>MIN_GESTURE_MOVE;}else{startGesture=true;}}else if(((_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id)!=null&&isNotPullDownGesture){manager.fail();}}else if(!isDockEnabled&&mode.get()===workletVoicePanelModesPip&&absoluteMovement>MIN_GESTURE_MOVE){startGesture=true;scheduleOnRN(triggerIOSHaptic);}if(startGesture){updateSharedValueIfChanged(wrapperOffset,{gestureActive:true});gestureState.set({absoluteXStart:absoluteX,absoluteYStart:absoluteY+scrollPosition.get(),cancel:false,active:true,requiresPop:gestureState.get().requiresPop});lockScrolling.set(true);manager.activate();}else{updateSharedValueIfChanged(gestureState,{absoluteYStart:absoluteY,absoluteXStart:absoluteX});}})" };
let closure_40 = { code: "(function VoicePanelUITsx13(event){let[gestureState,isDockEnabled,mode,workletVoicePanelModesPip,updateSharedValueIfChanged,wrapperOffset,connected,lockScrolling,scrollPosition,PIP_POP_HEIGHT,POP_RESISTANCE,scheduleOnRN,triggerHapticFeedback,workletHapticFeedbackTypesImpactMedium]=this.__closure;if(gestureState.get().cancel)return;if(!isDockEnabled&&mode.get()===workletVoicePanelModesPip){updateSharedValueIfChanged(wrapperOffset,{x:(gestureState.get().absoluteXStart-event.absoluteX)*-1,y:(gestureState.get().absoluteYStart-event.absoluteY)*-1});return;}const minYOffset=0;let newYOffset=(gestureState.get().absoluteYStart-event.absoluteY)*-1;if(!isDockEnabled&&connected.get()&&!gestureState.get().requiresPop&&newYOffset<=minYOffset){gestureState.set({...gestureState.get(),requiresPop:true});}if(lockScrolling.get()&&newYOffset<minYOffset){lockScrolling.set(false);}else if(!lockScrolling.get()&&scrollPosition.get()<=0){lockScrolling.set(true);}if(isDockEnabled){if(connected.get()){updateSharedValueIfChanged(gestureState,{requiresPop:newYOffset<=PIP_POP_HEIGHT});}}else if(gestureState.get().requiresPop){const distance=Math.max(newYOffset,0);const resistance=distance*POP_RESISTANCE;if(distance<=PIP_POP_HEIGHT){newYOffset=distance-resistance;}else{gestureState.set({...gestureState.get(),requiresPop:false});scheduleOnRN(triggerHapticFeedback,workletHapticFeedbackTypesImpactMedium);}}updateSharedValueIfChanged(wrapperOffset,{y:newYOffset,x:0});})" };
let closure_41 = { code: "(function VoicePanelUITsx14(_e){let[lockScrolling,gestureState,updateSharedValueIfChanged,isDockEnabled,mode,VoicePanelModes,wrapperOffset]=this.__closure;lockScrolling.set(false);const wasActive=gestureState.get().active;updateSharedValueIfChanged(gestureState,{cancel:false,active:false});if(!isDockEnabled||wasActive||mode.get()===VoicePanelModes.PANEL){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});}console.log('onTouchesCancelled');})" };
let closure_42 = { code: "(function VoicePanelUITsx15(event){let[gestureState,isDockEnabled,mode,workletVoicePanelModesPanel,lockScrolling,wrapperDimensions,heldSheetTop,connected,isHeldElsewhere,wrapperOffset,MIN_DISMISS_MOVE_PERCENTAGE,SHEET_COMMIT_FLING_VELOCITY,scheduleOnRN,triggerHapticFeedback,workletHapticFeedbackTypesImpactMedium,committedMode,workletVoicePanelModesPip,setMode,updateSharedValueIfChanged,dismissPanel,calculatePIPPositionFromVelocity,windowDimensions,safeArea]=this.__closure;if(gestureState.get().cancel)return;const{velocityX:velocityX,velocityY:velocityY,absoluteX:absoluteX,absoluteY:absoluteY}=event;if(isDockEnabled){if(mode.get()!==workletVoicePanelModesPanel){lockScrolling.set(false);return;}const panelHeight=wrapperDimensions.get().drawerHeight-wrapperDimensions.get().drawerY-heldSheetTop.get();if(velocityY>0){if(connected.get()||isHeldElsewhere.get()){if(wrapperOffset.get().y>panelHeight*MIN_DISMISS_MOVE_PERCENTAGE||velocityY>SHEET_COMMIT_FLING_VELOCITY){scheduleOnRN(triggerHapticFeedback,workletHapticFeedbackTypesImpactMedium);committedMode.set(workletVoicePanelModesPip);scheduleOnRN(setMode,workletVoicePanelModesPip);updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});return;}}else if(wrapperOffset.get().y>panelHeight*MIN_DISMISS_MOVE_PERCENTAGE){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});scheduleOnRN(dismissPanel);return;}}updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});lockScrolling.set(false);return;}if(mode.get()===workletVoicePanelModesPip){const{pipX:pipX,pipY:pipY}=calculatePIPPositionFromVelocity({velocityX:velocityX,velocityY:velocityY,absoluteX:absoluteX,absoluteY:absoluteY,windowDimensions:windowDimensions.get(),safeArea:safeArea.get()});updateSharedValueIfChanged(wrapperDimensions,{pipX:pipX,pipY:pipY});updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});}else if(mode.get()===workletVoicePanelModesPanel){if(velocityY>0){if(connected.get()){if(!gestureState.get().requiresPop){scheduleOnRN(setMode,workletVoicePanelModesPip);updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});}else{updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});lockScrolling.set(false);}}else{const panelHeight=wrapperDimensions.get().drawerHeight-wrapperDimensions.get().drawerY;const dismissThreshold=panelHeight*MIN_DISMISS_MOVE_PERCENTAGE;if(wrapperOffset.get().y>dismissThreshold){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});scheduleOnRN(dismissPanel);return;}else{updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});lockScrolling.set(false);}}}else{updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});lockScrolling.set(false);}}})" };
let closure_43 = { code: "(function VoicePanelUITsx16(){let[isDockEnabled,updateSharedValueIfChanged,gestureState,wrapperOffset,lockScrolling,scheduleOnRN,workletControlsLockUnlock,mode,workletVoicePanelModesPanel]=this.__closure;if(isDockEnabled){updateSharedValueIfChanged(gestureState,{cancel:false,active:false});updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});lockScrolling.set(false);scheduleOnRN(workletControlsLockUnlock);return;}const pendingModeChange=wrapperOffset.get().y!==0&&mode.get()===workletVoicePanelModesPanel;if(!pendingModeChange){updateSharedValueIfChanged(gestureState,{cancel:false,active:false});}scheduleOnRN(workletControlsLockUnlock);})" };
let closure_44 = { code: "(function onBeginDrag_VoicePanelUITsx17(event){let[scrollPosition,dragScrolling]=this.__closure;scrollPosition.set(event.contentOffset.y);dragScrolling.set(true);})" };
let closure_45 = { code: "(function onEndDrag_VoicePanelUITsx18(){let[dragScrolling]=this.__closure;dragScrolling.set(false);})" };
let closure_46 = { code: "(function onMomentumEnd_VoicePanelUITsx19(){let[dragScrolling]=this.__closure;dragScrolling.set(false);})" };
let closure_47 = { code: "(function onScroll_VoicePanelUITsx20(event){let[lockScrolling,isSnappingBack,scrollPosition,scrollTo,scrollerRef,computeViewableChunksFromScrollPosition,windowDimensions,scrollableRegionSize,updateSharedValueIfChanged,viewableChunks]=this.__closure;if(lockScrolling.get()){if(isSnappingBack.get()){return;}if(scrollPosition.get()<0){scrollPosition.set(0);}const targetScrollPosition=scrollPosition.get();if(Math.abs(event.contentOffset.y-targetScrollPosition)<0.1){return;}isSnappingBack.set(true);scrollTo(scrollerRef,0,targetScrollPosition,false);isSnappingBack.set(false);}else{let newViewableChunks;if(scrollPosition.get()!==event.contentOffset.y){newViewableChunks=computeViewableChunksFromScrollPosition(scrollPosition.get(),windowDimensions.get().height,scrollableRegionSize.get());}scrollPosition.set(event.contentOffset.y);newViewableChunks!=null&&updateSharedValueIfChanged(viewableChunks,newViewableChunks);}})" };
let closure_48 = { code: "(function VoicePanelUITsx21(){let[mode]=this.__closure;return mode.get();})" };
let closure_49 = { code: "(function VoicePanelUITsx22(mode,previous){let[workletVoicePanelModesPanel,workletVoicePanelModesPip,lockScrolling]=this.__closure;if(previous==null||mode===previous)return;if(mode===workletVoicePanelModesPanel&&previous===workletVoicePanelModesPip){lockScrolling.set(false);}else if(mode===workletVoicePanelModesPip){lockScrolling.set(true);}})" };
let closure_50 = { code: "(function VoicePanelUITsx23(){let[mode,workletVoicePanelModesPip,focused,isRemoteDrawer,lockScrolling,calculateVoicePanelHeaderSpecs,safeArea,edgeGutter]=this.__closure;const isPIPMode=mode.get()===workletVoicePanelModesPip;const disableScroll=isPIPMode||focused.get()!=null||isRemoteDrawer.get();return{pointerEvents:isPIPMode?'none':'auto',scrollEnabled:!disableScroll,showsVerticalScrollIndicator:lockScrolling.get()?false:!disableScroll,scrollIndicatorInsets:{top:calculateVoicePanelHeaderSpecs(safeArea.get(),edgeGutter).height-safeArea.get().top,bottom:safeArea.get().bottom}};})" };
let closure_51 = { code: "(function VoicePanelUITsx24(){let[isDockConnected,sheetExitProgress,sheetMorphOrigin,windowDimensions,dockMinimizeProgress,mode,workletVoicePanelModesPip,workletVoicePanelModesDismissed,connected,gestureState,wrapperDimensions,wrapperOffset]=this.__closure;if(isDockConnected.get()){const exitShade=1-sheetExitProgress.get();const join=sheetMorphOrigin.get();if(join!=null){const screenSize=windowDimensions.get().height;const startShade=Math.min(Math.max((screenSize-join.y)/screenSize,0),1);return startShade*(1-dockMinimizeProgress.get())*exitShade;}return(1-dockMinimizeProgress.get())*exitShade;}switch(mode.get()){case workletVoicePanelModesPip:case workletVoicePanelModesDismissed:return 0;default:{if(connected.get()&&gestureState.get().active&&gestureState.get().requiresPop){return 1;}const drawerTop=wrapperDimensions.get().drawerY+wrapperOffset.get().y;const screenSize=windowDimensions.get().height;const percentage=(screenSize-drawerTop)/screenSize;return Math.min(Math.max(percentage,0),1);}}})" };
let items4 = [{ code: "(function computeBorderRadii_VoicePanelUITsx25({mode:mode,connected:connected}){let[workletVoicePanelModesPip,DEFAULT_BORDER_RADIUS_PIP,DEFAULT_BORDER_RADIUS]=this.__closure;if(mode===workletVoicePanelModesPip){return DEFAULT_BORDER_RADIUS_PIP;}return!connected?DEFAULT_BORDER_RADIUS:0;})" }, VoicePanelModes.PIP, DEFAULT_BORDER_RADIUS_PIP, DEFAULT_BORDER_RADIUS];
let c0;
let c1;
let c2;
[tmp19, tmp20, tmp21, tmp22] = items4;
function computeBorderRadii(mode) {
  let num;
  if (mode.mode === c0) {
    num = c1;
  } else {
    num = 0;
    if (!tmp) {
      num = c2;
    }
  }
  return num;
}
let items5 = [tmp20, tmp21, tmp22];
computeBorderRadii.__closure = items5;
computeBorderRadii.__workletHash = 4701707730501;
computeBorderRadii.__initData = tmp19;
let closure_53 = { code: "(function VoicePanelUITsx26(){let[controlsSpecs]=this.__closure;return controlsSpecs.get().height;})" };
let closure_54 = { code: "(function VoicePanelUITsx27(){let[mode,connected,isHeldElsewhere,windowDimensions,safeArea,focused,pipState,controlsHeight,preJoinContentSize,globalStatusIndicatorHeight]=this.__closure;return{modeToSet:mode.get(),connected:connected.get()||isHeldElsewhere.get(),windowWidth:windowDimensions.get().width,windowHeight:windowDimensions.get().height,safeArea:safeArea.get(),focused:focused.get(),pipState:pipState,controlsHeight:controlsHeight.get(),preJoinContentSize:preJoinContentSize.get(),globalStatusIndicatorHeight:globalStatusIndicatorHeight};})" };
let closure_55 = { code: "(function VoicePanelUITsx28(props,previous){let[cheapWorkletShallowEqual,workletVoicePanelModesPip,isDockEnabled,wrapperDimensions,workletVoicePanelModesPanel,updateSharedValueIfChanged,wrapperOffset,getMaxPanelWidth,getPanelX,roundToNearestPixel,workletVoicePanelModesDismissed,windowDimensions]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{modeToSet:modeToSet,connected:connected,windowWidth:windowWidth,windowHeight:windowHeight,safeArea:safeArea,pipState:pipState,controlsHeight:controlsHeight,preJoinContentSize:preJoinContentSize,globalStatusIndicatorHeight:globalStatusIndicatorHeight}=props;if(modeToSet===workletVoicePanelModesPip&&!isDockEnabled&&pipState.id==null){return;}const animated=previous!=null?windowHeight===previous.windowHeight&&windowWidth===previous.windowWidth&&safeArea.top===previous.safeArea.top&&safeArea.bottom===previous.safeArea.bottom&&safeArea.left===previous.safeArea.left&&safeArea.right===previous.safeArea.right:true;let{drawerX:drawerX,drawerY:drawerY}=wrapperDimensions.get();const availableHeight=windowHeight-globalStatusIndicatorHeight;if(modeToSet===workletVoicePanelModesPanel){if(connected){drawerX=0;drawerY=0;updateSharedValueIfChanged(wrapperDimensions,{drawerWidth:windowWidth,drawerHeight:availableHeight,drawerX:drawerX,drawerY:drawerY,animated:animated,mode:modeToSet});updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});}else{const drawerWidth=getMaxPanelWidth({windowWidth:windowWidth,connected:connected,safeAreaLeft:safeArea.left,safeAreaRight:safeArea.right});drawerX=getPanelX(windowWidth,drawerWidth);drawerY=roundToNearestPixel(Math.max(availableHeight-preJoinContentSize-controlsHeight-safeArea.bottom,availableHeight-0.8*availableHeight));updateSharedValueIfChanged(wrapperDimensions,{drawerWidth:drawerWidth,drawerHeight:availableHeight,drawerX:drawerX,drawerY:drawerY,animated:animated,mode:modeToSet});}}else if(modeToSet===workletVoicePanelModesPip&&isDockEnabled){updateSharedValueIfChanged(wrapperDimensions,{drawerWidth:windowWidth,drawerHeight:availableHeight,drawerX:0,drawerY:0,animated:animated,mode:modeToSet});}else if(modeToSet===workletVoicePanelModesDismissed){const isLeavingDock=isDockEnabled&&wrapperDimensions.get().mode===workletVoicePanelModesPip;if(connected||isLeavingDock){updateSharedValueIfChanged(wrapperDimensions,{mode:modeToSet});}else{updateSharedValueIfChanged(wrapperDimensions,{drawerY:windowDimensions.get().height+60,mode:modeToSet});}updateSharedValueIfChanged(wrapperOffset,{gestureActive:false,x:0,y:0});}})" };
let closure_56 = { code: "(function VoicePanelUITsx29(finished){let[mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView]=this.__closure;if(finished&&mode.get()!==workletVoicePanelModesDismissed){scheduleOnRN(updateSourceTrackingView);}})" };
let closure_57 = { code: "(function VoicePanelUITsx30(){let[useReducedMotion,wrapperDimensions,wrapperOffset,connected,_worklet_14607522956649_init_data,mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView,isDockEnabled,getDockSheetTransform,isDockConnected,dockMinimizeProgress,dockHeight,windowDimensionsIgnoringKeyboard,globalStatusIndicatorHeight,sheetMorphOrigin,dockEntryProgress,sheetExitProgress,dockPressProgress,withSpring,DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE,DRAWER_SIZE_PHYSICS]=this.__closure;const animateXY=!useReducedMotion.get()&&wrapperDimensions.get().animated||wrapperOffset.get().gestureActive;const{gestureActive:gestureActive,y:offsetY,x:offsetX}=wrapperOffset.get();let{drawerY:y,drawerX:x}=wrapperDimensions.get();const applyGestureOffset=!connected.get()&&(gestureActive||offsetY!==0);if(applyGestureOffset){y+=Math.max(offsetY,0);x+=offsetX;}const updateSourceTrackingViewHelper=function VoicePanelUITsx29Factory([_worklet_14607522956649_init_data,mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView]){const VoicePanelUITsx29=function(finished){if(finished&&mode.get()!==workletVoicePanelModesDismissed){scheduleOnRN(updateSourceTrackingView);}};VoicePanelUITsx29.__closure=[mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView];VoicePanelUITsx29.__workletHash=14607522956649;VoicePanelUITsx29.__initData=_worklet_14607522956649_init_data;return VoicePanelUITsx29;}([_worklet_14607522956649_init_data,mode,workletVoicePanelModesDismissed,scheduleOnRN,updateSourceTrackingView]);const dockTransform=isDockEnabled?getDockSheetTransform({connected:isDockConnected.get(),progress:dockMinimizeProgress.get(),wrapperDimensions:wrapperDimensions.get(),dockHeight:dockHeight.get(),dockBottom:windowDimensionsIgnoringKeyboard.get().height-globalStatusIndicatorHeight,dockJoinMorphOrigin:sheetMorphOrigin.get(),dockEntryProgress:dockEntryProgress.get(),sheetExitProgress:sheetExitProgress.get(),dockPressProgress:dockPressProgress.get()}):null;if(dockTransform!=null){return{transform:[{translateX:dockTransform.translateX},{translateY:dockTransform.translateY},{scale:dockTransform.scale}]};}return{transform:[{translateX:withSpring(x,wrapperOffset.get().gestureActive?DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE:DRAWER_SIZE_PHYSICS,animateXY?'animate-always':'animate-never',updateSourceTrackingViewHelper)},{translateY:withSpring(y,wrapperOffset.get().gestureActive?DRAWER_SPRING_PHYSICS_GESTURE_ACTIVE:DRAWER_SIZE_PHYSICS,animateXY?'animate-always':'animate-never',updateSourceTrackingViewHelper)},...(isDockEnabled?[{scale:1}]:[])]};})" };
let closure_58 = { code: "(function VoicePanelUITsx31(){let[isDockEnabled,getDockSheetSurfaceStyle,isDockConnected,dockPressProgress,sheetMorphOrigin,mode,dockMinimizeProgress,dockSheetLeft,dockSheetWidth,wrapperDimensions,dockSurfaceFills,workletVoicePanelModesPanel]=this.__closure;if(isDockEnabled){return getDockSheetSurfaceStyle({connected:isDockConnected.get(),dockPressProgress:dockPressProgress.get(),dockJoinMorphOrigin:sheetMorphOrigin.get(),mode:mode.get(),sheetMorphProgress:1-dockMinimizeProgress.get(),sheetLeft:dockSheetLeft.get(),sheetWidth:dockSheetWidth.get(),wrapperDimensions:wrapperDimensions.get()},dockSurfaceFills);}return{width:wrapperDimensions.get().drawerWidth,height:wrapperDimensions.get().drawerHeight,pointerEvents:mode.get()===workletVoicePanelModesPanel?'auto':'none'};})" };
let closure_59 = { code: "(function VoicePanelUITsx32(){let[isDockEnabled,getDockSheetShape,isDockConnected,sheetMorphOrigin,dockMinimizeProgress,dockSheetLeft,dockSheetWidth,wrapperDimensions,getDockSheetShadowOpacity,dockPressProgress,computeBorderRadii,mode,connected,withSpring,BORDER_RADIUS_PHYSICS,workletStylesMaskDefaultBackgroundColor]=this.__closure;if(isDockEnabled){return{...getDockSheetShape({connected:isDockConnected.get(),dockJoinMorphOrigin:sheetMorphOrigin.get(),sheetMorphProgress:1-dockMinimizeProgress.get(),sheetLeft:dockSheetLeft.get(),sheetWidth:dockSheetWidth.get(),wrapperDimensions:wrapperDimensions.get()}),opacity:getDockSheetShadowOpacity(dockPressProgress.get(),1-dockMinimizeProgress.get())};}const borderRadius=computeBorderRadii({mode:mode.get(),connected:connected.get()});return{borderRadius:withSpring(borderRadius,BORDER_RADIUS_PHYSICS),backgroundColor:connected.get()?'transparent':workletStylesMaskDefaultBackgroundColor};})" };
let closure_60 = { code: "(function VoicePanelUITsx33(){let[windowDimensions]=this.__closure;return windowDimensions.get();})" };
let closure_61 = { code: "(function VoicePanelUITsx34(value){let[scheduleOnRN,log]=this.__closure;scheduleOnRN(log,'Window dimensions changed:',JSON.stringify(value));})" };
let closure_62 = { code: "(function VoicePanelUITsx35(){let[wrapperDimensions]=this.__closure;return wrapperDimensions.get();})" };
let closure_63 = { code: "(function VoicePanelUITsx36(value){let[scheduleOnRN,log]=this.__closure;scheduleOnRN(log,'Wrapper dimensions changed:',JSON.stringify(value));})" };
let closure_65 = { mass: 0.6, damping: 30, stiffness: 400, overshootClamping: true };
let closure_66 = { code: "(function VoicePanelUITsx37(){let[isDockConnected,opacity,withSpring,DrawerShadeOpacityPhysics]=this.__closure;const followsMorph=isDockConnected.get();return{opacity:followsMorph?opacity.get():withSpring(opacity.get(),DrawerShadeOpacityPhysics),pointerEvents:opacity.get()===0?'none':'auto'};})" };
let closure_67 = react.memo(function DrawerShade(arg0) {
  let items2;
  let onPress;
  let opacity;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  ({ opacity, onPress } = arg0);
  const tmp = closure_27();
  const isDockConnected = react.useContext(VoicePanelStateContextDefault).isDockConnected;
  const items = [closure_66, isDockConnected, opacity, , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  items[3] = spring_spring.withSpring;
  items[4] = closure_65;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp5, tmp6, tmp7, tmp8, tmp9] = items;
  class VoicePanelUITsx37 {
    constructor() {
      if (closure_0.get()) {
        tmp4 = closure_1;
        value = closure_1.get();
        obj = closure_1;
      } else {
        tmp = closure_2;
        obj = closure_1;
        tmp2 = closure_3;
        value = closure_2(closure_1.get(), closure_3);
      }
      obj1 = { opacity: value, pointerEvents: null };
      str = "auto";
      if (0 === obj.get()) {
        str = "none";
      }
      obj1.pointerEvents = str;
      return obj1;
    }
  }
  const items1 = [tmp6, tmp7, tmp8, tmp9];
  VoicePanelUITsx37.__closure = items1;
  VoicePanelUITsx37.__workletHash = 10971630675340;
  VoicePanelUITsx37.__initData = tmp5;
  const animatedStyle = useAnimatedStyle(VoicePanelUITsx37);
  let obj = { style: items2, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, children: closure_18(metroRequire, obj2) };
  items2 = [StyleSheet.absoluteFill, tmp.shade, animatedStyle];
  obj2 = { style: tmp.shadePressable, onPress };
  const View = module_1662.View;
  return closure_18(View, obj);
});
const memoResult = react.memo(function VoicePanelUI() {
  let GestureDetector2;
  let LayerScope2;
  let View;
  let channelId;
  let closure_1;
  let closure_24;
  let dockMinimizeProgress;
  let dragScrolling;
  let first;
  let first1;
  let isDockConnected;
  let isRemoteDrawer;
  let items34;
  let items35;
  let items37;
  let obj12;
  let obj14;
  let obj15;
  let obj16;
  let obj20;
  let obj23;
  let onBeginDrag;
  let onEndDrag;
  let onMomentumEnd;
  let onScroll;
  let participant;
  let ref;
  let scrollPosition;
  let sheetExitProgress;
  let sheetMorphOrigin;
  let state2;
  let tmp100;
  let tmp101;
  let tmp102;
  let tmp103;
  let tmp104;
  let tmp105;
  let tmp106;
  let tmp107;
  let tmp108;
  let tmp109;
  let tmp110;
  let tmp111;
  let tmp115Result;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp2Result;
  let tmp2Result2;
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
  let tmp44;
  let tmp45;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp60;
  let tmp61;
  let tmp62;
  let tmp63;
  let tmp64;
  let tmp65;
  let tmp66;
  let tmp67;
  let tmp68;
  let tmp69;
  let tmp70;
  let tmp71;
  let tmp72;
  let tmp73;
  let tmp74;
  let tmp75;
  let tmp76;
  let tmp77;
  let tmp79;
  let tmp80;
  let tmp81;
  let tmp82;
  let tmp83;
  let tmp84;
  let tmp88;
  let tmp89;
  let tmp90;
  let tmp91;
  let tmp92;
  let tmp93;
  let tmp94;
  let tmp95;
  let tmp96;
  let tmp99;
  let tmp = closure_27();
  let tmp2 = importDefault;
  let tmp3 = dependencyMap;
  let tmp4 = useAnalyticsLocationsDefault;
  let obj = react;
  const analyticsLocations = tmp4(AnalyticsLocationDefault.VOICE_PANEL).analyticsLocations;
  const context = react.useContext(VoicePanelStateContextDefault);
  ({ scrollPosition, dragScrolling, channelId } = context);
  const isDockEnabled = context.isDockEnabled;
  const dismissPanel = context.dismissPanel;
  [first, importDefault] = react.useState(false);
  dependencyMap = react.useRef(-1);
  let items = [channelId];
  const callback = react.useCallback((arg0) => {
    let closure_0 = arg0;
    clearTimeout(ref.current);
    let obj = channelId(ref[42]);
    obj.batchUpdates(() => {
      if (lockEnabled) {
        const _setTimeout = setTimeout;
        ref.current = setTimeout(() => {
          state = state2.getState();
          const result = state.setChannelPanelFullscreen(closure_0, lockEnabled);
          const state1 = state.getState();
          const obj = { lockEnabled, key: "voice-panel-freeze-" + closure_0 };
          const freezeLock = state1.requestFreezeLock(obj);
        }, 1000);
      } else {
        state = VoicePanelStore.getState();
        let result = state.setChannelPanelFullscreen(channelId, tmp);
        let state1 = AppFreezeStore.getState();
        let obj = { lockEnabled, key: "voice-panel-freeze-" + channelId };
        const _HermesInternal = HermesInternal;
        const requestFreezeLock = state1.requestFreezeLock;
        let freezeLock = requestFreezeLock(obj);
      }
    });
  }, items);
  const layoutEffect = react.useLayoutEffect(() => () => {
    clearTimeout(ref.current);
  }, []);
  let items1 = [channelId];
  let items2 = [channelId];
  const callback1 = react.useCallback((arg0) => {
    state = VoicePanelStore.getState();
    state.setChannelPanelOpen(channelId, arg0);
  }, items1);
  first1 = undefined;
  closure_24 = undefined;
  let HIDDEN;
  let DRAWER;
  let FLOATING_DEFAULT;
  let lock;
  let BEGAN;
  let IMPACT_MEDIUM;
  let unlock;
  const callback2 = react.useCallback((arg0) => {
    state = VoicePanelStore.getState();
    state.setChannelPanelPIP(channelId, arg0);
  }, items2);
  const context1 = react.useContext(VoicePanelStateContextDefault);
  const channelId2 = context1.channelId;
  const committedMode = context1.committedMode;
  const connected = context1.connected;
  const controlsSpecs = context1.controlsSpecs;
  const dismissPanel2 = context1.dismissPanel;
  const dismissToPIPGestureRef = context1.dismissToPIPGestureRef;
  const focused = context1.focused;
  const heldSheetTop = context1.heldSheetTop;
  const hideControls = context1.hideControls;
  const isDockEnabled2 = context1.isDockEnabled;
  const isFocusedVideoZoomed = context1.isFocusedVideoZoomed;
  const isHeldElsewhere = context1.isHeldElsewhere;
  const mode = context1.mode;
  const safeArea = context1.safeArea;
  const setMode = context1.setMode;
  const showControls = context1.showControls;
  const windowDimensions = context1.windowDimensions;
  const wrapperDimensions = context1.wrapperDimensions;
  const wrapperOffset = context1.wrapperOffset;
  ({ sheetMorphOrigin, isDockConnected, isRemoteDrawer, dockMinimizeProgress, sheetExitProgress } = context1);
  const tmp13 = useSafeAreaInsetsDefault();
  let closure_20 = tmp13;
  const tmp14 = channelId;
  obj2 = channelId(1662);
  const sharedValue = obj2.useSharedValue(0);
  let obj3 = channelId(1662);
  const sharedValue1 = obj3.useSharedValue(false);
  const obj4 = channelId(1662);
  const sharedValue2 = obj4.useSharedValue(false);
  let obj5 = channelId(1662);
  let obj6 = { start: 0, end: VOICE_PANEL_CHUNK_DIVISOR };
  const sharedValue3 = obj5.useSharedValue(obj6);
  [first1, closure_24] = react.useState(true);
  const memo = react.useMemo(() => {
    const Gesture = channelId(ref[19]).Gesture;
    return Gesture.Native();
  }, []);
  const obj7 = channelId(1662);
  const animatedRef = obj7.useAnimatedRef();
  const obj8 = channelId(1662);
  const sharedValue4 = obj8.useSharedValue({ absoluteXStart: 0, absoluteYStart: 0, cancel: false, active: false, requiresPop: false });
  const PANEL = VoicePanelModes.PANEL;
  const PIP = VoicePanelModes.PIP;
  const tmp24 = VoicePanelModes;
  let tmp25 = channelId(1662);
  let items3 = [closure_30, sharedValue4, connected, mode];
  let c0;
  let c1;
  let c2;
  [tmp26, tmp27, tmp28, tmp29] = items3;
  class VoicePanelUITsx3 {
    constructor() {
      const obj = { gestureActive: _undefined.get().active, connected: _undefined2.get(), mode: _undefined3.get() };
      return obj;
    }
  }
  let items4 = [tmp27, tmp28, tmp29];
  VoicePanelUITsx3.__closure = items4;
  VoicePanelUITsx3.__workletHash = 3464795647798;
  VoicePanelUITsx3.__initData = tmp26;
  let items5 = [closure_31, , , , , , , ];
  const useAnimatedReaction = tmp25.useAnimatedReaction;
  items5[1] = tmp14(10150).cheapWorkletShallowEqual;
  items5[2] = PANEL;
  items5[3] = tmp14(1715).scheduleOnRN;
  items5[4] = callback;
  items5[5] = callback1;
  items5[6] = PIP;
  items5[7] = callback2;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  let c4;
  let c5;
  let c6;
  [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37] = items5;
  class VoicePanelUITsx4 {
    constructor(gestureActive, arg1) {
      let connected;
      let mode;
      const tmp = arg1;
      const tmp2 = c0;
      if (!tmp2(gestureActive, tmp)) {
        ({ connected, mode } = gestureActive);
        gestureActive = !connected;
        const tmp4 = c3;
        if (connected) {
          gestureActive = gestureActive.gestureActive;
        }
        if (!gestureActive) {
          gestureActive = mode !== c1;
        }
        _undefined(tmp4, !gestureActive);
        _undefined(c4, mode === c1);
        _undefined(c6, mode === c5);
      }
    }
  }
  let items6 = [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37];
  VoicePanelUITsx4.__closure = items6;
  VoicePanelUITsx4.__workletHash = 9349636345158;
  VoicePanelUITsx4.__initData = tmp30;
  const animatedReaction = useAnimatedReaction(VoicePanelUITsx3, VoicePanelUITsx4);
  const DISMISSED = tmp24.DISMISSED;
  let items7 = [closure_32, mode];
  c0 = undefined;
  [tmp40, tmp41] = items7;
  const tmp14Result = tmp14(1662);
  class VoicePanelUITsx5 {
    constructor() {
      return _undefined.get();
    }
  }
  let items8 = [tmp41];
  VoicePanelUITsx5.__closure = items8;
  VoicePanelUITsx5.__workletHash = 11609746086905;
  VoicePanelUITsx5.__initData = tmp40;
  let items9 = [closure_33, DISMISSED, , ];
  const useAnimatedReaction2 = tmp14Result.useAnimatedReaction;
  items9[2] = updateSharedValueIfChangedDefault;
  items9[3] = sharedValue4;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp42, tmp43, tmp44, tmp45] = items9;
  class VoicePanelUITsx6 {
    constructor(arg0, arg1) {
      const tmp2 = arg0 === c0 && arg1 !== tmp;
      if (tmp2) {
        _undefined(c2, { cancel: false, active: false });
      }
    }
  }
  let items10 = [tmp43, tmp44, tmp45];
  VoicePanelUITsx6.__closure = items10;
  VoicePanelUITsx6.__workletHash = 11039914758987;
  VoicePanelUITsx6.__initData = tmp42;
  const animatedReaction2 = useAnimatedReaction2(VoicePanelUITsx5, VoicePanelUITsx6);
  let items11 = [channelId2];
  const callback3 = obj.useCallback((arg0) => {
    const tmp = null != arg0 && isActivityParticipant(participant.getParticipant(channelId2, arg0));
    closure_24(!tmp);
  }, items11);
  let items12 = [closure_34, mode, PANEL, focused];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp49, tmp50, tmp51, tmp52] = items12;
  const tmp14Result7 = tmp14(1662);
  class VoicePanelUITsx7 {
    constructor() {
      let tmp;
      if (_undefined.get() === c1) {
        const value = _undefined2.get();
        let id;
        if (value != null) {
          id = value.id;
        }
        tmp = id;
      }
      return tmp;
    }
  }
  let items13 = [tmp50, tmp51, tmp52];
  VoicePanelUITsx7.__closure = items13;
  VoicePanelUITsx7.__workletHash = 15091885129791;
  VoicePanelUITsx7.__initData = tmp49;
  let items14 = [closure_35, , ];
  const useAnimatedReaction3 = tmp14Result7.useAnimatedReaction;
  items14[1] = tmp14(1715).scheduleOnRN;
  items14[2] = callback3;
  c0 = undefined;
  c1 = undefined;
  [tmp53, tmp54, tmp55] = items14;
  class VoicePanelUITsx8 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        _undefined(c1, arg0);
      }
    }
  }
  let items15 = [tmp54, tmp55];
  VoicePanelUITsx8.__closure = items15;
  VoicePanelUITsx8.__workletHash = 6427194929748;
  VoicePanelUITsx8.__initData = tmp53;
  const animatedReaction3 = useAnimatedReaction3(VoicePanelUITsx7, VoicePanelUITsx8);
  const tmp57 = useControlsLockDefault();
  HIDDEN = VoicePanelControlsModes.HIDDEN;
  DRAWER = VoicePanelControlsModes.DRAWER;
  FLOATING_DEFAULT = VoicePanelControlsModes.FLOATING_DEFAULT;
  lock = tmp57.lock;
  BEGAN = tmp14(7189).State.BEGAN;
  IMPACT_MEDIUM = tmp14(5836).HapticFeedbackTypes.IMPACT_MEDIUM;
  unlock = tmp57.unlock;
  const items16 = [tmp13, committedMode, connected, controlsSpecs, dismissPanel2, dismissToPIPGestureRef, focused, first1, hideControls, sharedValue4, heldSheetTop, isDockEnabled2, isFocusedVideoZoomed, isHeldElsewhere, sharedValue1, mode, safeArea, scrollPosition, memo, setMode, showControls, windowDimensions, wrapperDimensions, wrapperOffset, PIP, HIDDEN, PANEL, DRAWER, FLOATING_DEFAULT, lock, BEGAN, IMPACT_MEDIUM, unlock];
  const memo1 = obj.useMemo(() => {
    let tmp10;
    let tmp100;
    let tmp101;
    let tmp102;
    let tmp103;
    let tmp104;
    let tmp105;
    let tmp106;
    let tmp107;
    let tmp108;
    let tmp109;
    let tmp11;
    let tmp110;
    let tmp111;
    let tmp112;
    let tmp113;
    let tmp114;
    let tmp115;
    let tmp116;
    let tmp117;
    let tmp118;
    let tmp119;
    let tmp12;
    let tmp120;
    let tmp122;
    let tmp123;
    let tmp124;
    let tmp125;
    let tmp126;
    let tmp127;
    let tmp128;
    let tmp129;
    let tmp13;
    let tmp130;
    let tmp131;
    let tmp14;
    let tmp15;
    let tmp16;
    let tmp17;
    let tmp23;
    let tmp24;
    let tmp25;
    let tmp26;
    let tmp27;
    let tmp28;
    let tmp29;
    let tmp30;
    let tmp31;
    let tmp32;
    let tmp38;
    let tmp39;
    let tmp40;
    let tmp41;
    let tmp42;
    let tmp43;
    let tmp44;
    let tmp45;
    let tmp46;
    let tmp47;
    let tmp48;
    let tmp49;
    let tmp50;
    let tmp54;
    let tmp55;
    let tmp56;
    let tmp57;
    let tmp58;
    let tmp59;
    let tmp60;
    let tmp61;
    let tmp62;
    let tmp63;
    let tmp64;
    let tmp65;
    let tmp66;
    let tmp67;
    let tmp68;
    let tmp69;
    let tmp72;
    let tmp73;
    let tmp74;
    let tmp75;
    let tmp76;
    let tmp77;
    let tmp78;
    let tmp79;
    let tmp80;
    let tmp81;
    let tmp82;
    let tmp83;
    let tmp84;
    let tmp85;
    let tmp86;
    let tmp88;
    let tmp89;
    let tmp9;
    let tmp90;
    let tmp91;
    let tmp92;
    let tmp93;
    let tmp94;
    let tmp95;
    let tmp97;
    let tmp98;
    let tmp99;
    let tmp = channelId;
    let tmp2 = committedMode;
    const Gesture = channelId(committedMode[19]).Gesture;
    const Race = Gesture.Race;
    const Gesture2 = channelId(committedMode[19]).Gesture;
    const rect1 = { left: -1 * closure_20.left, right: -1 * closure_20.right };
    const rect = closure_20;
    let tmp3 = first1;
    const TapResult = Gesture2.Tap();
    const hitSlopResult = TapResult.hitSlop(rect1);
    const enabledResult = hitSlopResult.enabled(first1);
    const items = [closure_2_36, , , , , , , , ];
    items[1] = connected;
    items[2] = mode;
    let tmp7 = PIP;
    items[3] = PIP;
    items[4] = controlsSpecs;
    items[5] = HIDDEN;
    const onStart = enabledResult.maxDistance(30).onStart;
    enabledResult.maxDistance(30);
    items[6] = channelId(committedMode[21]).scheduleOnRN;
    items[7] = showControls;
    items[8] = hideControls;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let c6;
    let c7;
    [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17] = items;
    class VoicePanelUITsx9 {
      constructor() {
        if (closure_0.get()) {
          tmp = closure_1;
          tmp2 = closure_2;
          if (closure_1.get() !== closure_2) {
            tmp3 = closure_3;
            tmp4 = closure_4;
            if (closure_3.get().mode === closure_4) {
              tmp8 = closure_5;
              tmp9 = closure_6;
              tmp10 = closure_5(closure_6, { debounce: true });
            } else {
              tmp5 = closure_5;
              tmp6 = closure_7;
              tmp7 = closure_5(closure_7, { debounce: true });
            }
          }
        }
        return;
      }
    }
    const items1 = [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17];
    VoicePanelUITsx9.__closure = items1;
    VoicePanelUITsx9.__workletHash = 12105726416421;
    VoicePanelUITsx9.__initData = tmp9;
    const onStartResult = onStart(VoicePanelUITsx9);
    const Gesture3 = tmp(tmp2[19]).Gesture;
    const PanResult = Gesture3.Pan();
    const enabledResult1 = PanResult.enabled(tmp3);
    const rect2 = { left: -1 * rect.left, right: -1 * rect.right };
    const manualActivationResult = enabledResult1.manualActivation(true);
    const maxPointersResult = manualActivationResult.maxPointers(1);
    const hitSlopResult1 = maxPointersResult.hitSlop(rect2);
    const withRefResult = hitSlopResult1.withRef(dismissToPIPGestureRef);
    let result = withRefResult.shouldCancelWhenOutside(false);
    let result1 = result.simultaneousWithExternalGesture(memo);
    const items2 = [closure_2_37, closure_2_11, windowDimensions, safeArea, , , , , , ];
    items2[4] = sharedValue4;
    items2[5] = isFocusedVideoZoomed;
    items2[6] = mode;
    let tmp22 = PANEL;
    items2[7] = PANEL;
    items2[8] = controlsSpecs;
    items2[9] = DRAWER;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    let c8;
    [tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32] = items2;
    class VoicePanelUITsx10 {
      constructor(arg0, arg1) {
        first = arg0.allTouches[0];
        tmp2 = closure_0;
        if (tmp2) {
          tmp3 = null;
          if (null != first) {
            tmp4 = closure_1;
            absoluteY = first.absoluteY;
            tmp5 = closure_2;
            if (absoluteY > closure_1.get().height - closure_2.get().bottom) {
              tmp17 = closure_3;
              obj1 = {};
              set2 = closure_3.set;
              tmp18 = obj1;
              merged = Object.assign(closure_3.get());
              flag2 = true;
              obj1.cancel = true;
              set2Result = set2(obj1);
              activateResult = arg1.activate();
              return;
            }
          }
        }
        value = closure_4.get();
        if (!value) {
          tmp7 = closure_5;
          tmp8 = closure_6;
          tmp9 = closure_5.get() === closure_6;
          if (tmp9) {
            tmp10 = closure_7;
            tmp11 = closure_8;
            tmp9 = closure_7.get().mode === closure_8;
          }
          value = tmp9;
        }
        if (value) {
          tmp12 = closure_3;
          obj = {};
          set = closure_3.set;
          tmp13 = obj;
          merged1 = Object.assign(closure_3.get());
          flag = true;
          obj.cancel = true;
          result = set(obj);
          failResult = arg1.fail();
        }
        return;
      }
    }
    const items3 = [tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32];
    VoicePanelUITsx10.__closure = items3;
    VoicePanelUITsx10.__workletHash = 423838697148;
    VoicePanelUITsx10.__initData = tmp23;
    const items4 = [closure_2_38, tmp21, , , , , , , , , , , ];
    items4[2] = isDockEnabled2;
    items4[3] = mode;
    items4[4] = VoicePanelModes;
    const onBegin = result1.onTouchesDown(VoicePanelUITsx10).onBegin;
    result1.onTouchesDown(VoicePanelUITsx10);
    items4[5] = channelId2(tmp2[22]);
    items4[6] = wrapperOffset;
    items4[7] = connected;
    items4[8] = tmp22;
    items4[9] = controlsSpecs;
    items4[10] = FLOATING_DEFAULT;
    items4[11] = tmp(tmp2[21]).scheduleOnRN;
    items4[12] = lock;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    c8 = undefined;
    let c9;
    let c10;
    let c11;
    [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50] = items4;
    const tmp19 = windowDimensions;
    const tmp20 = safeArea;
    const tmp35 = VoicePanelModes;
    class VoicePanelUITsx11 {
      constructor(arg0) {
        tmp = closure_0;
        if (!closure_0.get().cancel) {
          tmp2 = closure_1;
          if (tmp2) {
            tmp3 = closure_2;
            tmp4 = closure_3;
            tmp2 = closure_2.get() !== closure_3.PANEL;
          }
          if (!tmp2) {
            tmp5 = closure_4;
            tmp6 = closure_5;
            tmp7 = closure_4(closure_5, { x: 0, y: 0 });
          }
          tmp8 = arg0;
          obj = { absoluteXStart: null, absoluteYStart: null, active: false, cancel: false, requiresPop: null };
          ({ absoluteX: obj.absoluteXStart, absoluteY: obj.absoluteYStart } = arg0);
          tmp9 = closure_6;
          set = tmp.set;
          value = closure_6.get();
          if (value) {
            tmp11 = closure_2;
            tmp12 = closure_7;
            value = closure_2.get() === closure_7;
          }
          obj.requiresPop = value;
          result = set(obj);
          tmp14 = closure_8;
          tmp15 = closure_9;
          if (closure_8.get().mode === closure_9) {
            tmp16 = closure_10;
            tmp17 = closure_11;
            tmp18 = closure_10(closure_11);
          }
        }
        return;
      }
    }
    const items5 = [tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50];
    VoicePanelUITsx11.__closure = items5;
    VoicePanelUITsx11.__workletHash = 8712490218950;
    VoicePanelUITsx11.__initData = tmp38;
    const items6 = [closure_2_39, BEGAN, tmp21, tmp6, tmp22, scrollPosition, closure_2_29, 10, focused, tmp34, tmp7, , , , , ];
    const onTouchesMove = onBegin(VoicePanelUITsx11).onTouchesMove;
    onBegin(VoicePanelUITsx11);
    items6[11] = tmp(tmp2[21]).scheduleOnRN;
    items6[12] = channelId2(tmp2[25]);
    items6[13] = channelId2(tmp2[22]);
    items6[14] = wrapperOffset;
    let tmp53 = sharedValue1;
    items6[15] = sharedValue1;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    c8 = undefined;
    c9 = undefined;
    c10 = undefined;
    c11 = undefined;
    let c12;
    let c13;
    let c14;
    [tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69] = items6;
    const tmp52 = scrollPosition;
    class VoicePanelUITsx12 {
      constructor(arg0, arg1) {
        if (arg0.state === closure_0) {
          obj4 = closure_1;
          if (!closure_1.get().active) {
            if (!obj4.get().cancel) {
              ({ absoluteY, absoluteX } = arg0.changedTouches[0]);
              diff = obj4.get().absoluteYStart - absoluteY;
              diff1 = obj4.get().absoluteXStart - absoluteX;
              tmp3 = globalThis;
              _Math = Math;
              _Math2 = Math;
              max = Math.max;
              _Math3 = Math;
              absolute = Math.abs(diff);
              maxResult = max(absolute, Math.abs(diff1));
              _Math4 = Math;
              _Math5 = Math;
              absolute1 = Math.abs(diff1);
              tmp7 = absolute1 >= Math.abs(diff);
              if (!tmp7) {
                num = 0;
                tmp7 = diff > 0;
              }
              tmp8 = arg1;
              obj = closure_2;
              tmp9 = closure_3;
              if (closure_2.get() === closure_3) {
                _Math6 = Math;
                tmp17 = closure_4;
                floor = Math.floor;
                num2 = 0;
                if (diff < 0) {
                  if (floor(closure_4.get()) <= 0) {
                    tmp24 = closure_5;
                    tmp25 = !closure_5;
                    if (closure_5) {
                      tmp26 = closure_6;
                      tmp25 = maxResult > closure_6;
                    }
                    flag = tmp25;
                  }
                }
                tmp18 = closure_7;
                value = closure_7.get();
                tmp20 = null;
                id = undefined;
                if (value != null) {
                  id = value.id;
                }
                tmp22 = null != id && tmp7;
                flag = false;
                if (tmp22) {
                  failResult = arg1.fail();
                  flag = false;
                }
              } else {
                tmp10 = closure_8;
                tmp11 = !closure_8;
                if (tmp11) {
                  tmp12 = closure_9;
                  tmp11 = obj.get() === closure_9;
                }
                if (tmp11) {
                  tmp13 = closure_6;
                  tmp11 = maxResult > closure_6;
                }
                flag = false;
                if (tmp11) {
                  tmp14 = closure_10;
                  tmp15 = closure_11;
                  tmp16 = closure_10(closure_11);
                  flag = true;
                }
              }
              tmp27 = closure_12;
              if (flag) {
                tmp29 = closure_13;
                tmp27Result = tmp27(closure_13, { gestureActive: true });
                obj1 = { absoluteXStart: null, absoluteYStart: null, cancel: false, active: true, requiresPop: null };
                obj1.absoluteXStart = absoluteX;
                tmp31 = closure_4;
                set = obj4.set;
                obj1.absoluteYStart = absoluteY + closure_4.get();
                obj1.requiresPop = obj4.get().requiresPop;
                result = set(obj1);
                tmp33 = closure_14;
                flag2 = true;
                result1 = closure_14.set(true);
                activateResult = arg1.activate();
              } else {
                obj5 = { absoluteYStart: null, absoluteXStart: null };
                obj5.absoluteYStart = absoluteY;
                obj5.absoluteXStart = absoluteX;
                tmp27Result1 = tmp27(obj4, obj5);
              }
            }
          }
        }
        return;
      }
    }
    const items7 = [tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63, tmp64, tmp65, tmp66, tmp67, tmp68, tmp69];
    VoicePanelUITsx12.__closure = items7;
    VoicePanelUITsx12.__workletHash = 5585725065937;
    VoicePanelUITsx12.__initData = tmp54;
    const items8 = [closure_2_40, tmp21, tmp34, tmp6, tmp7, , , , , , , , , , ];
    const onChange = onTouchesMove(VoicePanelUITsx12).onChange;
    onTouchesMove(VoicePanelUITsx12);
    items8[5] = channelId2(tmp2[22]);
    items8[6] = wrapperOffset;
    items8[7] = connected;
    items8[8] = tmp53;
    items8[9] = tmp52;
    items8[10] = 180;
    items8[11] = POP_RESISTANCE;
    items8[12] = tmp(tmp2[21]).scheduleOnRN;
    items8[13] = tmp(tmp2[24]).triggerHapticFeedback;
    items8[14] = IMPACT_MEDIUM;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    c8 = undefined;
    c9 = undefined;
    c10 = undefined;
    c11 = undefined;
    c12 = undefined;
    c13 = undefined;
    [tmp72, tmp73, tmp74, tmp75, tmp76, tmp77, tmp78, tmp79, tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86] = items8;
    class VoicePanelUITsx13 {
      constructor(arg0) {
        obj = closure_0;
        if (!closure_0.get().cancel) {
          tmp = arg0;
          tmp2 = closure_1;
          if (!tmp2) {
            tmp3 = closure_2;
            tmp4 = closure_3;
            if (closure_2.get() === closure_3) {
              tmp5 = closure_4;
              tmp6 = closure_5;
              point = { x: null, y: null };
              num = -1;
              point.x = -1 * (obj.get().absoluteXStart - arg0.absoluteX);
              point.y = -1 * (obj.get().absoluteYStart - arg0.absoluteY);
              tmp7 = closure_4(closure_5, point);
            }
          }
          num2 = -1;
          result = -1 * (obj.get().absoluteYStart - arg0.absoluteY);
          value = !tmp2;
          if (value) {
            tmp10 = closure_6;
            value = closure_6.get();
          }
          if (value) {
            value = !obj.get().requiresPop;
          }
          if (value) {
            num3 = 0;
            value = result <= 0;
          }
          if (value) {
            obj1 = {};
            set = obj.set;
            tmp11 = obj1;
            merged = Object.assign(obj.get());
            flag = true;
            obj1.requiresPop = true;
            result1 = set(obj1);
          }
          obj4 = closure_7;
          if (closure_7.get()) {
            num4 = 0;
            if (result < 0) {
              flag3 = false;
              result2 = obj4.set(false);
            }
            if (tmp2) {
              tmp31 = closure_6;
              diff = result;
              if (closure_6.get()) {
                tmp32 = closure_4;
                obj8 = { requiresPop: null };
                tmp33 = closure_9;
                obj8.requiresPop = result <= closure_9;
                tmp34 = closure_4(obj, obj8);
                diff = result;
              }
            } else {
              diff = result;
              if (obj.get().requiresPop) {
                tmp20 = globalThis;
                _Math = Math;
                num6 = 0;
                bound = Math.max(result, 0);
                tmp22 = closure_9;
                if (bound <= closure_9) {
                  tmp30 = closure_10;
                  diff = bound - bound * closure_10;
                } else {
                  obj9 = {};
                  set2 = obj.set;
                  tmp23 = obj9;
                  merged1 = Object.assign(obj.get());
                  flag4 = false;
                  obj9.requiresPop = false;
                  set2Result = set2(obj9);
                  tmp26 = closure_11;
                  tmp27 = closure_12;
                  tmp28 = closure_13;
                  tmp29 = closure_11(closure_12, closure_13);
                  diff = result;
                }
              }
            }
            tmp35 = closure_4;
            tmp36 = closure_5;
            point1 = { y: null, x: 0 };
            point1.y = diff;
            tmp37 = closure_4(closure_5, point1);
          }
          value1 = obj4.get();
          tmp15 = !value1;
          if (tmp15) {
            tmp16 = closure_8;
            num5 = 0;
            tmp15 = closure_8.get() <= 0;
          }
          if (tmp15) {
            flag2 = true;
            result3 = obj4.set(true);
          }
        }
        return;
      }
    }
    const items9 = [tmp73, tmp74, tmp75, tmp76, tmp77, tmp78, tmp79, tmp80, tmp81, tmp82, tmp83, tmp84, tmp85, tmp86];
    VoicePanelUITsx13.__closure = items9;
    VoicePanelUITsx13.__workletHash = 9108776786773;
    VoicePanelUITsx13.__initData = tmp72;
    const items10 = [closure_2_41, tmp53, tmp21, , , , , ];
    const onTouchesCancelled = onChange(VoicePanelUITsx13).onTouchesCancelled;
    onChange(VoicePanelUITsx13);
    items10[3] = channelId2(tmp2[22]);
    items10[4] = isDockEnabled2;
    items10[5] = mode;
    items10[6] = tmp35;
    items10[7] = wrapperOffset;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    [tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95] = items10;
    const tmp71 = IMPACT_MEDIUM;
    class VoicePanelUITsx14 {
      constructor() {
        result = closure_0.set(false);
        active = closure_1.get().active;
        tmp2 = closure_2;
        tmp3 = closure_2(closure_1, { cancel: false, active: false });
        tmp4 = closure_3 && !active;
        if (tmp4) {
          tmp5 = closure_4;
          tmp6 = closure_5;
          tmp4 = closure_4.get() !== closure_5.PANEL;
        }
        if (!tmp4) {
          tmp7 = closure_6;
          tmp2Result = tmp2(closure_6, { gestureActive: false, x: 0, y: 0 });
        }
        return;
      }
    }
    const items11 = [tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95];
    VoicePanelUITsx14.__closure = items11;
    VoicePanelUITsx14.__workletHash = 9035609133030;
    VoicePanelUITsx14.__initData = tmp88;
    const items12 = [closure_2_42, tmp21, tmp34, tmp6, tmp22, tmp53, wrapperDimensions, heldSheetTop, tmp5, isHeldElsewhere, tmp37, 0.2, , , , , , , , , , , , ];
    const onEnd = onTouchesCancelled(VoicePanelUITsx14).onEnd;
    onTouchesCancelled(VoicePanelUITsx14);
    items12[12] = tmp(tmp2[26]).SHEET_COMMIT_FLING_VELOCITY;
    items12[13] = tmp(tmp2[21]).scheduleOnRN;
    items12[14] = tmp(tmp2[24]).triggerHapticFeedback;
    items12[15] = tmp71;
    items12[16] = committedMode;
    items12[17] = tmp7;
    items12[18] = setMode;
    items12[19] = channelId2(tmp2[22]);
    items12[20] = dismissPanel2;
    items12[21] = tmp(tmp2[27]).calculatePIPPositionFromVelocity;
    items12[22] = tmp19;
    items12[23] = tmp20;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    c8 = undefined;
    c9 = undefined;
    c10 = undefined;
    c11 = undefined;
    c12 = undefined;
    c13 = undefined;
    c14 = undefined;
    let c15;
    let c16;
    let c17;
    let c18;
    let c19;
    let c20;
    let c21;
    let c22;
    [tmp97, tmp98, tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108, tmp109, tmp110, tmp111, tmp112, tmp113, tmp114, tmp115, tmp116, tmp117, tmp118, tmp119, tmp120] = items12;
    class VoicePanelUITsx15 {
      constructor(arg0) {
        obj = closure_0;
        if (!closure_0.get().cancel) {
          tmp = arg0;
          velocityY = arg0.velocityY;
          tmp2 = closure_1;
          obj2 = closure_2;
          ({ velocityX, absoluteX, absoluteY } = arg0);
          value = closure_2.get();
          if (closure_1) {
            tmp44 = closure_3;
            if (value !== closure_3) {
              tmp72 = closure_4;
              flag5 = false;
              result = closure_4.set(false);
              return;
            } else {
              tmp75 = closure_5;
              tmp77 = closure_6;
              diff = closure_5.get().drawerHeight - closure_5.get().drawerY;
              diff1 = diff - closure_6.get();
              num2 = 0;
              if (velocityY > 0) {
                tmp79 = closure_7;
                if (!closure_7.get()) {
                  tmp45 = closure_8;
                  if (!closure_8.get()) {
                    tmp46 = closure_9;
                    tmp47 = closure_10;
                    if (closure_9.get().y > diff1 * closure_10) {
                      tmp48 = closure_18;
                      tmp49 = closure_18(tmp46, { gestureActive: false });
                      tmp50 = closure_12;
                      tmp51 = closure_19;
                      tmp52 = closure_12(closure_19);
                      return;
                    }
                  }
                }
                tmp53 = closure_9;
                tmp54 = closure_10;
                if (closure_9.get().y <= diff1 * closure_10) {
                  tmp55 = closure_11;
                }
                tmp61 = closure_12;
                tmp62 = closure_13;
                tmp63 = closure_14;
                tmp64 = closure_12(closure_13, closure_14);
                tmp65 = closure_15;
                tmp66 = closure_16;
                result1 = closure_15.set(closure_16);
                tmp68 = closure_17;
                tmp69 = closure_12(closure_17, closure_16);
                tmp70 = closure_18;
                tmp71 = closure_18(tmp53, { gestureActive: false, x: 0, y: 0 });
                return;
              }
              tmp56 = closure_18;
              tmp57 = closure_9;
              tmp58 = closure_18(closure_9, { gestureActive: false, x: 0, y: 0 });
              tmp59 = closure_4;
              flag4 = false;
              result2 = closure_4.set(false);
              return;
            }
          } else if (value === closure_16) {
            tmp35 = closure_20;
            obj1 = { velocityX: null, velocityY: null, absoluteX: null, absoluteY: null, windowDimensions: null, safeArea: null };
            obj1.velocityX = velocityX;
            obj1.velocityY = velocityY;
            obj1.absoluteX = absoluteX;
            obj1.absoluteY = absoluteY;
            tmp36 = closure_21;
            obj1.windowDimensions = closure_21.get();
            tmp37 = closure_22;
            obj1.safeArea = closure_22.get();
            tmp38 = closure_20(obj1);
            tmp39 = closure_18;
            tmp40 = closure_5;
            obj5 = { pipX: null, pipY: null };
            ({ pipX: obj4.pipX, pipY: obj4.pipY } = tmp38);
            tmp41 = closure_18(closure_5, obj5);
            tmp42 = closure_9;
            tmp43 = closure_18(closure_9, { gestureActive: false });
          } else {
            tmp74 = closure_3;
            if (obj2.get() === closure_3) {
              num = 0;
              if (velocityY > 0) {
                tmp10 = closure_7;
                if (closure_7.get()) {
                  if (obj.get().requiresPop) {
                    tmp30 = closure_18;
                    tmp31 = closure_9;
                    tmp32 = closure_18(closure_9, { gestureActive: false, x: 0, y: 0 });
                    tmp33 = closure_4;
                    flag3 = false;
                    result3 = closure_4.set(false);
                  } else {
                    tmp24 = closure_12;
                    tmp25 = closure_17;
                    tmp26 = closure_12(closure_17, tmp4);
                    tmp27 = closure_18;
                    tmp28 = closure_9;
                    tmp29 = closure_18(closure_9, { gestureActive: false, x: 0, y: 0 });
                  }
                } else {
                  tmp11 = closure_5;
                  tmp13 = closure_9;
                  diff2 = closure_5.get().drawerHeight - closure_5.get().drawerY;
                  tmp14 = closure_10;
                  if (closure_9.get().y > diff2 * closure_10) {
                    tmp19 = closure_18;
                    tmp20 = closure_18(tmp13, { gestureActive: false });
                    tmp21 = closure_12;
                    tmp22 = closure_19;
                    tmp23 = closure_12(closure_19);
                  } else {
                    tmp15 = closure_18;
                    tmp16 = closure_18(tmp13, { gestureActive: false, x: 0, y: 0 });
                    tmp17 = closure_4;
                    flag2 = false;
                    result4 = closure_4.set(false);
                  }
                }
              } else {
                tmp5 = closure_18;
                tmp6 = closure_9;
                tmp7 = closure_18(closure_9, { gestureActive: false, x: 0, y: 0 });
                tmp8 = closure_4;
                flag = false;
                result5 = closure_4.set(false);
              }
            }
          }
        }
        return;
      }
    }
    const items13 = [tmp98, tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108, tmp109, tmp110, tmp111, tmp112, tmp113, tmp114, tmp115, tmp116, tmp117, tmp118, tmp119, tmp120];
    VoicePanelUITsx15.__closure = items13;
    VoicePanelUITsx15.__workletHash = 802714476825;
    VoicePanelUITsx15.__initData = tmp97;
    const items14 = [closure_2_43, tmp34, , , , , , , , ];
    const onFinalize = onEnd(VoicePanelUITsx15).onFinalize;
    onEnd(VoicePanelUITsx15);
    items14[2] = channelId2(tmp2[22]);
    items14[3] = sharedValue4;
    items14[4] = wrapperOffset;
    items14[5] = tmp53;
    items14[6] = tmp(tmp2[21]).scheduleOnRN;
    items14[7] = unlock;
    items14[8] = mode;
    items14[9] = tmp22;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    c6 = undefined;
    c7 = undefined;
    c8 = undefined;
    [tmp122, tmp123, tmp124, tmp125, tmp126, tmp127, tmp128, tmp129, tmp130, tmp131] = items14;
    class VoicePanelUITsx16 {
      constructor() {
        tmp = closure_0;
        if (tmp) {
          tmp12 = closure_1;
          tmp13 = closure_2;
          tmp14 = closure_1(closure_2, { cancel: false, active: false });
          tmp15 = closure_3;
          tmp16 = closure_1(closure_3, { gestureActive: false });
          tmp17 = closure_4;
          flag = false;
          result = closure_4.set(false);
          tmp19 = closure_5;
          tmp20 = closure_6;
          tmp21 = closure_5(closure_6);
          return;
        } else {
          tmp2 = closure_3;
          num = 0;
          tmp3 = 0 !== closure_3.get().y;
          if (tmp3) {
            tmp4 = closure_7;
            tmp5 = closure_8;
            tmp3 = closure_7.get() === closure_8;
          }
          if (!tmp3) {
            tmp6 = closure_1;
            tmp7 = closure_2;
            tmp8 = closure_1(closure_2, { cancel: false, active: false });
          }
          tmp9 = closure_5;
          tmp10 = closure_6;
          tmp11 = closure_5(closure_6);
          return;
        }
      }
    }
    const items15 = [tmp123, tmp124, tmp125, tmp126, tmp127, tmp128, tmp129, tmp130, tmp131];
    VoicePanelUITsx16.__closure = items15;
    VoicePanelUITsx16.__workletHash = 14843745454425;
    VoicePanelUITsx16.__initData = tmp122;
    return Race(onStartResult, onFinalize(VoicePanelUITsx16));
  }, items16);
  const items17 = [closure_44, scrollPosition, dragScrolling];
  [tmp60, tmp61, tmp62] = items17;
  const obj9 = { onBeginDrag, onEndDrag, onMomentumEnd, onScroll };
  onBeginDrag = function onBeginDrag(contentOffset) {
    const result = _undefined.set(contentOffset.contentOffset.y);
    const result1 = _undefined2.set(true);
  };
  const items18 = [tmp61, tmp62];
  onBeginDrag.__closure = items18;
  onBeginDrag.__workletHash = 8633607408588;
  onBeginDrag.__initData = tmp60;
  const items19 = [closure_45, dragScrolling];
  [tmp63, tmp64] = items19;
  onEndDrag = function onEndDrag() {
    const result = _undefined.set(false);
  };
  const items20 = [tmp64];
  onEndDrag.__closure = items20;
  onEndDrag.__workletHash = 11956201505031;
  onEndDrag.__initData = tmp63;
  const items21 = [closure_46, dragScrolling];
  [tmp65, tmp66] = items21;
  onMomentumEnd = function onMomentumEnd() {
    const result = _undefined.set(false);
  };
  const items22 = [tmp66];
  onMomentumEnd.__closure = items22;
  onMomentumEnd.__workletHash = 4833992480478;
  onMomentumEnd.__initData = tmp65;
  const items23 = [closure_47, sharedValue1, sharedValue2, scrollPosition, , , , , , , ];
  const useAnimatedScrollHandler = tmp14(1662).useAnimatedScrollHandler;
  items23[4] = tmp14(1662).scrollTo;
  items23[5] = animatedRef;
  items23[6] = computeViewableChunksFromScrollPosition;
  items23[7] = windowDimensions;
  items23[8] = sharedValue;
  items23[9] = updateSharedValueIfChangedDefault;
  items23[10] = sharedValue3;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  let c7;
  let c8;
  let c9;
  [tmp67, tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76, tmp77] = items23;
  onScroll = function onScroll(contentOffset) {
    if (_undefined.get()) {
      if (!_undefined2.get()) {
        if (_undefined3.get() < 0) {
          const result = obj3.set(0);
        }
        const value = obj3.get();
        const _Math = Math;
        if (Math.abs(contentOffset.contentOffset.y - value) >= 0.1) {
          const result1 = obj2.set(true);
          _undefined4(c4, 0, value, false);
          const result2 = obj2.set(false);
        }
      }
    } else {
      let tmp;
      if (_undefined3.get() !== contentOffset.contentOffset.y) {
        const value2 = obj.get();
        tmp = _undefined5(value2, _undefined6.get().height, _undefined7.get());
      }
      const result3 = obj.set(contentOffset.contentOffset.y);
      if (null != tmp) {
        _undefined8(c9, tmp);
      }
    }
  };
  const items24 = [tmp68, tmp69, tmp70, tmp71, tmp72, tmp73, tmp74, tmp75, tmp76, tmp77];
  onScroll.__closure = items24;
  onScroll.__workletHash = 5096849357050;
  onScroll.__initData = tmp67;
  const items25 = [closure_48, mode];
  c0 = undefined;
  [tmp79, tmp80] = items25;
  const animatedScrollHandler = useAnimatedScrollHandler(obj9);
  const tmp14Result9 = tmp14(1662);
  class VoicePanelUITsx21 {
    constructor() {
      return _undefined.get();
    }
  }
  const items26 = [tmp80];
  VoicePanelUITsx21.__closure = items26;
  VoicePanelUITsx21.__workletHash = 2093664361167;
  VoicePanelUITsx21.__initData = tmp79;
  const items27 = [closure_49, PANEL, PIP, sharedValue1];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp81, tmp82, tmp83, tmp84] = items27;
  class VoicePanelUITsx22 {
    constructor(arg0, arg1) {
      const tmp = null != arg1 && arg0 !== arg1;
      if (tmp) {
        if (arg0 === c0) {
          if (arg1 === c1) {
            const result = _undefined.set(false);
          }
        }
        if (arg0 === c1) {
          const result1 = _undefined.set(true);
        }
      }
    }
  }
  const items28 = [tmp82, tmp83, tmp84];
  VoicePanelUITsx22.__closure = items28;
  VoicePanelUITsx22.__workletHash = 15732596215739;
  VoicePanelUITsx22.__initData = tmp81;
  const animatedReaction1 = tmp14Result9.useAnimatedReaction(VoicePanelUITsx21, VoicePanelUITsx22);
  const tmp14Result10 = tmp14(5916);
  const token = tmp14Result10.useToken(nativeDefault.modules.mobile.VOICE_PANEL_GUTTER);
  const items29 = [closure_50, mode, PIP, focused, isRemoteDrawer, sharedValue1, , , ];
  const useAnimatedProps = tmp14(1662).useAnimatedProps;
  tmp14(1662);
  items29[6] = calculateVoicePanelHeaderSpecsDefault;
  items29[7] = safeArea;
  items29[8] = token;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  [tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95, tmp96] = items29;
  class VoicePanelUITsx23 {
    constructor() {
      let rect;
      let value2;
      const tmp = _undefined.get() === c1;
      const value = tmp || null != _undefined2.get() || _undefined3.get();
      let str = "auto";
      if (tmp) {
        str = "none";
      }
      const obj = { pointerEvents: str, scrollEnabled: !value, showsVerticalScrollIndicator: !value2 && !value, scrollIndicatorInsets: rect };
      value2 = _undefined4.get();
      rect = { top: _undefined5(_undefined6.get(), c7).height - _undefined6.get().top, bottom: _undefined6.get().bottom };
      return obj;
    }
  }
  const items30 = [tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95, tmp96];
  VoicePanelUITsx23.__closure = items30;
  VoicePanelUITsx23.__workletHash = 5542943560771;
  VoicePanelUITsx23.__initData = tmp88;
  const items31 = [sharedValue];
  const animatedProps = useAnimatedProps(VoicePanelUITsx23);
  const callback4 = obj.useCallback((arg0, arg1) => {
    const result = sharedValue.set(arg1);
  }, items31);
  const items32 = [closure_51, isDockConnected, sheetExitProgress, sheetMorphOrigin, windowDimensions, dockMinimizeProgress, mode, PIP, DISMISSED, connected, sharedValue4, wrapperDimensions, wrapperOffset];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  let c10;
  let c11;
  [tmp99, tmp100, tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108, tmp109, tmp110, tmp111] = items32;
  const tmp14Result12 = tmp14(1662);
  class VoicePanelUITsx24 {
    constructor() {
      if (_undefined.get()) {
        const diff = 1 - _undefined2.get();
        const value = _undefined3.get();
        if (null != value) {
          const height2 = _undefined4.get().height;
          const _Math3 = Math;
          const _Math4 = Math;
          const bound = Math.min(Math.max((height2 - value.y) / height2, 0), 1);
          return bound * (1 - _undefined5.get()) * diff;
        } else {
          return (1 - _undefined5.get()) * diff;
        }
      } else {
        const value2 = _undefined6.get();
        if (c6 !== value2) {
          if (c7 !== value2) {
            if (_undefined7.get()) {
              const obj = _undefined8;
              if (_undefined8.get().active) {
                if (obj.get().requiresPop) {
                  return 1;
                }
              }
            }
            const sum = _undefined9.get().drawerY + _undefined10.get().y;
            const height = _undefined4.get().height;
            const _Math = Math;
            const _Math2 = Math;
            return Math.min(Math.max((height - sum) / height, 0), 1);
          }
        }
        return 0;
      }
    }
  }
  const items33 = [tmp100, tmp101, tmp102, tmp103, tmp104, tmp105, tmp106, tmp107, tmp108, tmp109, tmp110, tmp111];
  VoicePanelUITsx24.__closure = items33;
  VoicePanelUITsx24.__workletHash = 6371591153257;
  VoicePanelUITsx24.__initData = tmp99;
  const derivedValue = tmp14Result12.useDerivedValue(VoicePanelUITsx24);
  const tmp114 = closure_19;
  const tmp115 = closure_18;
  const obj10 = { children: items34 };
  const tmp113 = useControlsHoverGestureDefault();
  const obj11 = { zIndex: 2, children: closure_18(tmp2Result, obj12) };
  const LayerScope = tmp14(7826).LayerScope;
  obj12 = { wrapperOffset, gestureState: sharedValue4, layout: voicePanelLayoutTransitionDefault };
  tmp2Result = VoicePanelHeaderDefault;
  items34 = [closure_18(LayerScope, obj11), , ];
  const obj13 = { gesture: memo1, children: closure_18(View, obj14) };
  const GestureDetector = tmp14(7189).GestureDetector;
  obj14 = { style: StyleSheet.absoluteFill, layout: voicePanelLayoutTransitionDefault, collapsable: false, children: closure_18(GestureDetector2, obj15) };
  View = module_1662.View;
  obj15 = { gesture: memo, children: closure_19(closure_28, obj16) };
  obj16 = { layout: scrollViewLayoutTransition, ref: animatedRef, onScroll: animatedScrollHandler, onMomentumScrollEnd: NOOP, animatedProps, style: tmp.scrollView, onContentSizeChange: callback4, contentContainerStyle: tmp.scrollViewContent, scrollEventThrottle: 8.333333333333334, children: items35 };
  GestureDetector2 = tmp14(7189).GestureDetector;
  items35 = [closure_18(VoicePanelCardViewDefault, { viewableChunks: sharedValue3 }), closure_18(VoicePanelPreJoinContentDefault, {})];
  items34[1] = closure_18(GestureDetector, obj13);
  items34[2] = closure_18(VoicePanelVoiceChannelAppDefault, {});
  const tmp117 = closure_19(closure_20, obj10);
  const effect = obj.useEffect(() => closure_1(true), []);
  let tmp115Result2 = null;
  if (first) {
    const obj17 = { value: analyticsLocations, children: tmp114(LayerScope2, obj23) };
    const AnalyticsLocationProvider = tmp14(7834).AnalyticsLocationProvider;
    LayerScope2 = tmp14(7826).LayerScope;
    const items36 = [tmp115(VoicePanelSystemUIManagerDefault, {}), , ];
    const tmp120 = closure_67;
    const obj18 = { opacity: derivedValue, onPress: dismissPanel };
    items36[1] = tmp115(closure_67, obj18);
    const obj19 = { gesture: tmp113, children: tmp114(tmp2Result2, obj20) };
    const GestureDetector3 = tmp14(7189).GestureDetector;
    const tmp122 = globalThis;
    let _HermesInternal = HermesInternal;
    let str = "voice-panel-ui-";
    obj20 = { style: tmp.accessibilityView, nativeID: "voice-panel-ui-" + channelId, accessibilityViewIsModal: true, layout: voicePanelLayoutTransitionDefault, onAccessibilityEscape: closeVoicePanelsDefault, children: items37 };
    tmp2Result2 = VoicePanelAccessibilityViewDefault;
    items37 = [tmp115(VoicePanelDismissableContentDefault, {}), , , ];
    const obj21 = { wrapperOffset, children: tmp115Result };
    tmp115Result = tmp117;
    const tmp123 = AnimatedWrapper;
    if (isDockEnabled) {
      const obj22 = { children: tmp117 };
      tmp115Result = tmp115(tmp14(20484).VoicePanelContentWithDock, obj22);
    }
    items37[1] = tmp115(tmp123, obj21);
    obj23 = { children: items36 };
    items37[2] = tmp115(tmp2(isDockEnabled ? 20555 : 20565), {});
    const obj24 = { gestureState: sharedValue4 };
    items37[3] = tmp115(VoicePanelControlsDefault, obj24);
    items36[2] = tmp115(GestureDetector3, obj19);
    tmp115Result2 = tmp115(AnalyticsLocationProvider, obj17);
  }
  return tmp115Result2;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelUI.tsx");

export default memoResult;
export const REDUCED_MOTION_OPACITY_PHYSICS = obj3;
