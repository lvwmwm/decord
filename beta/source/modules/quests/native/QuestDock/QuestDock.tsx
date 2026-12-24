// Module ID: 17766
// Function ID: 17767
// Name: QuestDock
// Dependencies: [5, 32, 109, 19, 17, 1392, 17663, 6269, 17665, 1071, 1082, 21, 5396, 575, 1383, 17699, 17673, 17662, 17666, 17669, 17765, 17670, 5906, 1662, 9109, 9929, 1637, 17671, 5914, 17767, 5934, 17664, 5940, 17768, 5903, 1114, 17769, 17770, 17771, 5907, 9926, 6272, 17772, 6159, 6164, 6276, 9943, 504, 9918, 5429, 14977, 10047, 17773, 17659, 10042, 1259, 17774, 17775, 17785, 17786, 17791, 15004, 17795, 17800, 17801, 17803, 17804, 17805, 17808, 17809, 7489, 17810, 2]

// Module 17766 (QuestDock)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 1082 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import native from "native" /* 5429 */;
import springPresets from "springPresets" /* 5940 */;
import MonitoringAgentDefault from "MonitoringAgent" /* 6159 */;
import MetricEvents from "MetricEvents" /* 6164 */;
import QuestTypes from "QuestTypes" /* 6272 */;
import AdCreativeType from "AdCreativeType" /* 6276 */;
import hooks_QuestHooks from "hooks/QuestHooks" /* 9926 */;
import QuestActionCreators from "QuestActionCreators" /* 9929 */;
import QuestRewardUtils from "QuestRewardUtils" /* 10047 */;
import ThemeContextProvider_RootThemeContextProvider from "ThemeContextProvider/RootThemeContextProvider" /* 14977 */;
import QuestContentImpressionTracker from "QuestContentImpressionTracker" /* 15004 */;
import QuestDockGestureContext from "QuestDockGestureContext" /* 17666 */;
import QuestBarExpandRateV1Experiment from "QuestBarExpandRateV1Experiment" /* 17773 */;
import QuestDockBountyHeaderDefault from "QuestDockBountyHeader" /* 17800 */;
import QuestDockBountyBodyDefault from "QuestDockBountyBody" /* 17801 */;
import QuestDockBountyBackgroundDefault from "QuestDockBountyBackground" /* 17803 */;
import QuestDockPlayableHeaderDefault from "QuestDockPlayableHeader" /* 17804 */;
import QuestDockPlayableBodyDefault from "QuestDockPlayableBody" /* 17805 */;
import QuestDockPlayableBackgroundDefault from "QuestDockPlayableBackground" /* 17808 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1392 */;
import QuestDockStore from "QuestDockStore" /* 17663 */;
import QuestConstants from "QuestConstants" /* 6269 */;
import QuestDockConstants from "QuestDockConstants" /* 17665 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let closure_12, expandedHeight;

let StyleSheet;
let c10;
let c9;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let closure_19;
let closure_20;
let closure_21;
let closure_24;
let closure_25;
let closure_26;
let closure_27;
let closure_28;
let closure_29;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
let rect;
function QuestDockWithGestureAnimation(arg0) {
  let View;
  let activeQuestDockMode;
  let backgroundContent;
  let collapsedContent;
  let expandedContent;
  let intl;
  let items24;
  let items25;
  let items26;
  let items27;
  let items28;
  let items29;
  let items30;
  let items31;
  let layoutVariant;
  let obj12;
  let obj16;
  let obj21;
  let questDockAdCreativeId;
  let questDockWrapperSpecs;
  let setRestingQuestDockMode;
  let str3;
  let str4;
  let str5;
  let tmp102;
  let tmp15Result;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp58;
  let tmp59;
  let tmp60;
  let tmp61;
  let tmp62;
  let tmp63;
  let tmp65;
  let tmp66;
  let tmp67;
  let tmp69;
  let tmp70;
  let tmp71;
  let tmp72;
  let tmp76;
  let tmp77;
  let tmp78;
  let tmp79;
  let tmp80;
  let tmp81;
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
  let windowDimensions;
  let withAndroidOffscreenAlphaCompositingWorkaround;
  ({ layoutVariant, withAndroidOffscreenAlphaCompositingWorkaround } = arg0);
  let isAndroidResult = undefined !== withAndroidOffscreenAlphaCompositingWorkaround;
  ({ backgroundColor, expandedHeight, collapsedContent, expandedContent, backgroundContent } = arg0);
  if (isAndroidResult) {
    isAndroidResult = withAndroidOffscreenAlphaCompositingWorkaround;
  }
  if (isAndroidResult) {
    let obj = questDockAdCreativeId(setRestingQuestDockMode[14]);
    isAndroidResult = obj.isAndroid();
  }
  let tmp4 = "flush" === layoutVariant;
  let str = "fixed";
  if (tmp4) {
    str = "content";
  }
  let str2 = "overlay";
  if (tmp4) {
    str2 = "default";
  }
  let obj2 = questDockAdCreativeId(setRestingQuestDockMode[15]);
  const questDockCreative = obj2.useQuestDockCreative();
  let obj3 = questDockAdCreativeId(setRestingQuestDockMode[16]);
  questDockAdCreativeId = obj3.getQuestDockAdCreativeId(questDockCreative);
  const obj4 = questDockAdCreativeId(setRestingQuestDockMode[17]);
  const questDockExpandHandler = obj4.useQuestDockExpandHandler(questDockCreative);
  const tmp10 = closure_30();
  const context = react.useContext(questDockAdCreativeId(setRestingQuestDockMode[18]).QuestDockGestureContext);
  ({ questDockWrapperSpecs, activeQuestDockMode, windowDimensions } = context);
  const context1 = react.useContext(questDockAdCreativeId(setRestingQuestDockMode[19]).QuestDockExternalCoordinationContext);
  setRestingQuestDockMode = context1.setRestingQuestDockMode;
  const restingQuestDockMode = context1.restingQuestDockMode;
  let items = [setRestingQuestDockMode, questDockAdCreativeId];
  const id = react.useId();
  const callback = react.useCallback(() => {
    setRestingQuestDockMode(QuestDockMode.COLLAPSED, questDockAdCreativeId);
  }, items);
  const isVisibleToUser = react.useContext(questDockExpandHandler(setRestingQuestDockMode[20])).isVisibleToUser;
  const MobileQuestDockClosedStateExperiment = questDockAdCreativeId(setRestingQuestDockMode[21]).MobileQuestDockClosedStateExperiment;
  obj6 = { location: QuestsExperimentLocations.QUESTS_BAR_MOBILE };
  const autoCloseEnabled = MobileQuestDockClosedStateExperiment.useConfig(obj6, { autoTrackExposure: isVisibleToUser }).autoCloseEnabled;
  const obj7 = questDockAdCreativeId(setRestingQuestDockMode[17]);
  const questDockDismissalReset = obj7.useQuestDockDismissalReset({ autoCloseEnabled, creativeId: questDockAdCreativeId });
  const obj8 = questDockAdCreativeId(setRestingQuestDockMode[17]);
  const questDockModeAnimatedReaction = obj8.useQuestDockModeAnimatedReaction();
  const obj9 = questDockAdCreativeId(setRestingQuestDockMode[22]);
  const isScreenReaderEnabled = obj9.useIsScreenReaderEnabled();
  const items1 = [closure_31, restingQuestDockMode, ];
  items1[2] = closure_28;
  let c0;
  let c1;
  [tmp20, tmp21, tmp22] = items1;
  const obj10 = questDockAdCreativeId(setRestingQuestDockMode[23]);
  class QuestDockTsx1 {
    constructor() {
      return _undefined.get() === c1;
    }
  }
  const items2 = [tmp21, tmp22];
  QuestDockTsx1.__closure = items2;
  QuestDockTsx1.__workletHash = 2264714263765;
  QuestDockTsx1.__initData = tmp20;
  const derivedValue = obj10.useDerivedValue(QuestDockTsx1);
  const tmp24 = questDockExpandHandler(setRestingQuestDockMode[24])(derivedValue);
  const items3 = [closure_32, activeQuestDockMode, tmp19];
  c0 = undefined;
  c1 = undefined;
  [tmp25, tmp26, tmp27] = items3;
  const tmp5Result = questDockAdCreativeId(setRestingQuestDockMode[23]);
  class QuestDockTsx2 {
    constructor() {
      return _undefined.get() === c1;
    }
  }
  const items4 = [tmp26, tmp27];
  QuestDockTsx2.__closure = items4;
  QuestDockTsx2.__workletHash = 9407165374294;
  QuestDockTsx2.__initData = tmp25;
  const derivedValue1 = tmp5Result.useDerivedValue(QuestDockTsx2);
  const tmp29 = questDockExpandHandler(setRestingQuestDockMode[24])(derivedValue1) && isVisibleToUser;
  closure_3 = tmp29;
  const items5 = [tmp29];
  const effect = obj5.useEffect(() => {
    if (closure_3) {
      let obj = QuestActionCreators;
      const result = obj.updateQuestDockExpandedOnScreen({ isExpandedOnScreen: true });
      return () => {
        const obj = questDockAdCreativeId(setRestingQuestDockMode[25]);
        return obj.updateQuestDockExpandedOnScreen({ isExpandedOnScreen: false });
      };
    }
  }, items5);
  const top = tmp15(tmp6[26])().top;
  const tmp5Result11 = questDockAdCreativeId(setRestingQuestDockMode[27]);
  const youBarTotalHeight = tmp5Result11.useYouBarTotalHeight();
  const tmp5Result12 = questDockAdCreativeId(setRestingQuestDockMode[28]);
  const token = tmp5Result12.useToken(tmp15(tmp6[13]).modules.mobile.QUEST_DOCK_BORDER_RADIUS);
  const tmp33 = questDockExpandHandler(setRestingQuestDockMode[29])(token);
  const items6 = [closure_33, backgroundColor, , , , , , ];
  const useAnimatedStyle = tmp5(tmp6[23]).useAnimatedStyle;
  questDockAdCreativeId(setRestingQuestDockMode[23]);
  items6[2] = questDockAdCreativeId(setRestingQuestDockMode[30]).withSpring;
  items6[3] = tmp33;
  items6[4] = closure_16;
  items6[5] = questDockWrapperSpecs;
  items6[6] = closure_15;
  items6[7] = questDockAdCreativeId(setRestingQuestDockMode[31]).roundToNearestPixel;
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  [tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44] = items6;
  const tmp35 = closure_16;
  class QuestDockTsx3 {
    constructor() {
      let items;
      size = { backgroundColor, borderBottomRightRadius: _undefined(_undefined2.get(), c3), borderBottomLeftRadius: _undefined(_undefined2.get(), c3), height: _undefined3.get().height, width: _undefined3.get().width, opacity: _undefined(1, c5), transform: items };
      items = [{ translateX: _undefined(_undefined3.get().x + -1 * _undefined4(_undefined3.get().width / 2), c5) }, ];
      ({ translateX: _undefined(_undefined3.get().x + -1 * _undefined4(_undefined3.get().width / 2), c5) });
      items[1] = { translateY: _undefined(_undefined3.get().y, c5) };
      ({ translateY: _undefined(_undefined3.get().y, c5) });
      return size;
    }
  }
  const items7 = [tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44];
  QuestDockTsx3.__closure = items7;
  QuestDockTsx3.__workletHash = 6773388487365;
  QuestDockTsx3.__initData = tmp37;
  const animatedStyle = useAnimatedStyle(QuestDockTsx3);
  const tmp5Result14 = questDockAdCreativeId(setRestingQuestDockMode[23]);
  const sharedValue = tmp5Result14.useSharedValue(0);
  const items8 = [closure_34, , , , ];
  const useAnimatedStyle2 = tmp5(tmp6[23]).useAnimatedStyle;
  questDockAdCreativeId(setRestingQuestDockMode[23]);
  items8[1] = questDockAdCreativeId(setRestingQuestDockMode[30]).withSpring;
  items8[2] = questDockAdCreativeId(setRestingQuestDockMode[23]).interpolate;
  items8[3] = sharedValue;
  items8[4] = questDockAdCreativeId(setRestingQuestDockMode[32]).springStandard;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp48, tmp49, tmp50, tmp51, tmp52] = items8;
  class QuestDockTsx4 {
    constructor() {
      let items;
      const obj = { transform: items };
      items = [{ scale: _undefined(_undefined2(_undefined3.get(), [1, 0], [1, 1]), c3) }];
      ({ scale: _undefined(_undefined2(_undefined3.get(), [1, 0], [1, 1]), c3) });
      return obj;
    }
  }
  const items9 = [tmp49, tmp50, tmp51, tmp52];
  QuestDockTsx4.__closure = items9;
  QuestDockTsx4.__workletHash = 8862471858418;
  QuestDockTsx4.__initData = tmp48;
  const items10 = [setRestingQuestDockMode, questDockAdCreativeId, questDockExpandHandler];
  const animatedStyle2 = useAnimatedStyle2(QuestDockTsx4);
  const items11 = [sharedValue];
  const callback1 = obj5.useCallback(() => {
    setRestingQuestDockMode(QuestDockMode.EXPANDED, questDockAdCreativeId);
    questDockExpandHandler();
  }, items10);
  const items12 = [sharedValue];
  const callback2 = obj5.useCallback(() => {
    const result = sharedValue.set(1);
  }, items11);
  const callback3 = obj5.useCallback(() => {
    const result = sharedValue.set(0);
  }, items12);
  const items13 = [closure_35, , , , , ];
  const useAnimatedStyle3 = tmp5(tmp6[23]).useAnimatedStyle;
  questDockAdCreativeId(setRestingQuestDockMode[23]);
  items13[1] = questDockAdCreativeId(setRestingQuestDockMode[30]).withSpring;
  items13[2] = activeQuestDockMode;
  items13[3] = closure_28;
  items13[4] = closure_15;
  items13[5] = windowDimensions;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp58, tmp59, tmp60, tmp61, tmp62, tmp63] = items13;
  class QuestDockTsx5 {
    constructor() {
      let num = 0;
      const tmp = c0;
      if (_undefined.get() === c2) {
        num = 1;
      }
      const obj = { opacity: tmp(num, c3), height: _undefined2.get().height };
      return obj;
    }
  }
  const items14 = [tmp59, tmp60, tmp61, tmp62, tmp63];
  QuestDockTsx5.__closure = items14;
  QuestDockTsx5.__workletHash = 17445413535248;
  QuestDockTsx5.__initData = tmp58;
  const animatedStyle3 = useAnimatedStyle3(QuestDockTsx5);
  const items15 = [closure_36, activeQuestDockMode, tmp19];
  c0 = undefined;
  c1 = undefined;
  [tmp65, tmp66, tmp67] = items15;
  const tmp5Result17 = questDockAdCreativeId(setRestingQuestDockMode[23]);
  class QuestDockTsx6 {
    constructor() {
      let pointerEvents = "none";
      if (_undefined.get() === c1) {
        pointerEvents = "auto";
      }
      return { pointerEvents };
    }
  }
  const items16 = [tmp66, tmp67];
  QuestDockTsx6.__closure = items16;
  QuestDockTsx6.__workletHash = 10449400228010;
  QuestDockTsx6.__initData = tmp65;
  const animatedProps = tmp5Result17.useAnimatedProps(QuestDockTsx6);
  const items17 = [closure_37, questDockWrapperSpecs, windowDimensions, top];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp69, tmp70, tmp71, tmp72] = items17;
  const tmp5Result18 = questDockAdCreativeId(setRestingQuestDockMode[23]);
  class QuestDockTsx7 {
    constructor() {
      const value = _undefined.get();
      return _undefined2.get().height - c2 - value.height;
    }
  }
  const items18 = [tmp70, tmp71, tmp72];
  QuestDockTsx7.__closure = items18;
  QuestDockTsx7.__workletHash = 15515676447867;
  QuestDockTsx7.__initData = tmp69;
  const derivedValue2 = tmp5Result18.useDerivedValue(QuestDockTsx7);
  const items19 = [closure_38, , , , , ];
  const tmp74 = questDockExpandHandler(setRestingQuestDockMode[24])(derivedValue2);
  const useAnimatedStyle4 = tmp5(tmp6[23]).useAnimatedStyle;
  questDockAdCreativeId(setRestingQuestDockMode[23]);
  items19[1] = questDockAdCreativeId(setRestingQuestDockMode[30]).withSpring;
  items19[2] = activeQuestDockMode;
  items19[3] = closure_27;
  items19[4] = closure_29;
  items19[5] = closure_15;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp76, tmp77, tmp78, tmp79, tmp80, tmp81] = items19;
  class QuestDockTsx8 {
    constructor() {
      let num;
      const tmp = c0;
      if (_undefined.get() === c2) {
        num = 0;
      } else {
        num = 1;
      }
      const obj2 = { opacity: tmp(num, c4) };
      return obj2;
    }
  }
  const items20 = [tmp77, tmp78, tmp79, tmp80, tmp81];
  QuestDockTsx8.__closure = items20;
  QuestDockTsx8.__workletHash = 11633836061202;
  QuestDockTsx8.__initData = tmp76;
  const animatedStyle4 = useAnimatedStyle4(QuestDockTsx8);
  const items21 = [closure_39, "insetHeader" === layoutVariant, activeQuestDockMode, tmp19, closure_17, token, tmp33, , , , , ];
  const useAnimatedStyle5 = tmp5(tmp6[23]).useAnimatedStyle;
  questDockAdCreativeId(setRestingQuestDockMode[23]);
  items21[7] = questDockAdCreativeId(setRestingQuestDockMode[30]).withSpring;
  items21[8] = tmp35;
  items21[9] = closure_19;
  items21[10] = questDockWrapperSpecs;
  items21[11] = closure_18;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  let c7;
  let c8;
  let c9;
  let c10;
  [tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95] = items21;
  class QuestDockTsx9 {
    constructor() {
      if (c0) {
        let tmp4;
        if (_undefined.get() === c2) {
          tmp4 = c3;
        }
        size = { borderTopLeftRadius: tmp4, borderTopRightRadius: null, borderBottomLeftRadius: null, borderBottomRightRadius: null, opacity: null, height: null, width: null, transform: null, borderBottomWidth: null };
        if (c0) {
          let tmp7;
          if (_undefined.get() === c2) {
            tmp7 = c3;
          }
          size.borderTopRightRadius = tmp7;
          if (c0) {
            let value2;
            if (_undefined.get() === c2) {
              value2 = c3;
            }
            size.borderBottomLeftRadius = value2;
            if (c0) {
              let value;
              if (_undefined.get() === c2) {
                value = c3;
              }
              size.borderBottomRightRadius = value;
              let num2 = 1;
              if (_undefined.get() === c2) {
                num2 = 0;
              }
              size.opacity = _undefined(num2, c7);
              if (_undefined.get() === c2) {
                let height;
                if (c0) {
                  height = c8;
                }
                size.height = height;
                if (_undefined.get() === c2) {
                  let width;
                  if (c0) {
                    width = _undefined3.get().width - 2 * c10;
                  }
                  size.width = width;
                  let num5 = 0;
                  if (c0) {
                    let num6 = 0;
                    if (_undefined.get() === c2) {
                      num6 = c10;
                    }
                    num5 = tmp16(num6, tmp18);
                  }
                  const items = [{ translateX: num5 }, ];
                  let num7 = 0;
                  const obj = { translateX: num5 };
                  if (c0) {
                    let num8 = 0;
                    if (_undefined.get() === c2) {
                      num8 = c10;
                    }
                    num7 = tmp16(num8, tmp18);
                  }
                  const obj3 = { translateY: num7 };
                  items[1] = obj3;
                  size.transform = items;
                  let num9 = 0;
                  if (_undefined2.get() > 0) {
                    num9 = 1;
                  }
                  size.borderBottomWidth = num9;
                  return size;
                }
                width = _undefined3.get().width;
              }
              height = _undefined3.get().height;
            }
            value = _undefined2.get();
          }
          value2 = _undefined2.get();
        }
        tmp7 = c4;
      }
      tmp4 = c4;
    }
  }
  const items22 = [tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95];
  QuestDockTsx9.__closure = items22;
  QuestDockTsx9.__workletHash = 16025438669463;
  QuestDockTsx9.__initData = tmp84;
  const items23 = [tmp10.wrapper, ];
  let gestureWrapper = isScreenReaderEnabled;
  const animatedStyle5 = useAnimatedStyle5(QuestDockTsx9);
  const tmp98 = closure_26;
  if (isScreenReaderEnabled) {
    gestureWrapper = tmp10.gestureWrapper;
  }
  items23[1] = gestureWrapper;
  let gestureWrapper2 = isScreenReaderEnabled;
  const obj11 = { style: items23, pointerEvents: "box-none", children: closure_24(View, obj12) };
  View = tmp15(tmp6[23]).View;
  if (isScreenReaderEnabled) {
    gestureWrapper2 = tmp10.gestureWrapper;
  }
  obj12 = { style: items24, pointerEvents: "box-none", children: closure_24(tmp15Result, obj16) };
  items24 = [gestureWrapper2, animatedStyle2];
  const obj13 = { nativeID: id, accessible: false, accessibilityViewIsModal: tmp102, onAccessibilityEscape: callback, style: items25, layout: questDockAdCreativeId(setRestingQuestDockMode[31]).dimensionsLayoutTransition, children: items26 };
  tmp102 = isScreenReaderEnabled;
  tmp15Result = questDockExpandHandler(setRestingQuestDockMode[33]);
  const AccessibilityViewAnimated = tmp5(tmp6[34]).AccessibilityViewAnimated;
  if (tmp102) {
    tmp102 = tmp24;
  }
  items25 = [tmp10.questDockWrapper, { bottom: youBarTotalHeight - tmp10.questDockHeaderBorder.borderWidth }, animatedStyle];
  const obj14 = { style: tmp10.nestedPressable, onPressIn: callback2, onPressOut: callback3, onPress: callback1, pointerEvents: str4, accessibilityElementsHidden: tmp24, importantForAccessibility: str3, accessibilityRole: "button", accessibilityLabel: intl.string(questDockAdCreativeId(setRestingQuestDockMode[35]).t.rjVPdM), accessibilityHint: str5 };
  str3 = "auto";
  str4 = "auto";
  const tmp103 = closure_9;
  if (tmp24) {
    str4 = "none";
  }
  if (tmp24) {
    str3 = "no-hide-descendants";
  }
  intl = tmp5(tmp6[35]).intl;
  str5 = "";
  if (!tmp24) {
    const intl2 = tmp5(tmp6[35]).intl;
    str5 = intl2.string(tmp5(tmp6[35]).t.n0MlOB);
  }
  const obj15 = { children: items31 };
  obj16 = { children: closure_25(AccessibilityViewAnimated, obj13) };
  items26 = [closure_24(tmp103, obj14), , , ];
  const obj17 = { style: items27, layout: questDockAdCreativeId(setRestingQuestDockMode[31]).dimensionsLayoutTransition, pointerEvents: "none" };
  items27 = [tmp10.questDockHeaderBorder, animatedStyle5];
  const View2 = tmp15(tmp6[23]).View;
  items26[1] = closure_24(View2, obj17);
  const obj18 = { style: items28, needsOffscreenAlphaCompositing: isAndroidResult, children: items30 };
  items28 = [tmp10.questDockContentWrapper, animatedStyle4];
  const obj19 = { style: tmp10.questDockContentWrapper, pointerEvents: "box-none", children: items29 };
  const View3 = tmp15(tmp6[23]).View;
  items29 = [closure_24(questDockExpandHandler(tmp6[36]), { hideOnExpand: tmp4, children: collapsedContent }), closure_24(questDockExpandHandler(tmp6[37]), { expandedHeightMode: str, expandedHeight, children: expandedContent })];
  items30 = [closure_25(closure_8, obj19), backgroundContent];
  items26[2] = closure_25(View3, obj18);
  items26[3] = closure_24(questDockExpandHandler(setRestingQuestDockMode[38]), { isExpanded: tmp24, variant: str2 });
  items31 = [closure_24(closure_8, obj11), ];
  const obj20 = { style: animatedStyle3, animatedProps, children: closure_24(questDockAdCreativeId(setRestingQuestDockMode[39]).Backdrop, obj21) };
  const View4 = tmp15(tmp6[23]).View;
  obj21 = { onDismiss: callback, accessibleDismissStyle: { height: tmp74 } };
  items31[1] = closure_24(View4, obj20);
  return closure_25(tmp98, obj15);
}
function QuestDockModeChangeTracker(mode) {
  mode = mode.mode;
  const tmp = _objectWithoutProperties(mode, closure_3);
  const obj = { mode, questContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE };
  const useQuestBarOrDockModeChangeTracking = hooks_QuestHooks.useQuestBarOrDockModeChangeTracking;
  hooks_QuestHooks;
  const merged = Object.assign(tmp);
  const questBarOrDockModeChangeTracking = useQuestBarOrDockModeChangeTracking(obj);
  return null;
}
function QuestBarRenderedTriggerPointWrapper() {
  const effect = react.useEffect(() => {
    const QuestBarRenderedTriggerPoint = require("QuestBarRenderedTriggerPoint").QuestBarRenderedTriggerPoint;
    QuestBarRenderedTriggerPoint.trigger();
  }, []);
  return null;
}
function QuestDockWithEntranceAnimation(adCreativeType) {
  let adCreativeId;
  let backgroundContent;
  let backgroundImageUrl;
  let closure_10;
  let closure_8;
  let closure_9;
  let expandedContent;
  let iconUrl;
  let isRendered;
  let isVisibleToUser;
  let items7;
  let layoutVariant;
  let renderImpressionTracker;
  let require;
  let theme;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp8;
  let trackAssetLoadingFailure;
  ({ renderModeChangeTracker: require, adCreativeId } = adCreativeType);
  adCreativeType = adCreativeType.adCreativeType;
  ({ backgroundImageUrl, iconUrl, layoutVariant: closure_3, theme: _asyncToGenerator, backgroundColor: _slicedToArray, expandedHeight: _objectWithoutProperties, collapsedContent: react, expandedContent: closure_8, backgroundContent: closure_9, withAndroidOffscreenAlphaCompositingWorkaround: closure_10 } = adCreativeType);
  let obj = react;
  ({ renderImpressionTracker, trackAssetLoadingFailure } = adCreativeType);
  let tmp = adCreativeId;
  const tmp2 = adCreativeType;
  const context = react.useContext(adCreativeId(adCreativeType[20]));
  ({ isRendered, isVisibleToUser } = context);
  let obj2 = require("get initialized");
  let items = [closure_12];
  const items1 = [adCreativeId];
  const stateFromStores = obj2.useStateFromStores(items, () => QuestDockStore.getPrevRestingQuestDockMode(adCreativeId), items1);
  closure_12 = _slicedToArray(react.useState(() => performance.now()), 1)[0];
  const ref = react.useRef(false);
  const tmp6 = closure_43();
  let tmp7 = _slicedToArray(react.useState({ width: 0, height: 0 }), 2);
  [tmp8, QuestsExperimentLocations] = tmp7;
  let obj3 = require("QuestsEligibility");
  const isEligibleForQuests = obj3.getIsEligibleForQuests();
  let obj4 = require("QuestDockUtils");
  let result = obj4.isQuestDockBillableVisible(isVisibleToUser, stateFromStores);
  const height = tmp8.height;
  const items2 = [closure_46, , , , ];
  const useAnimatedStyle = require("module_1662").useAnimatedStyle;
  const tmp11 = require("module_1662");
  items2[1] = require("spring/spring").withSpring;
  items2[2] = isRendered;
  items2[3] = obj6;
  items2[4] = height;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp12, tmp13, tmp14, tmp15, tmp16] = items2;
  const tmp5 = _slicedToArray;
  class QuestDockTsx10 {
    constructor() {
      let items;
      let num = 0;
      if (c1) {
        num = 1;
      }
      let num2 = 0;
      const obj = { opacity: _undefined(num, c2, "animate-always"), transform: items };
      if (!c1) {
        num2 = c3;
      }
      items = [{ translateY: _undefined(num2, tmp3) }];
      ({ translateY: _undefined(num2, c2) });
      return obj;
    }
  }
  const items3 = [tmp13, tmp14, tmp15, tmp16];
  QuestDockTsx10.__closure = items3;
  QuestDockTsx10.__workletHash = 11643885627783;
  QuestDockTsx10.__initData = tmp12;
  const animatedStyle = useAnimatedStyle(QuestDockTsx10);
  const tmp18 = constants;
  const tmp5Result = tmp5(obj.useState(constants.PENDING), 2);
  const first = tmp5Result[0];
  expandedHeight = tmp5Result[1];
  const collapsedContent = obj.useEffectEvent((arg0) => {
    if (trackAssetLoadingFailure != null) {
      tmp(arg0);
    }
  });
  const items4 = [backgroundImageUrl, iconUrl];
  const effect = obj.useEffect(() => {
    function preloadQuestDockAssets() {
      obj(...arguments);
    }
    function prefetchWithErrorReporting(arg0) {
      return obj(...arguments);
    }
    let obj = function _prefetchWithErrorReporting() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let closure_0 = arg0;
        if (c6 === 2) {
          c6 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          let c4;
          try {
            c6 = 2;
            if (0 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let closure_2 = tmp;
                let closure_1 = tmp4;
                c4 = 1;
                c5 = 2;
                c6 = 1;
                const obj4 = { value: closure_2_10.prefetch(closure_0), done: false };
                return obj4;
              }
            } else if (1 === c5) {
              c4 = 0;
              closure_1_7(closure_0);
              c6 = 3;
              return { value: false, done: true };
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c4 = 0;
              c6 = 3;
              return { value: true, done: true };
            }
          } catch (tmp13) {
            closure_3 = tmp13;
            if (0 === c4) {
              c6 = 3;
              throw tmp13;
            } else {
              c5 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    obj = function _preloadQuestDockAssets() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let closure_0;
        if (c3 === 2) {
          c3 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            let tmp;
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let closure_1 = tmp4;
                tmp = undefined;
                const items = [];
                if (null != c2) {
                  items.push(prefetchWithErrorReporting(tmp22));
                }
                if (null != c3) {
                  items.push(prefetchWithErrorReporting(tmp14));
                }
                c2 = 1;
                c3 = 1;
                const obj4 = { value: Promise.all(items), done: false };
                return obj4;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              let FAILED;
              tmp = value;
              const tmp7 = closure_1_6;
              if (tmp.every((item) => true === item)) {
                FAILED = tmp10.SUCCEEDED;
              } else {
                FAILED = tmp10.FAILED;
              }
              tmp7(FAILED);
              c3 = 3;
              return { value: "JSON", done: null };
            }
          } catch (tmp18) {
            c3 = 3;
            throw tmp18;
          }
        }
      });
      return obj(...arguments);
    };
    let tmp = preloadQuestDockAssets();
  }, items4);
  const items5 = [first, adCreativeId, adCreativeType];
  const effect1 = obj.useEffect(() => {
    let items;
    if (first === constants.FAILED) {
      const obj = { name: require("MetricEvents").MetricEvents.QUEST_CONTENT_RENDERING_FAILURE, tags: items };
      const increment = adCreativeId(adCreativeType[43]).increment;
      adCreativeId(adCreativeType[43]);
      const _HermesInternal = HermesInternal;
      items = ["ad_creative_id:" + adCreativeId, , , ];
      const _HermesInternal2 = HermesInternal;
      items[1] = "ad_creative_type:" + require("AdCreativeType").AdCreativeType[adCreativeType];
      const _HermesInternal3 = HermesInternal;
      const obj2 = require("AnalyticsTypes");
      items[2] = "quest_content:" + obj2.getQuestContentName(require("QuestTypes").QuestContent.QUEST_BAR_MOBILE);
      items[3] = "reason:asset_loading_error";
      increment(obj);
    }
  }, items5);
  let tmp23 = !isEligibleForQuests;
  if (isEligibleForQuests) {
    tmp23 = first !== tmp18.SUCCEEDED;
  }
  let closure_15 = tmp23;
  const items6 = [tmp23];
  const effect2 = obj.useEffect(() => {
    let obj = QuestActionCreators;
    const obj2 = { isEligibleToBeVisible: !closure_15 };
    let result = obj.updateQuestDockVisibilityEligibility(obj2);
    return () => {
      const obj = closure_1_0(adCreativeType[25]);
      const result = obj.updateQuestDockVisibilityEligibility({ isEligibleToBeVisible: false });
    };
  }, items6);
  let tmp25 = null;
  if (!tmp23) {
    let obj5 = {
      pointerEvents: "box-none",
      style: items7,
      onLayout(height) {
          let items;
          size = { height: height.nativeEvent.layout.height, width: height.nativeEvent.layout.width };
          QuestsExperimentLocations(size);
          if (!ref.current) {
            tmp2.current = true;
            const _Math = Math;
            if (Math.random() < 0.1) {
              const _Math2 = Math;
              const _performance = performance;
              const rounded = Math.round(performance.now() - closure_12);
              const obj = { name: MetricEvents.MetricEvents.QUEST_BAR_MOBILE_TIME_TO_FIRST_PAINT, tags: items };
              const distribution = MonitoringAgentDefault.distribution;
              MonitoringAgentDefault;
              const _HermesInternal = HermesInternal;
              items = ["ad_creative_id:" + adCreativeId, ];
              const _HermesInternal2 = HermesInternal;
              items[1] = "ad_creative_type:" + AdCreativeType.AdCreativeType[adCreativeType];
              distribution(obj, rounded);
            }
          }
        },
      children: renderImpressionTracker(obj6)
    };
    items7 = [tmp6.wrapperAnimated, animatedStyle];
    obj6 = {
      children() {
          let DisableCustomTheme;
          let ThemeContextProvider;
          let items;
          let obj4;
          let obj5;
          const obj = { children: items };
          items = [, , ];
          const obj2 = { mode: stateFromStores };
          items[0] = _require(obj2);
          items[1] = closure_24(QuestBarRenderedTriggerPointWrapper, {});
          const obj3 = { expandedHeight: _objectWithoutProperties, creativeId: adCreativeId, children: closure_24(ThemeContextProvider, obj4) };
          const QuestDockGestureContextProvider = QuestDockGestureContext.QuestDockGestureContextProvider;
          obj4 = { theme: _asyncToGenerator, children: closure_24(DisableCustomTheme, obj5) };
          ThemeContextProvider = native.ThemeContextProvider;
          obj5 = { enabled: null != _asyncToGenerator, children: closure_24(QuestDockWithGestureAnimation, obj6) };
          obj6 = { backgroundColor: _slicedToArray, layoutVariant, expandedHeight: _objectWithoutProperties, collapsedContent: react, expandedContent, backgroundContent, withAndroidOffscreenAlphaCompositingWorkaround: closure_10 };
          DisableCustomTheme = ThemeContextProvider_RootThemeContextProvider.DisableCustomTheme;
          items[2] = closure_24(QuestDockGestureContextProvider, obj3);
          return closure_25(closure_26, obj);
        },
      overrideVisibility: result
    };
    const View = tmp(tmp2[23]).View;
    tmp25 = closure_24(View, obj5);
  }
  return tmp25;
}
class QuestDockQuestContent {
  constructor(quest) {
    let currentUser;
    let tmp5;
    quest = quest.quest;
    const items = [UserStore];
    const obj = get_initialized;
    const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
    const obj2 = QuestRewardUtils;
    const questOrbRewardQuantityForUser = obj2.getQuestOrbRewardQuantityForUser(quest.config, stateFromStores);
    if (null != questOrbRewardQuantityForUser) {
      const obj3 = { quest, orbCount: questOrbRewardQuantityForUser };
      tmp5 = closure_24(ExpandRateV1ExperimentEligibleQuestDockQuestContent, obj3, quest.id);
    } else {
      const obj4 = { quest };
      tmp5 = closure_24(QuestDockQuestContentWithAssets, obj4);
    }
    return tmp5;
  }
}
function ExpandRateV1ExperimentEligibleQuestDockQuestContent(arg0) {
  let orbCount;
  let quest;
  ({ quest, orbCount } = arg0);
  const obj = QuestBarExpandRateV1Experiment;
  const questBarExpandRateV1Config = obj.useQuestBarExpandRateV1Config(QuestsExperimentLocations.QUESTS_BAR_MOBILE);
  const obj2 = { quest, squareAsset: questBarExpandRateV1Config.squareAsset, rewardMessage: questBarExpandRateV1Config.rewardMessage, orbCount };
  return closure_24(QuestDockQuestContentWithAssets, obj2);
}
function QuestDockQuestContentWithAssets(quest) {
  let str3;
  let tmp10Result;
  let tmp10Result2;
  let tmp11;
  let tmp14;
  quest = quest.quest;
  let str = quest.squareAsset;
  if (str === undefined) {
    str = "default";
  }
  let str2 = quest.rewardMessage;
  if (str2 === undefined) {
    str2 = "generic";
  }
  const orbCount = quest.orbCount;
  let obj = quest(9926);
  const onImpression = obj.useQuestBarImpressionSurvey(quest);
  let obj2 = quest(17662);
  const questDockAppThemedBackgroundColor = obj2.useQuestDockAppThemedBackgroundColor();
  const obj3 = quest(17659);
  const staticUrl = obj3.useQuestDockHeroAsset(quest).staticUrl;
  const userStatus = quest.userStatus;
  let enrolledAt;
  const obj4 = quest(17659);
  const questGameLogotypeAssetUrl = obj4.useQuestGameLogotypeAssetUrl(quest);
  if (userStatus != null) {
    enrolledAt = userStatus.enrolledAt;
  }
  let DARK;
  if (null == enrolledAt) {
    DARK = ThemeTypes.DARK;
  }
  let url = questGameLogotypeAssetUrl;
  if ("advertiser" === str) {
    const tmpResult = quest(10042);
    url = tmpResult.getQuestAsset(quest, tmp(10042).QuestAssetType.GAME_TILE, ThemeTypes.DARK).url;
  }
  const obj5 = { quest, children: closure_24(tmp11, obj6) };
  obj6 = {
    adCreativeId: quest.id,
    adCreativeType: quest(6276).AdCreativeType.QUEST,
    backgroundImageUrl: staticUrl,
    iconUrl: url,
    trackAssetLoadingFailure(asset_id) {
      const obj = AnalyticsUtilsDefault;
      const obj2 = { quest_id: quest.id, source: QuestsExperimentLocations.QUESTS_BAR_MOBILE, asset_id };
      obj.track(AnalyticEvents.QUEST_ASSET_LOADING_FAILURE, obj2);
    },
    layoutVariant: str3,
    theme: DARK,
    backgroundColor: questDockAppThemedBackgroundColor,
    expandedHeight,
    collapsedContent: tmp10Result,
    expandedContent: closure_24(tmp14(null != enrolledAt ? 17785 : 17786), {}),
    backgroundContent: tmp10Result2,
    renderImpressionTracker(arg0) {
      let children;
      let overrideVisibility;
      ({ children, overrideVisibility } = arg0);
      const obj = { questOrQuests: quest, overrideVisibility, questContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE, onImpression, children };
      const BillableAdPlacementImpressionTrackerNative = QuestContentImpressionTracker.BillableAdPlacementImpressionTrackerNative;
      return closure_24(BillableAdPlacementImpressionTrackerNative, obj);
    },
    renderModeChangeTracker(mode) {
      const obj = { questId: quest.id, mode: mode.mode };
      return closure_24(QuestDockModeChangeTracker, obj);
    }
  };
  const QuestDockQuestProvider = tmp(17699).QuestDockQuestProvider;
  str3 = "insetHeader";
  tmp11 = QuestDockWithEntranceAnimation;
  if (null != enrolledAt) {
    str3 = "flush";
  }
  if (null != enrolledAt) {
    tmp10Result = tmp10(tmp12(17774), {});
    tmp14 = tmp12;
  } else {
    const obj7 = { squareAsset: str, rewardMessage: str2, orbCount };
    tmp10Result = tmp10(tmp12(17775), obj7);
    tmp14 = tmp12;
  }
  tmp10Result2 = null;
  if (null == enrolledAt) {
    tmp10Result2 = tmp10(tmp14(17791), {});
  }
  return closure_24(QuestDockQuestProvider, obj5);
}
function QuestDockBountyContent(bounty) {
  let obj5;
  bounty = bounty.bounty;
  let obj = bounty(17662);
  const bountyPreviewImageUrl = obj.useBountyPreviewImageUrl(bounty);
  let obj2 = bounty(17662);
  const questDockAppThemedBackgroundColor = obj2.useQuestDockAppThemedBackgroundColor();
  const obj3 = bounty(17795);
  const questDockBountySmokeCollapsedPlaceholderUrl = obj3.getQuestDockBountySmokeCollapsedPlaceholderUrl();
  const obj4 = { bounty, children: closure_24(QuestDockWithEntranceAnimation, obj5) };
  obj5 = {
    adCreativeId: bounty.id,
    adCreativeType: bounty(6276).AdCreativeType.BOUNTY,
    backgroundImageUrl: questDockBountySmokeCollapsedPlaceholderUrl,
    iconUrl: bounty.productIcon,
    trackAssetLoadingFailure(asset_id) {
      const obj = AnalyticsUtilsDefault;
      const obj2 = { source: QuestsExperimentLocations.QUESTS_BAR_MOBILE, ad_creative_id: bounty.id, ad_creative_type: AdCreativeType.AdCreativeType.BOUNTY, asset_id };
      obj.track(AnalyticEvents.AD_ASSET_LOADING_FAILURE, obj2);
    },
    layoutVariant: "insetHeader",
    theme: ThemeTypes.DARK,
    backgroundColor: questDockAppThemedBackgroundColor,
    expandedHeight: expandedHeight2,
    collapsedContent: closure_24(QuestDockBountyHeaderDefault, {}),
    expandedContent: closure_24(QuestDockBountyBodyDefault, {}),
    backgroundContent: closure_24(QuestDockBountyBackgroundDefault, { previewImageUrl: bountyPreviewImageUrl }),
    withAndroidOffscreenAlphaCompositingWorkaround: true,
    renderImpressionTracker(arg0) {
      let children;
      let overrideVisibility;
      ({ children, overrideVisibility } = arg0);
      const obj = { adContentId: bounty.id, adCreativeType: AdCreativeType.AdCreativeType.BOUNTY, overrideVisibility, questContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE, children };
      const BillableAdPlacementImpressionTrackerNative = QuestContentImpressionTracker.BillableAdPlacementImpressionTrackerNative;
      return closure_24(BillableAdPlacementImpressionTrackerNative, obj);
    },
    renderModeChangeTracker(mode) {
      const obj = { adCreativeType: AdCreativeType.AdCreativeType.BOUNTY, adContentId: bounty.id, mode: mode.mode };
      return closure_24(QuestDockModeChangeTracker, obj);
    }
  };
  const QuestDockBountyProvider = bounty(17699).QuestDockBountyProvider;
  return closure_24(QuestDockBountyProvider, obj4);
}
function QuestDockPlayableContent(playable) {
  let obj5;
  playable = playable.playable;
  let obj = playable(17662);
  const bountyPreviewImageUrl = obj.useBountyPreviewImageUrl(playable);
  let obj2 = playable(17662);
  const questDockAppThemedBackgroundColor = obj2.useQuestDockAppThemedBackgroundColor();
  const obj3 = playable(17795);
  const questDockBountySmokeCollapsedPlaceholderUrl = obj3.getQuestDockBountySmokeCollapsedPlaceholderUrl();
  const obj4 = { playable, children: closure_24(QuestDockWithEntranceAnimation, obj5) };
  obj5 = {
    adCreativeId: playable.id,
    adCreativeType: playable(6276).AdCreativeType.PLAYABLE,
    backgroundImageUrl: questDockBountySmokeCollapsedPlaceholderUrl,
    iconUrl: playable.productIcon,
    trackAssetLoadingFailure(asset_id) {
      const obj = AnalyticsUtilsDefault;
      const obj2 = { source: QuestsExperimentLocations.QUESTS_BAR_MOBILE, ad_creative_id: playable.id, ad_creative_type: AdCreativeType.AdCreativeType.PLAYABLE, asset_id };
      obj.track(AnalyticEvents.AD_ASSET_LOADING_FAILURE, obj2);
    },
    layoutVariant: "insetHeader",
    theme: ThemeTypes.DARK,
    backgroundColor: questDockAppThemedBackgroundColor,
    expandedHeight: expandedHeight2,
    collapsedContent: closure_24(QuestDockPlayableHeaderDefault, {}),
    expandedContent: closure_24(QuestDockPlayableBodyDefault, {}),
    backgroundContent: closure_24(QuestDockPlayableBackgroundDefault, { previewImageUrl: bountyPreviewImageUrl }),
    withAndroidOffscreenAlphaCompositingWorkaround: true,
    renderImpressionTracker(arg0) {
      let children;
      let overrideVisibility;
      ({ children, overrideVisibility } = arg0);
      const obj = { adContentId: playable.id, adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE, overrideVisibility, questContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE, sourceQuestContent: QuestTypes.QuestContent.QUEST_BAR_MOBILE, children };
      const BillableAdPlacementImpressionTrackerNative = QuestContentImpressionTracker.BillableAdPlacementImpressionTrackerNative;
      return closure_24(BillableAdPlacementImpressionTrackerNative, obj);
    },
    renderModeChangeTracker(mode) {
      const obj = { adCreativeType: AdCreativeType.AdCreativeType.PLAYABLE, adContentId: playable.id, mode: mode.mode };
      return closure_24(QuestDockModeChangeTracker, obj);
    }
  };
  const QuestDockPlayableProvider = playable(17699).QuestDockPlayableProvider;
  return closure_24(QuestDockPlayableProvider, obj4);
}
let closure_3 = ["mode"];
({ View: metroImportAll, StyleSheet, Pressable: c9, Image: c10 } = react_native);
const QuestDockMode = QuestConstants.QuestDockMode;
const QuestsExperimentLocations = QuestConstants.QuestsExperimentLocations;
({ QUEST_DOCK_MODE_CHANGE_PHYSICS: closure_15, QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED: closure_16, QUEST_DOCK_CONTENT_BORDER_RADII: closure_17, QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED: closure_18, QUEST_DOCK_COLLAPSED_HEIGHT: closure_19, QUEST_DOCK_LANDSCAPE_MEDIA_EXPANDED_HEIGHT: closure_20, QUEST_DOCK_PORTRAIT_MEDIA_EXPANDED_HEIGHT: closure_21 } = QuestDockConstants);
const AnalyticEvents = Constants.AnalyticEvents;
const ThemeTypes = Constants2.ThemeTypes;
({ jsx: closure_24, jsxs: closure_25, Fragment: closure_26 } = Fragment);
({ CLOSED: closure_27, EXPANDED: closure_28, SOFT_DISMISSED: closure_29 } = QuestDockMode);
let createStyles = createStyles_mod;
let obj = { wrapper: { position: "absolute", left: "50%", bottom: 0, zIndex: 1 }, gestureWrapper: obj2, questDockWrapper: rect, questDockContentWrapper: obj3, questDockHeaderBorder: obj4, nestedPressable: obj5 };
obj2 = {};
createStyles = createStyles.createStyles;
let merged = Object.assign(StyleSheet.absoluteFillObject);
rect = { position: "absolute", bottom: 0, left: "50%", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.modules.mobile.QUEST_DOCK_BORDER_RADIUS, zIndex: 1 };
obj3 = { justifyContent: "flex-end", zIndex: 4 };
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4 = { bottom: undefined, right: undefined, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, zIndex: 5 };
const merged2 = Object.assign(StyleSheet.absoluteFillObject);
obj5 = { zIndex: 6 };
const merged3 = Object.assign(StyleSheet.absoluteFillObject);
let closure_30 = createStyles(obj);
let closure_31 = { code: "(function QuestDockTsx1(){let[restingQuestDockMode,QUEST_DOCK_MODE_EXPANDED]=this.__closure;return restingQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED;})" };
let closure_32 = { code: "(function QuestDockTsx2(){let[activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED]=this.__closure;return activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED;})" };
let closure_33 = { code: "(function QuestDockTsx3(){let[backgroundColor,withSpring,bottomBorderRadius,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED,questDockWrapperSpecs,QUEST_DOCK_MODE_CHANGE_PHYSICS,roundToNearestPixel]=this.__closure;return{backgroundColor:backgroundColor,borderBottomRightRadius:withSpring(bottomBorderRadius.get(),QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED),borderBottomLeftRadius:withSpring(bottomBorderRadius.get(),QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED),height:questDockWrapperSpecs.get().height,width:questDockWrapperSpecs.get().width,opacity:withSpring(1,QUEST_DOCK_MODE_CHANGE_PHYSICS),transform:[{translateX:withSpring(questDockWrapperSpecs.get().x+roundToNearestPixel(questDockWrapperSpecs.get().width/2)*-1,QUEST_DOCK_MODE_CHANGE_PHYSICS)},{translateY:withSpring(questDockWrapperSpecs.get().y,QUEST_DOCK_MODE_CHANGE_PHYSICS)}]};})" };
let closure_34 = { code: "(function QuestDockTsx4(){let[withSpring,interpolate,isPressed,springStandard]=this.__closure;return{transform:[{scale:withSpring(interpolate(isPressed.get(),[1,0],[1,1]),springStandard)}]};})" };
let closure_35 = { code: "(function QuestDockTsx5(){let[withSpring,activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_MODE_CHANGE_PHYSICS,windowDimensions]=this.__closure;return{opacity:withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?1:0,QUEST_DOCK_MODE_CHANGE_PHYSICS),height:windowDimensions.get().height};})" };
let closure_36 = { code: "(function QuestDockTsx6(){let[activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED]=this.__closure;return{pointerEvents:activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?'auto':'none'};})" };
let closure_37 = { code: "(function QuestDockTsx7(){let[questDockWrapperSpecs,windowDimensions,safeAreaTop]=this.__closure;const specs=questDockWrapperSpecs.get();const windowHeight=windowDimensions.get().height;return windowHeight-safeAreaTop-specs.height;})" };
let closure_38 = { code: "(function QuestDockTsx8(){let[withSpring,activeQuestDockMode,QUEST_DOCK_MODE_CLOSED,QUEST_DOCK_MODE_SOFT_DISMISSED,QUEST_DOCK_MODE_CHANGE_PHYSICS]=this.__closure;return{opacity:withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_CLOSED||activeQuestDockMode.get()===QUEST_DOCK_MODE_SOFT_DISMISSED?0:1,QUEST_DOCK_MODE_CHANGE_PHYSICS)};})" };
let closure_39 = { code: "(function QuestDockTsx9(){let[hasInsetHeaderTile,activeQuestDockMode,QUEST_DOCK_MODE_EXPANDED,QUEST_DOCK_CONTENT_BORDER_RADII,questDockBorderRadius,bottomBorderRadius,withSpring,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED,QUEST_DOCK_COLLAPSED_HEIGHT,questDockWrapperSpecs,QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED]=this.__closure;return{borderTopLeftRadius:hasInsetHeaderTile&&activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_CONTENT_BORDER_RADII:questDockBorderRadius,borderTopRightRadius:hasInsetHeaderTile&&activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_CONTENT_BORDER_RADII:questDockBorderRadius,borderBottomLeftRadius:hasInsetHeaderTile&&activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_CONTENT_BORDER_RADII:bottomBorderRadius.get(),borderBottomRightRadius:hasInsetHeaderTile&&activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_CONTENT_BORDER_RADII:bottomBorderRadius.get(),opacity:withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?0:1,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED),height:activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?hasInsetHeaderTile?QUEST_DOCK_COLLAPSED_HEIGHT:questDockWrapperSpecs.get().height:questDockWrapperSpecs.get().height,width:activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED&&hasInsetHeaderTile?questDockWrapperSpecs.get().width-QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED*2:questDockWrapperSpecs.get().width,transform:[{translateX:hasInsetHeaderTile?withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED:0,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED):0},{translateY:hasInsetHeaderTile?withSpring(activeQuestDockMode.get()===QUEST_DOCK_MODE_EXPANDED?QUEST_DOCK_UNENROLLED_HEADER_INSET_EXPANDED:0,QUEST_DOCK_MODE_CHANGE_PHYSICS_CLAMPED):0}],borderBottomWidth:bottomBorderRadius.get()>0?1:0};})" };
createStyles = createStyles_mod;
let closure_43 = createStyles.createStyles(() => ({ wrapperAnimated: { position: "absolute", bottom: 0, padding: 0, width: "100%" } }));
let obj6 = { overshootClamping: true, damping: 54 };
const merged4 = Object.assign(springPresets.SUBTLE_SPRING);
const constants = { PENDING: "pending", SUCCEEDED: "succeeded", FAILED: "failed" };
let closure_46 = { code: "(function QuestDockTsx10(){let[withSpring,isRendered,ENTRANCE_ANIMATION_SPING_CONFIG,componentHeight]=this.__closure;return{opacity:withSpring(isRendered?1:0,ENTRANCE_ANIMATION_SPING_CONFIG,'animate-always'),transform:[{translateY:withSpring(isRendered?0:componentHeight,ENTRANCE_ANIMATION_SPING_CONFIG)}]};})" };
const memoResult = react.memo(function QuestDockWithVisibilityContext() {
  let isMobileQuestDockVisibleToUser;
  let mobileQuestDock;
  let tmp14;
  let obj = mobileQuestDock(isMobileQuestDockVisibleToUser[53]);
  mobileQuestDock = obj.useMobileQuestDock();
  let obj2 = mobileQuestDock(isMobileQuestDockVisibleToUser[53]);
  const isMobileQuestDockRenderedBase = obj2.useIsMobileQuestDockRenderedBase(mobileQuestDock);
  let obj3 = mobileQuestDock(isMobileQuestDockVisibleToUser[53]);
  isMobileQuestDockVisibleToUser = obj3.useIsMobileQuestDockVisibleToUser(mobileQuestDock, isMobileQuestDockRenderedBase);
  const items = [isMobileQuestDockRenderedBase, isMobileQuestDockVisibleToUser];
  const memo = react.useMemo(() => ({ isRendered: isMobileQuestDockRenderedBase, isVisibleToUser: isMobileQuestDockVisibleToUser }), items);
  const tmp7 = isMobileQuestDockRenderedBase(isMobileQuestDockVisibleToUser[69]);
  const tmp7Result = tmp7(mobileQuestDock(isMobileQuestDockVisibleToUser[41]).AdPlacement.MOBILE_HOME_DOCK_AREA);
  const tmp9 = isMobileQuestDockRenderedBase(isMobileQuestDockVisibleToUser[70])();
  const items1 = [mobileQuestDock];
  const tmp10 = !tmp9;
  const obj4 = mobileQuestDock(isMobileQuestDockVisibleToUser[53]);
  const isMobileQuestDockVisibleToUser1 = obj4.useIsMobileQuestDockVisibleToUser(mobileQuestDock, tmp10);
  const memo1 = react.useMemo(() => {
    const type = mobileQuestDock.type;
    if (AdCreativeType.AdCreativeType.BOUNTY === type) {
      const obj2 = { bounty: mobileQuestDock.bounty };
      return closure_24(QuestDockBountyContent, obj2);
    } else if (AdCreativeType.AdCreativeType.PLAYABLE === type) {
      const obj3 = { playable: mobileQuestDock.playable };
      return closure_24(QuestDockPlayableContent, obj3);
    } else if (AdCreativeType.AdCreativeType.QUEST === type) {
      const obj = { quest: mobileQuestDock.quest };
      return closure_24(QuestDockQuestContent, obj);
    } else if (AdCreativeType.AdCreativeType.NO_FILL === type) {
      return null;
    }
  }, items1);
  if (mobileQuestDock.type === mobileQuestDock(isMobileQuestDockVisibleToUser[45]).AdCreativeType.NO_FILL) {
    let tmp16 = null;
    if (null != tmp7Result) {
      tmp16 = null;
      if (!tmp9) {
        const obj5 = { noFillDecision: tmp7Result, visible: isMobileQuestDockVisibleToUser1 };
        tmp16 = closure_24(tmp6(tmp[71]), obj5, tmp7Result.decisionId);
      }
    }
    tmp14 = tmp16;
  } else {
    obj6 = { value: memo, children: memo1 };
    tmp14 = closure_24(tmp6(tmp[20]).Provider, obj6);
  }
  return tmp14;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDock.tsx");

export default memoResult;
export { QuestDockQuestContent };
