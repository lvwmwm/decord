// Module ID: 20550
// Function ID: 20551
// Name: VoicePanelPIP
// Dependencies: [19, 17, 5249, 5579, 8179, 12113, 12111, 20398, 5582, 5580, 21, 5398, 12112, 12123, 12121, 20461, 1662, 20397, 12117, 5936, 5951, 1189, 7189, 1715, 20469, 5710, 504, 5320, 10106, 10163, 9111, 1114, 20551, 6876, 20555, 20556, 5431, 2]
// Exports: usePIPTileHandoff

// Module 20550 (VoicePanelPIP)
import intl2 from "intl" /* 1114 */;
import native from "native" /* 5431 */;
import FramesConstants from "FramesConstants" /* 5580 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5582 */;
import FramesActionCreatorsDefault from "FramesActionCreators" /* 10106 */;
import EmbeddedActivitiesActionCreatorsAll from "EmbeddedActivitiesActionCreators" /* 10163 */;
import VoicePanelControlsConstants from "VoicePanelControlsConstants" /* 12111 */;
import VoicePanelStateContextDefault from "VoicePanelStateContext" /* 12112 */;
import VoicePanelPIPHandoff from "VoicePanelPIPHandoff" /* 12121 */;
import VoicePanelPIPStateContext from "VoicePanelPIPStateContext" /* 12123 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5249 */;
import FramesStore from "FramesStore" /* 5579 */;
import VoicePanelStore from "VoicePanelStore" /* 8179 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12113 */;
import VoicePanelPIPConstants from "VoicePanelPIPConstants" /* 20398 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let GestureDetector, GestureDetector2, GestureDetector3, HIDDEN, IN_APP, PANEL, View, View2, View3, View4, View5, View6, View7, _Math2, _Math3, activateResult, allTouches, animatedReaction, animatedStyle, animatedStyle1, animatedStyle2, animatedStyle3, animatedStyle4, c14, callback, callback1, callback2, callback21, channelId, closure_1, closure_10, closure_11, closure_13, closure_14, closure_15, closure_2, closure_3, closure_4, closure_5, closure_6, closure_7, closure_8, closure_9, containerHeight, context, context1, controlsSpecs2, currentEmbeddedActivity, flag, flag2, flag3, flag4, found, height2, items10, items11, items12, items15, items16, items17, items18, items19, items20, items21, items22, items23, items25, items26, items27, items28, items29, items30, items31, items32, items33, items34, items35, items36, items37, items38, items39, items40, items41, layoutEffect, mainTileAccessibilityProps, memo, memo1, memo2, memo3, memo4, mode2, obj1, obj10, obj27, obj28, obj29, obj30, obj31, obj32, obj33, obj34, obj35, obj36, obj37, obj38, obj39, obj6, obj8, obj9, onMainTileTap2, opacity2, pushToTalk, result1, result2, result3, scale2, set, setMode2, sharedValue, sharedValue1, showPushToTalk, showSecondaryPIP, size2, stateFromStores, stateFromStores1, stateFromStores2, sum, sum1, tmp106, tmp106Result, tmp107, tmp107Result, tmp107Result1, tmp107Result2, tmp107Result3, tmp109, tmp110, tmp115, tmp116, tmp119, tmp25, tmp5Result, tmp5Result1, tmp5Result10, tmp5Result11, tmp5Result2, tmp5Result3, tmp5Result4, tmp5Result5, tmp5Result6, tmp5Result7, tmp5Result8, tmp5Result9, tmp6, tmp73, tmp7Result, tmp8, tmp95, tmp96, useAnimatedReaction, useAnimatedStyle, useAnimatedStyle2, useAnimatedStyle3, useAnimatedStyle4, useCallback, useCallback2, value1, width2;

let SECONDARY_PIP_TOP_MARGIN;
let c10;
let c9;
let closure_12;
let closure_16;
let closure_17;
let map1;
let obj2;
let obj3;
let tmp10;
let tmp9;
class VoicePanelPIPTiles {
  constructor(arg0) {
    flag = global.hasTile;
    if (flag === undefined) {
      flag = true;
    }
    flag2 = global.showContent;
    if (flag2 === undefined) {
      flag2 = true;
    }
    mainTileAccessibilityProps = global.mainTileAccessibilityProps;
    closure_0 = mainTileAccessibilityProps;
    ({ controlsOverlay, showPushToTalk, mainTileRef, onMainTileTap, dragEnabled, resizeEnabled, onStreamReady } = global);
    if (showPushToTalk === undefined) {
      showPushToTalk = true;
    }
    setMode = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    ({ opacity, onGesturePressedChange } = global);
    tmp = closure_18();
    obj = closure_4;
    tmp2 = setMode;
    tmp3 = closure_3;
    context = closure_4.useContext(setMode(closure_3[12]));
    setMode = context.setMode;
    tmp5 = closure_0;
    ({ controlsSpecs, isDockEnabled } = context);
    obj2 = closure_0(closure_3[13]);
    size = obj2.usePIPState();
    pipHandoff = closure_4.useContext(setMode(closure_3[12])).pipHandoff;
    obj3 = closure_0(closure_3[13]);
    mode = obj3.usePIPState().mode;
    obj4 = closure_0(closure_3[14]);
    pIPCardsSettled = obj4.usePIPCardsSettled(pipHandoff);
    obj5 = closure_0(closure_3[14]);
    tmp8 = null != mode;
    tmp9 = VoicePanelPIPModes;
    tmp10 = mode !== VoicePanelPIPModes.IN_APP;
    pIPPanelLayoutCommitted = obj5.usePIPPanelLayoutCommitted(pipHandoff);
    if (!tmp10) {
      tmp10 = pIPCardsSettled;
    }
    tmp11 = tmp8 || !pIPPanelLayoutCommitted;
    tmp12 = tmp11;
    if (tmp12) {
      tmp13 = !tmp8;
      if (tmp8) {
        tmp13 = tmp10;
      }
      tmp12 = tmp13;
    }
    mode2 = size.mode;
    obj1 = { onMainTileTap, dragEnabled, resizeEnabled, opacity };
    onMainTileTap = undefined;
    c2 = undefined;
    c3 = undefined;
    mode = mode2;
    onMainTileTap2 = obj1.onMainTileTap;
    onMainTileTap = onMainTileTap2;
    flag3 = obj1.dragEnabled;
    if (flag3 === undefined) {
      flag3 = true;
    }
    c2 = flag3;
    flag4 = obj1.resizeEnabled;
    if (flag4 === undefined) {
      flag4 = true;
    }
    c3 = flag4;
    controlsSpecs = undefined;
    hideControls = undefined;
    pipAvoidanceSpecs = undefined;
    safeArea = undefined;
    setFocused = undefined;
    setMode = undefined;
    showControls = undefined;
    windowDimensions = undefined;
    wrapperDimensions = undefined;
    wrapperOffset = undefined;
    channelId = undefined;
    isDockEnabled = undefined;
    closure_16 = undefined;
    closure_17 = undefined;
    closure_18 = undefined;
    containerHeight = undefined;
    height = undefined;
    scale = undefined;
    showSecondaryPIP = undefined;
    width = undefined;
    closure_24 = undefined;
    IN_APP = undefined;
    PANEL = undefined;
    HIDDEN = undefined;
    closure_28 = undefined;
    closure_29 = undefined;
    closure_30 = undefined;
    opacity2 = obj1.opacity;
    context1 = obj.useContext(tmp2(tmp3[12]));
    controlsSpecs2 = context1.controlsSpecs;
    controlsSpecs = controlsSpecs2;
    hideControls = context1.hideControls;
    pipAvoidanceSpecs = context1.pipAvoidanceSpecs;
    safeArea = context1.safeArea;
    setFocused = context1.setFocused;
    setMode2 = context1.setMode;
    setMode = setMode2;
    showControls = context1.showControls;
    windowDimensions = context1.windowDimensions;
    wrapperDimensions = context1.wrapperDimensions;
    wrapperOffset = context1.wrapperOffset;
    ({ channelId, isDockEnabled: isDockEnabled2 } = context1);
    isDockEnabled = isDockEnabled2;
    tmp5Result = tmp5(tmp3[13]);
    size2 = tmp5Result.usePIPState();
    closure_16 = size2;
    items = [, ];
    items[0] = flag4;
    items[1] = size2.scale;
    layoutEffect = obj.useLayoutEffect(() => {
      const tmp = flag4;
      if (!tmp) {
        scale = size2.scale;
        const result = scale.set(1);
        return () => {
          scale = scale.scale;
          set = scale.set;
          const obj = mode2(flag4[15]);
          return set(obj.getVoicePanelPIPScaleCached());
        };
      }
    }, items);
    tmp5Result1 = tmp5(tmp3[16]);
    sharedValue = tmp5Result1.useSharedValue(closure_22);
    closure_17 = sharedValue;
    tmp5Result2 = tmp5(tmp3[16]);
    sharedValue1 = tmp5Result2.useSharedValue(0);
    closure_18 = sharedValue1;
    items1 = [];
    items1[0] = sharedValue1;
    effect = obj.useEffect(() => {
      let closure_0;
      const timeout = setTimeout(() => {
        const result = height.set(1);
      }, wrapperDimensions);
      return () => {
        clearTimeout(closure_0);
      };
    }, items1);
    containerHeight = size2.containerHeight;
    height = size2.height;
    scale = size2.scale;
    showSecondaryPIP = size2.showSecondaryPIP;
    width = size2.width;
    items2 = [, , , , , , , , , , , ];
    items2[0] = closure_23;
    items2[1] = scale;
    items2[2] = width;
    useCallback = obj.useCallback;
    items2[3] = tmp5(tmp3[17]).getScaledPIPContainerHeight;
    items2[4] = height;
    items2[5] = containerHeight;
    items2[6] = showSecondaryPIP;
    items2[7] = tmp5(tmp3[17]).calculatePIPPositionFromVelocity;
    items2[8] = windowDimensions;
    items2[9] = safeArea;
    items2[10] = tmp2(tmp3[18]);
    items2[11] = wrapperDimensions;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30] = items2;
    class VoicePanelPIPTsx3 {
      constructor(baseX, velocityX, velocityY) {
        const value = _undefined.get();
        const obj = { height, containerHeight, showSecondaryPIP, scale: value };
        const obj2 = { velocityX, velocityY, absoluteX: baseX.baseX + baseX.offsetX + c1 * value / 2, absoluteY: baseX.baseY + baseX.offsetY + _undefined2(obj) / 2, windowDimensions: _undefined4.get(), safeArea: _undefined5.get() };
        const tmp2 = _undefined3(obj2);
        const obj3 = { pipX: tmp2.pipX, pipY: tmp2.pipY };
        _undefined6(c10, obj3);
      }
    }
    items3 = [, , , , , , , , , , ];
    items3[0] = tmp20;
    items3[1] = tmp21;
    items3[2] = tmp22;
    items3[3] = tmp23;
    items3[4] = tmp24;
    items3[5] = tmp25;
    items3[6] = tmp26;
    items3[7] = tmp27;
    items3[8] = tmp28;
    items3[9] = tmp29;
    items3[10] = tmp30;
    VoicePanelPIPTsx3.__closure = items3;
    VoicePanelPIPTsx3.__workletHash = 1734483935534;
    VoicePanelPIPTsx3.__initData = tmp19;
    items4 = [, , , , , , , ];
    items4[0] = containerHeight;
    items4[1] = height;
    items4[2] = scale;
    items4[3] = showSecondaryPIP;
    items4[4] = width;
    items4[5] = safeArea;
    items4[6] = windowDimensions;
    items4[7] = wrapperDimensions;
    callback = useCallback(VoicePanelPIPTsx3, items4);
    closure_24 = callback;
    tmp5Result3 = tmp5(tmp3[16]);
    items5 = [, , , , , , , , , , , , , , , , , , , , ];
    items5[0] = closure_24;
    items5[1] = width;
    items5[2] = scale;
    useAnimatedStyle = tmp5Result3.useAnimatedStyle;
    items5[3] = tmp5(tmp3[17]).getScaledPIPContainerHeight;
    items5[4] = height;
    items5[5] = containerHeight;
    items5[6] = showSecondaryPIP;
    items5[7] = tmp11;
    items5[8] = sharedValue;
    items5[9] = tmp5(tmp3[17]).getClampedPIPPosition;
    items5[10] = wrapperDimensions;
    items5[11] = windowDimensions;
    items5[12] = safeArea;
    items5[13] = pipAvoidanceSpecs;
    items5[14] = DRAWER_SPRING_PHYSICS;
    items5[15] = tmp5(tmp3[17]).PIP_LAYOUT_PHYSICS;
    items5[16] = sharedValue1;
    items5[17] = opacity2;
    items5[18] = tmp5(tmp3[19]).withSpring;
    items5[19] = tmp5(tmp3[17]).getVoicePanelPIPBorderRadius;
    items5[20] = isDockEnabled2;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    closure_5 = undefined;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    closure_10 = undefined;
    closure_11 = undefined;
    closure_12 = undefined;
    closure_13 = undefined;
    closure_14 = undefined;
    closure_15 = undefined;
    closure_16 = undefined;
    closure_17 = undefined;
    closure_18 = undefined;
    closure_19 = undefined;
    [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52, tmp53] = items5;
    class VoicePanelPIPTsx4 {
      constructor() {
        let items;
        let num;
        let obj;
        let tmp3;
        let value2;
        let x;
        let y;
        const result = c0 * _undefined.get();
        const obj2 = { height, containerHeight, showSecondaryPIP: tmp3, scale: obj.get() };
        tmp3 = c5;
        obj = _undefined;
        const tmp2 = c2;
        if (c5) {
          tmp3 = c6;
        }
        const tmp2Result = tmp2(obj2);
        const value = _undefined2.get();
        if (value.active) {
          x = value.baseX + value.offsetX;
          y = value.baseY + value.offsetY;
        } else {
          size = { pipX: _undefined4.get().pipX, pipY: _undefined4.get().pipY, width: result, height: tmp2Result, windowDimensions: _undefined5.get(), safeArea: _undefined6.get(), bottomAvoidanceRegion: _undefined7.get().bottom, topAvoidanceRegion: _undefined7.get().top };
          ({ x, y } = _undefined3(size));
          _undefined3(size);
        }
        const tmp12 = value.active ? c13 : c14;
        const size1 = { width: result, height: tmp2Result, opacity: value2 * num, transform: items, borderRadius: _undefined10(result, tmp2Result, c19) };
        num = undefined;
        value2 = _undefined8.get();
        const obj5 = c16;
        if (c16 != null) {
          num = obj5.get();
        }
        if (num == null) {
          num = 1;
        }
        items = [{ translateX: _undefined9(x, tmp12) }, ];
        ({ translateX: _undefined9(x, tmp12) });
        items[1] = { translateY: _undefined9(y, tmp12) };
        ({ translateY: _undefined9(y, tmp12) });
        return size1;
      }
    }
    items6 = [, , , , , , , , , , , , , , , , , , , ];
    items6[0] = tmp34;
    items6[1] = tmp35;
    items6[2] = tmp36;
    items6[3] = tmp37;
    items6[4] = tmp38;
    items6[5] = tmp39;
    items6[6] = tmp40;
    items6[7] = tmp41;
    items6[8] = tmp42;
    items6[9] = tmp43;
    items6[10] = tmp44;
    items6[11] = tmp45;
    items6[12] = tmp46;
    items6[13] = tmp47;
    items6[14] = tmp48;
    items6[15] = tmp49;
    items6[16] = tmp50;
    items6[17] = tmp51;
    items6[18] = tmp52;
    items6[19] = tmp53;
    VoicePanelPIPTsx4.__closure = items6;
    VoicePanelPIPTsx4.__workletHash = 15287345472692;
    VoicePanelPIPTsx4.__initData = tmp33;
    animatedStyle = useAnimatedStyle(VoicePanelPIPTsx4);
    tmp5Result4 = tmp5(tmp3[16]);
    items7 = [, , , , , ];
    items7[0] = closure_25;
    items7[1] = width;
    items7[2] = scale;
    items7[3] = height;
    useAnimatedStyle2 = tmp5Result4.useAnimatedStyle;
    items7[4] = tmp5(tmp3[17]).getVoicePanelPIPBorderRadius;
    items7[5] = isDockEnabled2;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    closure_4 = undefined;
    [tmp56, tmp57, tmp58, tmp59, tmp60, tmp61] = items7;
    class VoicePanelPIPTsx5 {
      constructor() {
        size = { width: c0 * _undefined.get(), height: c2 * _undefined.get(), borderRadius: _undefined2(c0, c2, c4) };
        return size;
      }
    }
    items8 = [, , , , ];
    items8[0] = tmp57;
    items8[1] = tmp58;
    items8[2] = tmp59;
    items8[3] = tmp60;
    items8[4] = tmp61;
    VoicePanelPIPTsx5.__closure = items8;
    VoicePanelPIPTsx5.__workletHash = 717679524166;
    VoicePanelPIPTsx5.__initData = tmp56;
    animatedStyle2 = useAnimatedStyle2(VoicePanelPIPTsx5);
    tmp5Result5 = tmp5(tmp3[16]);
    items9 = [, , , , ];
    items9[0] = closure_26;
    items9[1] = tmp12;
    useAnimatedStyle3 = tmp5Result5.useAnimatedStyle;
    items9[2] = tmp5(tmp3[20]).withTiming;
    items9[3] = tmp5(tmp3[21]).EXPERIMENTAL_HIGH_ELEVATION_SHADOW_PARAMS;
    items9[4] = closure_19;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    [tmp64, tmp65, tmp66, tmp67, tmp68] = items9;
    class VoicePanelPIPTsx6 {
      constructor() {
        let num2;
        let num = 0;
        if (c0) {
          num = 1;
        }
        const obj = { opacity: num, shadowOpacity: num2 };
        num2 = 0;
        if (c0) {
          num2 = _undefined(_undefined2.shadowOpacity, c3);
        }
        return obj;
      }
    }
    items10 = [, , , ];
    items10[0] = tmp65;
    items10[1] = tmp66;
    items10[2] = tmp67;
    items10[3] = tmp68;
    VoicePanelPIPTsx6.__closure = items10;
    VoicePanelPIPTsx6.__workletHash = 4733853284458;
    VoicePanelPIPTsx6.__initData = tmp64;
    items11 = [, , , , , , , , , , , , , , ];
    items11[0] = flag3;
    items11[1] = flag4;
    items11[2] = isDockEnabled2;
    items11[3] = sharedValue;
    items11[4] = pipAvoidanceSpecs;
    items11[5] = containerHeight;
    items11[6] = height;
    items11[7] = scale;
    items11[8] = showSecondaryPIP;
    items11[9] = width;
    items11[10] = safeArea;
    items11[11] = callback;
    items11[12] = windowDimensions;
    items11[13] = wrapperDimensions;
    items11[14] = wrapperOffset;
    animatedStyle3 = useAnimatedStyle3(VoicePanelPIPTsx6);
    IN_APP = tmp9.IN_APP;
    PANEL = VoicePanelModes.PANEL;
    HIDDEN = VoicePanelControlsModes.HIDDEN;
    items12 = [, , , , , , , , , ];
    items12[0] = controlsSpecs2;
    items12[1] = hideControls;
    items12[2] = setFocused;
    items12[3] = showControls;
    items12[4] = mode2;
    items12[5] = setMode2;
    items12[6] = onMainTileTap2;
    items12[7] = IN_APP;
    items12[8] = PANEL;
    items12[9] = HIDDEN;
    memo = obj.useMemo(() => {
      let tmp10;
      let tmp11;
      let tmp12;
      let tmp13;
      let tmp14;
      let tmp16;
      let tmp17;
      let tmp18;
      let tmp19;
      let tmp20;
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
      let tmp36;
      let tmp37;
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
      let tmp62;
      let tmp63;
      let tmp65;
      let tmp66;
      let tmp67;
      let tmp68;
      let tmp69;
      let tmp70;
      let tmp9;
      let tmp = mainTileAccessibilityProps;
      let tmp2 = callback2;
      const BEGAN = mainTileAccessibilityProps(callback2[22]).State.BEGAN;
      const Gesture = mainTileAccessibilityProps(callback2[22]).Gesture;
      const PanResult = Gesture.Pan();
      const enabledResult = PanResult.enabled(flag3);
      const manualActivationResult = enabledResult.manualActivation(true);
      let result = manualActivationResult.shouldCancelWhenOutside(false);
      const items = [closure_2_27, , , , , ];
      items[1] = getTouchesCentroid;
      let tmp5 = getTouchesSpread;
      items[2] = getTouchesSpread;
      items[3] = sharedValue;
      let tmp7 = closure_2_22;
      items[4] = closure_2_22;
      const onTouchesDown = result.onTouchesDown;
      items[5] = setMode(callback2[18]);
      let c0;
      let c1;
      let c2;
      let c3;
      let c4;
      [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items;
      class VoicePanelPIPTsx7 {
        constructor(arg0) {
          tmp = closure_0(arg0.allTouches);
          tmp2 = closure_1(arg0.allTouches, tmp);
          tmp3 = closure_2;
          if (closure_2.get().pressed) {
            tmp8 = closure_4;
            obj1 = { originX: null, originY: null, spread: null };
            ({ x: obj2.originX, y: obj2.originY } = tmp);
            obj1.spread = tmp2;
            tmp9 = closure_4(tmp3, obj1);
          } else {
            obj = {};
            tmp4 = closure_3;
            tmp5 = obj;
            set = tmp3.set;
            merged = Object.assign(closure_3);
            flag = true;
            obj.pressed = true;
            ({ x: obj.originX, y: obj.originY } = tmp);
            obj.spread = tmp2;
            result = set(obj);
          }
          return;
        }
      }
      const items1 = [tmp10, tmp11, tmp12, tmp13, tmp14];
      VoicePanelPIPTsx7.__closure = items1;
      VoicePanelPIPTsx7.__workletHash = 15159195562233;
      VoicePanelPIPTsx7.__initData = tmp9;
      const items2 = [closure_2_28, , , , ];
      const onTouchesUp = onTouchesDown(VoicePanelPIPTsx7).onTouchesUp;
      onTouchesDown(VoicePanelPIPTsx7);
      items2[1] = setMode(tmp2[18]);
      items2[2] = sharedValue;
      items2[3] = getTouchesCentroid;
      items2[4] = tmp5;
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      [tmp16, tmp17, tmp18, tmp19, tmp20] = items2;
      class VoicePanelPIPTsx8 {
        constructor(arg0) {
          closure_0 = arg0;
          allTouches = arg0.allTouches;
          found = allTouches.filter(function() { /* body not rendered: F149515 */ });
          if (0 !== found.length) {
            tmp4 = closure_2;
            tmp5 = closure_2(found);
            tmp6 = closure_0;
            tmp7 = closure_1;
            obj = { originX: null, originY: null, spread: null };
            ({ x: obj.originX, y: obj.originY } = tmp5);
            tmp8 = closure_3;
            obj.spread = closure_3(found, tmp5);
            tmp9 = closure_0(closure_1, obj);
          } else {
            tmp = closure_0;
            tmp2 = closure_1;
            tmp3 = closure_0(closure_1, { pressed: false });
          }
          return;
        }
      }
      const items3 = [tmp17, tmp18, tmp19, tmp20];
      VoicePanelPIPTsx8.__closure = items3;
      VoicePanelPIPTsx8.__workletHash = 6786919878348;
      VoicePanelPIPTsx8.__initData = tmp16;
      const items4 = [closure_2_29, tmp4, tmp5, tmp6, flag4, 8, scale, , , , , , , , , , , , , , , , , , ];
      const onTouchesMove = onTouchesUp(VoicePanelPIPTsx8).onTouchesMove;
      onTouchesUp(VoicePanelPIPTsx8);
      items4[7] = tmp(tmp2[17]).clampPIPScale;
      items4[8] = width;
      items4[9] = containerHeight;
      items4[10] = showSecondaryPIP;
      items4[11] = windowDimensions;
      items4[12] = safeArea;
      items4[13] = pipAvoidanceSpecs;
      items4[14] = BEGAN;
      items4[15] = 10;
      items4[16] = tmp(tmp2[17]).getClampedPIPPosition;
      items4[17] = wrapperDimensions;
      items4[18] = tmp(tmp2[17]).getScaledPIPContainerHeight;
      items4[19] = height;
      items4[20] = isDockEnabled2;
      items4[21] = setMode(tmp2[18]);
      items4[22] = wrapperOffset;
      items4[23] = tmp(tmp2[23]).scheduleOnRN;
      items4[24] = setMode(tmp2[24]);
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      c4 = undefined;
      let c5;
      let c6;
      let c7;
      let c8;
      let c9;
      let c10;
      let c11;
      let c12;
      let c13;
      c14 = undefined;
      let c15;
      let c16;
      let c17;
      let c18;
      let c19;
      let c20;
      let c21;
      let c22;
      let c23;
      [tmp26, tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50] = items4;
      const tmp22 = flag4;
      const tmp23 = scale;
      class VoicePanelPIPTsx9 {
        constructor(arg0, arg1) {
          point = closure_0(arg0.allTouches);
          tmp = closure_1(arg0.allTouches, point);
          obj = closure_2;
          value = closure_2.get();
          if (value.active) {
            diff = value.offsetX + point.x - value.originX;
            diff1 = value.offsetY + point.y - value.originY;
            tmp29 = closure_3;
            sum1 = diff1;
            sum = diff;
            if (closure_3) {
              sum1 = diff1;
              sum = diff;
              if (value.spread > closure_4) {
                sum1 = diff1;
                sum = diff;
                if (tmp > tmp32) {
                  obj6 = closure_5;
                  value1 = closure_5.get();
                  tmp39 = closure_6;
                  obj1 = { scale: null, width: null, containerHeight: null, showSecondaryPIP: null, windowDimensions: null, safeArea: null, pipAvoidanceSpecs: null };
                  obj1.scale = value1 * (tmp / value.spread);
                  tmp40 = closure_7;
                  obj1.width = closure_7;
                  tmp41 = closure_8;
                  obj1.containerHeight = closure_8;
                  tmp42 = closure_9;
                  obj1.showSecondaryPIP = closure_9;
                  tmp43 = closure_10;
                  obj1.windowDimensions = closure_10.get();
                  tmp44 = closure_11;
                  obj1.safeArea = closure_11.get();
                  tmp45 = closure_12;
                  obj1.pipAvoidanceSpecs = closure_12.get();
                  tmp46 = closure_6(obj1);
                  sum1 = diff1;
                  sum = diff;
                  if (tmp46 !== value1) {
                    result = obj6.set(tmp46);
                    result1 = tmp46 / value1;
                    num = 1;
                    sum = diff + (point.x - (value.baseX + diff)) * (1 - result1);
                    sum1 = diff1 + (point.y - (value.baseY + diff1)) * (1 - result1);
                  }
                }
              }
            }
            obj8 = { pressed: null, active: true, baseX: null, baseY: null, offsetX: null, offsetY: null, originX: null, originY: null, spread: null };
            ({ pressed: obj5.pressed, baseX: obj5.baseX, baseY: obj5.baseY } = value);
            obj8.offsetX = sum;
            obj8.offsetY = sum1;
            ({ x: obj5.originX, y: obj5.originY } = point);
            obj8.spread = tmp;
            result2 = obj.set(obj8);
          } else {
            tmp3 = closure_13;
            if (arg0.state === closure_13) {
              tmp36 = globalThis;
              _Math3 = Math;
              tmp37 = closure_14;
              if (Math.abs(value.originX - point.x) <= closure_14) {
                _Math = Math;
                if (Math.abs(value.originY - point.y) <= tmp37) {
                  _Math2 = Math;
                }
              }
              tmp4 = closure_5;
              value2 = closure_5.get();
              tmp6 = closure_15;
              size = { pipX: null, pipY: null, width: null, height: null, windowDimensions: null, safeArea: null, bottomAvoidanceRegion: null, topAvoidanceRegion: null };
              tmp7 = closure_16;
              size.pipX = closure_16.get().pipX;
              size.pipY = closure_16.get().pipY;
              tmp8 = closure_7;
              size.width = closure_7 * value2;
              tmp9 = closure_17;
              obj9 = { height: null, containerHeight: null, showSecondaryPIP: null, scale: null };
              tmp10 = closure_18;
              obj9.height = closure_18;
              tmp11 = closure_8;
              obj9.containerHeight = closure_8;
              tmp12 = closure_9;
              obj9.showSecondaryPIP = closure_9;
              obj9.scale = value2;
              size.height = closure_17(obj9);
              tmp13 = closure_10;
              size.windowDimensions = closure_10.get();
              tmp14 = closure_11;
              size.safeArea = closure_11.get();
              tmp15 = closure_12;
              size.bottomAvoidanceRegion = closure_12.get().bottom;
              size.topAvoidanceRegion = closure_12.get().top;
              tmp16 = closure_15(size);
              obj10 = { pressed: true, active: true, baseX: null, baseY: null, offsetX: 0, offsetY: 0, originX: null, originY: null, spread: null };
              ({ x: obj4.baseX, y: obj4.baseY } = tmp16);
              ({ x: obj4.originX, y: obj4.originY } = point);
              obj10.spread = tmp;
              result3 = obj.set(obj10);
              tmp18 = closure_19;
              if (!tmp18) {
                tmp19 = closure_20;
                tmp20 = closure_21;
                tmp21 = closure_20(closure_21, { gestureActive: true, x: 0, y: 0 });
              }
              tmp22 = arg1;
              activateResult = arg1.activate();
              tmp24 = closure_22;
              tmp25 = closure_23;
              tmp26 = closure_22(closure_23);
            }
          }
          return;
        }
      }
      const items5 = [tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38, tmp39, tmp40, tmp41, tmp42, tmp43, tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50];
      VoicePanelPIPTsx9.__closure = items5;
      VoicePanelPIPTsx9.__workletHash = 8630118255631;
      VoicePanelPIPTsx9.__initData = tmp26;
      const items6 = [closure_2_30, tmp6, callback, tmp24, , , , , , , , ];
      const onEnd = onTouchesMove(VoicePanelPIPTsx9).onEnd;
      onTouchesMove(VoicePanelPIPTsx9);
      items6[4] = setMode(tmp2[18]);
      items6[5] = wrapperOffset;
      items6[6] = tmp7;
      items6[7] = tmp(tmp2[23]).scheduleOnRN;
      items6[8] = setMode(tmp2[25]).updateSourceTrackingView;
      items6[9] = tmp22;
      items6[10] = tmp(tmp2[15]).setVoicePanelPIPScaleCached;
      items6[11] = tmp23;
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
      [tmp52, tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63] = items6;
      class VoicePanelPIPTsx10 {
        constructor(arg0) {
          obj = closure_0;
          ({ velocityX, velocityY } = arg0);
          tmp = closure_1(closure_0.get(), velocityX, velocityY);
          tmp2 = closure_2;
          if (!tmp2) {
            tmp3 = closure_3;
            tmp4 = closure_4;
            tmp5 = closure_3(closure_4, { gestureActive: false });
          }
          result = obj.set(closure_5);
          tmp7 = closure_6;
          tmp8 = closure_6(closure_7);
          tmp9 = closure_8;
          if (tmp9) {
            tmp10 = closure_9;
            tmp11 = closure_10;
            tmp7Result = tmp7(closure_9, closure_10.get());
          }
          return;
        }
      }
      const items7 = [tmp53, tmp54, tmp55, tmp56, tmp57, tmp58, tmp59, tmp60, tmp61, tmp62, tmp63];
      VoicePanelPIPTsx10.__closure = items7;
      VoicePanelPIPTsx10.__workletHash = 6337567320173;
      VoicePanelPIPTsx10.__initData = tmp52;
      const items8 = [closure_2_31, tmp24, , , , ];
      const onFinalize = onEnd(VoicePanelPIPTsx10).onFinalize;
      onEnd(VoicePanelPIPTsx10);
      items8[2] = setMode(tmp2[18]);
      items8[3] = wrapperOffset;
      items8[4] = sharedValue;
      items8[5] = tmp7;
      c0 = undefined;
      c1 = undefined;
      c2 = undefined;
      c3 = undefined;
      c4 = undefined;
      [tmp65, tmp66, tmp67, tmp68, tmp69, tmp70] = items8;
      class VoicePanelPIPTsx11 {
        constructor() {
          tmp = closure_0;
          if (!tmp) {
            tmp2 = closure_1;
            tmp3 = closure_2;
            tmp4 = closure_1(closure_2, { gestureActive: false });
          }
          result = closure_3.set(closure_4);
          return;
        }
      }
      const items9 = [tmp66, tmp67, tmp68, tmp69, tmp70];
      VoicePanelPIPTsx11.__closure = items9;
      VoicePanelPIPTsx11.__workletHash = 9688406235986;
      VoicePanelPIPTsx11.__initData = tmp65;
      return onFinalize(VoicePanelPIPTsx11);
    }, items11);
    memo1 = obj.useMemo(() => {
      let tmp10;
      let tmp11;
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
      let tmp9;
      const tmp = mainTileAccessibilityProps;
      const Gesture = mainTileAccessibilityProps(callback2[22]).Gesture;
      const Exclusive = Gesture.Exclusive;
      const Gesture2 = mainTileAccessibilityProps(callback2[22]).Gesture;
      let tmp5 = null == onMainTileTap2;
      const enabled = Gesture2.Tap().enabled;
      Gesture2.Tap();
      const tmp4 = onMainTileTap2;
      if (tmp5) {
        tmp5 = mode2 !== constants2.IN_APP;
      }
      const enabledResult = enabled(tmp5);
      const items = [closure_2_32, , ];
      const onStart = enabledResult.maxDistance(30).onStart;
      enabledResult.maxDistance(30);
      items[1] = tmp(callback2[23]).scheduleOnRN;
      items[2] = setFocused;
      let c0;
      let c1;
      [tmp9, tmp10, tmp11] = items;
      class VoicePanelPIPTsx12 {
        constructor() {
          tmp = closure_0(closure_1, null);
          return;
        }
      }
      const items1 = [tmp10, tmp11];
      VoicePanelPIPTsx12.__closure = items1;
      VoicePanelPIPTsx12.__workletHash = 292478158131;
      VoicePanelPIPTsx12.__initData = tmp9;
      const onStartResult = onStart(VoicePanelPIPTsx12);
      const numberOfTapsResult = onStartResult.numberOfTaps(2);
      const Gesture3 = tmp(tmp2[22]).Gesture;
      const TapResult1 = Gesture3.Tap();
      const enabledResult1 = TapResult1.enabled(true);
      const items2 = [closure_2_33, tmp4, , , , , , , , , ];
      const onStart2 = enabledResult1.maxDistance(30).onStart;
      enabledResult1.maxDistance(30);
      items2[2] = tmp(callback2[23]).scheduleOnRN;
      items2[3] = mode2;
      items2[4] = IN_APP;
      items2[5] = setMode2;
      items2[6] = PANEL;
      items2[7] = controlsSpecs2;
      items2[8] = HIDDEN;
      items2[9] = showControls;
      items2[10] = hideControls;
      c0 = undefined;
      c1 = undefined;
      let c2;
      let c3;
      let c4;
      let c5;
      let c6;
      let c7;
      let c8;
      let c9;
      [tmp14, tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24] = items2;
      class VoicePanelPIPTsx13 {
        constructor() {
          if (null != closure_0) {
            tmp16 = closure_1;
            tmp17 = closure_1(tmp);
          } else {
            tmp2 = closure_2;
            tmp3 = closure_3;
            if (closure_2 === closure_3) {
              tmp12 = closure_1;
              tmp13 = closure_4;
              tmp14 = closure_5;
              tmp15 = closure_1(closure_4, closure_5);
            } else {
              tmp4 = closure_6;
              tmp5 = closure_7;
              if (closure_6.get().mode === closure_7) {
                tmp9 = closure_1;
                tmp10 = closure_8;
                tmp11 = closure_1(closure_8);
              } else {
                tmp6 = closure_1;
                tmp7 = closure_9;
                tmp8 = closure_1(closure_9);
              }
            }
          }
          return;
        }
      }
      const items3 = [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24];
      VoicePanelPIPTsx13.__closure = items3;
      VoicePanelPIPTsx13.__workletHash = 9564716868276;
      VoicePanelPIPTsx13.__initData = tmp14;
      return Exclusive(numberOfTapsResult, onStart2(VoicePanelPIPTsx13));
    }, items12);
    tmp5Result6 = tmp5(tmp3[26]);
    items13 = [];
    items13[0] = closure_6;
    stateFromStores = tmp5Result6.useStateFromStores(items13, () => {
      currentEmbeddedActivity = currentEmbeddedActivity.getCurrentEmbeddedActivity();
      let _location;
      const getEmbeddedActivityLocationChannelId = mainTileAccessibilityProps(callback2[27]).getEmbeddedActivityLocationChannelId;
      mainTileAccessibilityProps(callback2[27]);
      if (currentEmbeddedActivity != null) {
        _location = currentEmbeddedActivity.location;
      }
      return getEmbeddedActivityLocationChannelId(_location) !== c14;
    });
    closure_28 = stateFromStores;
    tmp5Result7 = tmp5(tmp3[26]);
    items14 = [];
    items14[0] = closure_7;
    tmp73 = closure_7;
    stateFromStores1 = tmp5Result7.useStateFromStores(items14, () => {
      const mainFrame = FramesStore.getMainFrame();
      let id = null;
      if (isLaunched(mainFrame)) {
        id = mainFrame.id;
      }
      return id;
    });
    closure_29 = stateFromStores1;
    items15 = [, , , ];
    items15[0] = stateFromStores;
    items15[1] = stateFromStores1;
    items15[2] = setMode2;
    items15[3] = setFocused;
    callback1 = obj.useCallback(() => {
      const tmp = stateFromStores;
      if (tmp) {
        setMode2(constants.PIP);
        setFocused(null);
      }
      if (null != stateFromStores1) {
        const obj2 = setMode(callback2[28]);
        obj2.updateFramePanelMode(tmp8, constants3.PANEL);
      } else {
        const obj = stateFromStores2(callback2[29]);
        const result = obj.updateActivityPanelMode(constants3.PANEL);
      }
    }, items15);
    closure_30 = callback1;
    items16 = [];
    items16[0] = callback1;
    memo2 = obj.useMemo(() => {
      let tmp2;
      let tmp3;
      let tmp4;
      const Gesture = mainTileAccessibilityProps(callback2[22]).Gesture;
      const TapResult = Gesture.Tap();
      const items = [closure_2_34, , ];
      const onStart = TapResult.maxDistance(30).onStart;
      TapResult.maxDistance(30);
      items[1] = mainTileAccessibilityProps(callback2[23]).scheduleOnRN;
      items[2] = callback1;
      let c0;
      let c1;
      [tmp2, tmp3, tmp4] = items;
      class VoicePanelPIPTsx14 {
        constructor() {
          tmp = closure_0(closure_1);
          return;
        }
      }
      const items1 = [tmp3, tmp4];
      VoicePanelPIPTsx14.__closure = items1;
      VoicePanelPIPTsx14.__workletHash = 11426545283298;
      VoicePanelPIPTsx14.__initData = tmp2;
      return onStart(VoicePanelPIPTsx14);
    }, items16);
    tmp5Result8 = tmp5(tmp3[16]);
    items17 = [, ];
    items17[0] = closure_36;
    items17[1] = sharedValue;
    closure_0 = undefined;
    [tmp78, tmp79] = items17;
    class VoicePanelPIPTsx16 {
      constructor() {
        return _undefined.get().pressed;
      }
    }
    items18 = [];
    items18[0] = tmp79;
    VoicePanelPIPTsx16.__closure = items18;
    VoicePanelPIPTsx16.__workletHash = 17267875997910;
    VoicePanelPIPTsx16.__initData = tmp78;
    items19 = [, , ];
    items19[0] = closure_37;
    items19[1] = onGesturePressedChange;
    useAnimatedReaction = tmp5Result8.useAnimatedReaction;
    items19[2] = tmp5(tmp3[23]).scheduleOnRN;
    closure_0 = undefined;
    closure_1 = undefined;
    [tmp80, tmp81, tmp82] = items19;
    class VoicePanelPIPTsx17 {
      constructor(arg0, arg1) {
        let tmp2 = null != c0;
        const tmp = c0;
        if (tmp2) {
          tmp2 = null != arg1;
        }
        if (tmp2) {
          tmp2 = arg0 !== arg1;
        }
        if (tmp2) {
          _undefined(tmp, arg0);
        }
      }
    }
    items20 = [, ];
    items20[0] = tmp81;
    items20[1] = tmp82;
    VoicePanelPIPTsx17.__closure = items20;
    VoicePanelPIPTsx17.__workletHash = 708364383353;
    VoicePanelPIPTsx17.__initData = tmp80;
    animatedReaction = useAnimatedReaction(VoicePanelPIPTsx16, VoicePanelPIPTsx17);
    height2 = size.height;
    pushToTalk = tmp2(tmp3[30])(controlsSpecs).pushToTalk;
    width2 = size.width;
    tmp5Result9 = tmp5(tmp3[16]);
    items21 = [, , , , ];
    items21[0] = closure_38;
    useAnimatedStyle4 = tmp5Result9.useAnimatedStyle;
    items21[1] = tmp5(tmp3[17]).getVoicePanelPIPBorderRadius;
    items21[2] = width2;
    items21[3] = height2;
    items21[4] = isDockEnabled;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    closure_3 = undefined;
    [tmp85, tmp86, tmp87, tmp88, tmp89] = items21;
    class VoicePanelPIPTsx18 {
      constructor() {
        const obj = { borderRadius: _undefined(c1, c2, c3) };
        return obj;
      }
    }
    items22 = [, , , ];
    items22[0] = tmp86;
    items22[1] = tmp87;
    items22[2] = tmp88;
    items22[3] = tmp89;
    VoicePanelPIPTsx18.__closure = items22;
    VoicePanelPIPTsx18.__workletHash = 9935697832876;
    VoicePanelPIPTsx18.__initData = tmp85;
    animatedStyle4 = useAnimatedStyle4(VoicePanelPIPTsx18);
    items23 = [, ];
    items23[0] = mainTileAccessibilityProps;
    items23[1] = setMode;
    memo3 = obj.useMemo(() => {
      let intl;
      let items;
      const obj = {
        accessible: true,
        accessibilityLabel: intl.string(intl2.t.oN8bqe),
        accessibilityRole: "button",
        accessibilityActions: items,
        onAccessibilityAction() {
          setMode(constants.PANEL);
        }
      };
      intl = intl2.intl;
      items = [{ name: "activate" }];
      const merged = Object.assign(mainTileAccessibilityProps);
      return obj;
    }, items23);
    tmp5Result10 = tmp5(tmp3[26]);
    items24 = [];
    items24[0] = tmp73;
    stateFromStores2 = tmp5Result10.useStateFromStores(items24, () => {
      const mainFrame = FramesStore.getMainFrame();
      let id = null;
      if (isLaunched(mainFrame)) {
        id = mainFrame.id;
      }
      return id;
    });
    closure_2 = stateFromStores2;
    items25 = [];
    items25[0] = stateFromStores2;
    callback2 = obj.useCallback(() => {
      if (null != stateFromStores2) {
        const obj2 = FramesActionCreatorsDefault;
        obj2.updateFramePanelMode(tmp, ActivityPanelModes.PANEL);
      } else {
        const obj = EmbeddedActivitiesActionCreatorsAll;
        const result = obj.updateActivityPanelMode(ActivityPanelModes.PANEL);
      }
    }, items25);
    closure_3 = callback2;
    items26 = [];
    items26[0] = callback2;
    memo4 = obj.useMemo(() => {
      let intl;
      let items;
      const obj = { accessible: true, accessibilityLabel: intl.string(intl2.t["3ejJer"]), accessibilityActions: items, onAccessibilityAction: callback2 };
      intl = intl2.intl;
      items = [{ name: "activate" }];
      return obj;
    }, items26);
    tmp95 = closure_8((isActivityFocused) => isActivityFocused.isActivityFocused);
    if (showPushToTalk) {
      showPushToTalk = pushToTalk;
    }
    if (showPushToTalk) {
      tmp96 = size.mode !== tmp9.IN_PANEL || tmp95;
      showPushToTalk = tmp96;
    }
    scale2 = size.scale;
    tmp5Result11 = tmp5(tmp3[16]);
    items27 = [, , ];
    items27[0] = closure_39;
    items27[1] = height2;
    items27[2] = scale2;
    closure_0 = undefined;
    closure_1 = undefined;
    [tmp97, tmp98, tmp99] = items27;
    class VoicePanelPIPTsx19 {
      constructor() {
        const obj = { height: c0 * _undefined.get() };
        return obj;
      }
    }
    items28 = [, ];
    items28[0] = tmp98;
    items28[1] = tmp99;
    VoicePanelPIPTsx19.__closure = items28;
    VoicePanelPIPTsx19.__workletHash = 2285122885332;
    VoicePanelPIPTsx19.__initData = tmp97;
    items29 = [, , , ];
    items29[0] = closure_35;
    items29[1] = sharedValue;
    animatedStyle1 = tmp5Result11.useAnimatedStyle(VoicePanelPIPTsx19);
    useCallback2 = obj.useCallback;
    items29[2] = tmp5(tmp3[19]).withSpring;
    items29[3] = tmp5(tmp3[17]).PIP_LAYOUT_PHYSICS;
    closure_0 = undefined;
    closure_1 = undefined;
    closure_2 = undefined;
    [tmp101, tmp102, tmp103, tmp104] = items29;
    class VoicePanelPIPTsx15 {
      constructor(originX) {
        let targetHeight;
        let targetWidth;
        const active = _undefined.get().active;
        size = { originX: _undefined2(originX.targetOriginX, c2), originY: _undefined2(originX.targetOriginY, c2), width: active ? targetWidth : _undefined2(targetWidth, c2), height: active ? targetHeight : _undefined2(targetHeight, c2) };
        targetWidth = originX.targetWidth;
        targetHeight = originX.targetHeight;
        return { animations: size, initialValues: { originX: originX.currentOriginX, originY: originX.currentOriginY, width: originX.currentWidth, height: originX.currentHeight } };
      }
    }
    items30 = [, , ];
    items30[0] = tmp102;
    items30[1] = tmp103;
    items30[2] = tmp104;
    VoicePanelPIPTsx15.__closure = items30;
    VoicePanelPIPTsx15.__workletHash = 7799675155155;
    VoicePanelPIPTsx15.__initData = tmp101;
    items31 = [];
    items31[0] = sharedValue;
    callback21 = useCallback2(VoicePanelPIPTsx15, items31);
    tmp106 = jsxs;
    obj27 = { pointerEvents: "box-none", style: null, layout: callback21, children: null };
    items32 = [, ];
    items32[0] = tmp.container;
    items32[1] = animatedStyle;
    obj27.style = items32;
    tmp107 = jsx;
    View = tmp2(tmp3[16]).View;
    obj28 = { gesture: memo, children: null };
    GestureDetector = tmp5(tmp3[22]).GestureDetector;
    obj29 = { pointerEvents: "box-none", style: tmp.multiPipContainer, layout: callback21, children: null };
    tmp106Result = null;
    View2 = tmp2(tmp3[16]).View;
    if (tmp11) {
      tmp106Result = null;
      if (flag) {
        obj30 = { ref: null, style: null, pointerEvents: "box-none", layout: null };
        obj30.ref = mainTileRef;
        items33 = [, , , ];
        ({ pipContentWrapper: arr34[0], inAppElevationShadow: arr34[1] } = tmp);
        items33[2] = animatedStyle2;
        items33[3] = animatedStyle3;
        obj30.style = items33;
        obj30.layout = callback21;
        tmp109 = obj30;
        tmp110 = memo3;
        View3 = tmp2(tmp3[16]).View;
        merged = Object.assign(memo3);
        obj31 = { gesture: null, children: null };
        obj31.gesture = memo1;
        GestureDetector2 = tmp5(tmp3[22]).GestureDetector;
        obj32 = { style: null, layout: null, children: null };
        items34 = [, ];
        items34[0] = tmp.pipMask;
        items34[1] = animatedStyle4;
        obj32.style = items34;
        obj32.layout = callback21;
        tmp107Result = null;
        View4 = tmp2(tmp3[16]).View;
        if (flag2) {
          obj33 = { layoutTransition: null, onStreamReady: null };
          obj33.layoutTransition = callback21;
          obj33.onStreamReady = onStreamReady;
          tmp107Result = tmp107(tmp2(tmp3[32]), obj33);
        }
        obj32.children = tmp107Result;
        obj31.children = tmp107(View4, obj32);
        items35 = [, ];
        items35[0] = tmp107(GestureDetector2, obj31);
        tmp107Result1 = null;
        if (null != controlsOverlay) {
          obj34 = { style: null, pointerEvents: "box-none", layout: null, children: null };
          items36 = [, ];
          items36[0] = tmp.pipMask;
          items36[1] = animatedStyle4;
          obj34.style = items36;
          obj34.layout = callback21;
          obj34.children = controlsOverlay;
          tmp107Result1 = tmp107(tmp2(tmp3[16]).View, obj34);
        }
        items35[1] = tmp107Result1;
        obj30.children = items35;
        tmp106Result = tmp106(View3, obj30);
      }
    }
    items37 = [, ];
    items37[0] = tmp106Result;
    tmp107Result2 = null;
    if (size.showSecondaryPIP) {
      obj35 = { style: null };
      items38 = [, , ];
      ({ pipContentWrapper: arr39[0], inAppElevationShadow: arr39[1] } = tmp);
      items38[2] = animatedStyle2;
      obj35.style = items38;
      tmp115 = obj35;
      tmp116 = memo4;
      View5 = tmp2(tmp3[16]).View;
      merged1 = Object.assign(memo4);
      obj36 = { style: null, children: null };
      items39 = [, ];
      items39[0] = tmp.pipMask;
      items39[1] = animatedStyle4;
      obj36.style = items39;
      View6 = tmp2(tmp3[16]).View;
      obj37 = { gesture: null, children: null };
      obj37.gesture = memo2;
      GestureDetector3 = tmp5(tmp3[22]).GestureDetector;
      obj38 = { style: null, children: null };
      tmp119 = StyleSheet;
      obj38.style = StyleSheet.absoluteFill;
      tmp2Result = tmp2(tmp3[33]);
      obj38.children = tmp107(tmp2(tmp3[34]), {});
      obj37.children = tmp107(tmp2Result, obj38);
      obj36.children = tmp107(GestureDetector3, obj37);
      obj35.children = tmp107(View6, obj36);
      tmp107Result2 = tmp107(View5, obj35);
    }
    items37[1] = tmp107Result2;
    obj29.children = items37;
    obj28.children = tmp106(View2, obj29);
    items40 = [, ];
    items40[0] = tmp107(GestureDetector, obj28);
    tmp107Result3 = null;
    if (tmp12) {
      tmp107Result3 = null;
      if (showPushToTalk) {
        obj39 = { pointerEvents: "box-none", style: null, layout: null, children: null };
        items41 = [, ];
        items41[0] = tmp.pushToTalkContainer;
        items41[1] = animatedStyle1;
        obj39.style = items41;
        obj39.layout = callback21;
        View7 = tmp2(tmp3[16]).View;
        obj39.children = tmp107(tmp2(tmp3[35]), {});
        tmp107Result3 = tmp107(View7, obj39);
      }
    }
    items40[1] = tmp107Result3;
    obj27.children = items40;
    return tmp106(View, obj27);
  }
}
function renderPIPWrapper(arg0, arg1, transitionState, transitionCleanUp) {
  const obj = { transitionState, transitionCleanUp };
  return authStore3(closure_41, obj, arg0);
}
const StyleSheet = react_native.StyleSheet;
({ DRAWER_SPRING_PHYSICS: c9, VoicePanelModes: c10, SECONDARY_PIP_TOP_MARGIN } = VoicePanelConstants);
const VoicePanelControlsModes = VoicePanelControlsConstants.VoicePanelControlsModes;
({ PIP_FIRST_FRAME_DELAY_MS: closure_12, VoicePanelPIPModes: map1 } = VoicePanelPIPConstants);
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const isLaunched = FramesConstants.isLaunched;
({ jsx: closure_16, jsxs: closure_17 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { position: "absolute", zIndex: 10 }, pipContentWrapper: { backgroundColor: "black" }, inAppElevationShadow: {}, pipMask: obj2, multiPipContainer: obj3, pushToTalkContainer: { position: "absolute", top: 0, left: 0, right: 0 } };
obj2 = { overflow: "hidden" };
createStyles = createStyles.createStyles;
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { flexDirection: "column", alignItems: "center", gap: SECONDARY_PIP_TOP_MARGIN };
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
let closure_18 = createStyles(obj);
let closure_19 = { duration: 200 };
let items = [{ code: "(function getTouchesCentroid_VoicePanelPIPTsx1(touches){let x=0;let y=0;for(const touch of touches){x+=touch.absoluteX;y+=touch.absoluteY;}return{x:x/touches.length,y:y/touches.length};})" }];
[tmp9] = items;
function getTouchesCentroid(arg0) {
  let num = 0;
  let num2 = 0;
  const iter = arg0[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    num = num + nextResult.absoluteX;
    num2 = num2 + nextResult.absoluteY;
    continue;
  }
  const point = { x: num / arg0.length, y: num2 / arg0.length };
  return point;
}
getTouchesCentroid.__workletHash = 1561842626525;
getTouchesCentroid.__initData = tmp9;
let items1 = [{ code: "(function getTouchesSpread_VoicePanelPIPTsx2(touches,centroid){if(touches.length<2)return 0;let total=0;for(const touch of touches){const dx=touch.absoluteX-centroid.x;const dy=touch.absoluteY-centroid.y;total+=Math.sqrt(dx*dx+dy*dy);}return total/touches.length;})" }];
[tmp10] = items1;
function getTouchesSpread(arg0, arg1) {
  if (arg0.length < 2) {
    return 0;
  } else {
    let num = 0;
    const iter = arg0[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let diff = nextResult.absoluteX - arg1.x;
      let diff1 = nextResult.absoluteY - arg1.y;
      let _Math = Math;
      num = num + Math.sqrt(diff * diff + diff1 * diff1);
      continue;
    }
    return num / arg0.length;
  }
}
getTouchesSpread.__workletHash = 12650185432595;
getTouchesSpread.__initData = tmp10;
let closure_22 = { pressed: false, active: false, baseX: 0, baseY: 0, offsetX: 0, offsetY: 0, originX: 0, originY: 0, spread: 0 };
let closure_23 = { code: "(function VoicePanelPIPTsx3(state,velocityX,velocityY){let[workletPipStateScale,workletPipStateWidth,getScaledPIPContainerHeight,workletPipStateHeight,workletPipStateContainerHeight,workletPipStateShowSecondaryPIP,calculatePIPPositionFromVelocity,windowDimensions,safeArea,updateSharedValueIfChanged,wrapperDimensions]=this.__closure;const scale=workletPipStateScale.get();const width=workletPipStateWidth*scale;const height=getScaledPIPContainerHeight({height:workletPipStateHeight,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP,scale:scale});const{pipX:pipX,pipY:pipY}=calculatePIPPositionFromVelocity({velocityX:velocityX,velocityY:velocityY,absoluteX:state.baseX+state.offsetX+width/2,absoluteY:state.baseY+state.offsetY+height/2,windowDimensions:windowDimensions.get(),safeArea:safeArea.get()});updateSharedValueIfChanged(wrapperDimensions,{pipX:pipX,pipY:pipY});})" };
let closure_24 = { code: "(function VoicePanelPIPTsx4(){let[workletPipStateWidth,workletPipStateScale,getScaledPIPContainerHeight,workletPipStateHeight,workletPipStateContainerHeight,workletPipStateShowSecondaryPIP,mainTileInLayout,gestureState,getClampedPIPPosition,wrapperDimensions,windowDimensions,safeArea,pipAvoidanceSpecs,DRAWER_SPRING_PHYSICS,PIP_LAYOUT_PHYSICS,opacity,tileOpacity,withSpring,getVoicePanelPIPBorderRadius,isDockEnabled]=this.__closure;var _tileOpacity$get,_tileOpacity;const width=workletPipStateWidth*workletPipStateScale.get();const height=getScaledPIPContainerHeight({height:workletPipStateHeight,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP&&mainTileInLayout,scale:workletPipStateScale.get()});const state=gestureState.get();let x;let y;if(state.active){x=state.baseX+state.offsetX;y=state.baseY+state.offsetY;}else{const clamped=getClampedPIPPosition({pipX:wrapperDimensions.get().pipX,pipY:wrapperDimensions.get().pipY,width:width,height:height,windowDimensions:windowDimensions.get(),safeArea:safeArea.get(),bottomAvoidanceRegion:pipAvoidanceSpecs.get().bottom,topAvoidanceRegion:pipAvoidanceSpecs.get().top});x=clamped.x;y=clamped.y;}const physics=state.active?DRAWER_SPRING_PHYSICS:PIP_LAYOUT_PHYSICS;return{width:width,height:height,opacity:opacity.get()*((_tileOpacity$get=(_tileOpacity=tileOpacity)===null||_tileOpacity===void 0?void 0:_tileOpacity.get())!==null&&_tileOpacity$get!==void 0?_tileOpacity$get:1),transform:[{translateX:withSpring(x,physics)},{translateY:withSpring(y,physics)}],borderRadius:getVoicePanelPIPBorderRadius(width,height,isDockEnabled)};})" };
let closure_25 = { code: "(function VoicePanelPIPTsx5(){let[workletPipStateWidth,workletPipStateScale,workletPipStateHeight,getVoicePanelPIPBorderRadius,isDockEnabled]=this.__closure;return{width:workletPipStateWidth*workletPipStateScale.get(),height:workletPipStateHeight*workletPipStateScale.get(),borderRadius:getVoicePanelPIPBorderRadius(workletPipStateWidth,workletPipStateHeight,isDockEnabled)};})" };
let closure_26 = { code: "(function VoicePanelPIPTsx6(){let[mainTileVisible,withTiming,EXPERIMENTAL_HIGH_ELEVATION_SHADOW_PARAMS,MAIN_PIP_SHADOW_FADE_IN_TIMING]=this.__closure;return{opacity:mainTileVisible?1:0,shadowOpacity:mainTileVisible?withTiming(EXPERIMENTAL_HIGH_ELEVATION_SHADOW_PARAMS.shadowOpacity,MAIN_PIP_SHADOW_FADE_IN_TIMING):0};})" };
let closure_27 = { code: "(function VoicePanelPIPTsx7(event){let[getTouchesCentroid,getTouchesSpread,gestureState,INACTIVE_GESTURE_STATE,updateSharedValueIfChanged]=this.__closure;const centroid=getTouchesCentroid(event.allTouches);const spread=getTouchesSpread(event.allTouches,centroid);const state=gestureState.get();if(!state.pressed){gestureState.set({...INACTIVE_GESTURE_STATE,pressed:true,originX:centroid.x,originY:centroid.y,spread:spread});return;}updateSharedValueIfChanged(gestureState,{originX:centroid.x,originY:centroid.y,spread:spread});})" };
let closure_28 = { code: "(function VoicePanelPIPTsx8(event){let[updateSharedValueIfChanged,gestureState,getTouchesCentroid,getTouchesSpread]=this.__closure;const remainingTouches=event.allTouches.filter(function(touch){return!event.changedTouches.some(function(changedTouch){return changedTouch.id===touch.id;});});if(remainingTouches.length===0){updateSharedValueIfChanged(gestureState,{pressed:false});return;}const centroid=getTouchesCentroid(remainingTouches);updateSharedValueIfChanged(gestureState,{originX:centroid.x,originY:centroid.y,spread:getTouchesSpread(remainingTouches,centroid)});})" };
let closure_29 = { code: "(function VoicePanelPIPTsx9(event,manager){let[getTouchesCentroid,getTouchesSpread,gestureState,resizeEnabled,MIN_PINCH_SPAN,workletPipStateScale,clampPIPScale,workletPipStateWidth,workletPipStateContainerHeight,workletPipStateShowSecondaryPIP,windowDimensions,safeArea,pipAvoidanceSpecs,workletStateBegan,MIN_GESTURE_START,getClampedPIPPosition,wrapperDimensions,getScaledPIPContainerHeight,workletPipStateHeight,isDockEnabled,updateSharedValueIfChanged,wrapperOffset,scheduleOnRN,triggerIOSHaptic]=this.__closure;const centroid=getTouchesCentroid(event.allTouches);const spread=getTouchesSpread(event.allTouches,centroid);const state=gestureState.get();if(state.active){let offsetX=state.offsetX+centroid.x-state.originX;let offsetY=state.offsetY+centroid.y-state.originY;if(resizeEnabled&&state.spread>MIN_PINCH_SPAN&&spread>MIN_PINCH_SPAN){const previousScale=workletPipStateScale.get();const scale=clampPIPScale({scale:previousScale*(spread/state.spread),width:workletPipStateWidth,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP,windowDimensions:windowDimensions.get(),safeArea:safeArea.get(),pipAvoidanceSpecs:pipAvoidanceSpecs.get()});if(scale!==previousScale){workletPipStateScale.set(scale);const scaleChange=scale/previousScale;offsetX+=(centroid.x-(state.baseX+offsetX))*(1-scaleChange);offsetY+=(centroid.y-(state.baseY+offsetY))*(1-scaleChange);}}gestureState.set({pressed:state.pressed,active:true,baseX:state.baseX,baseY:state.baseY,offsetX:offsetX,offsetY:offsetY,originX:centroid.x,originY:centroid.y,spread:spread});return;}if(event.state!==workletStateBegan)return;if(Math.abs(state.originX-centroid.x)>MIN_GESTURE_START||Math.abs(state.originY-centroid.y)>MIN_GESTURE_START||Math.abs(state.spread-spread)>MIN_GESTURE_START){const scale=workletPipStateScale.get();const{x:x,y:y}=getClampedPIPPosition({pipX:wrapperDimensions.get().pipX,pipY:wrapperDimensions.get().pipY,width:workletPipStateWidth*scale,height:getScaledPIPContainerHeight({height:workletPipStateHeight,containerHeight:workletPipStateContainerHeight,showSecondaryPIP:workletPipStateShowSecondaryPIP,scale:scale}),windowDimensions:windowDimensions.get(),safeArea:safeArea.get(),bottomAvoidanceRegion:pipAvoidanceSpecs.get().bottom,topAvoidanceRegion:pipAvoidanceSpecs.get().top});gestureState.set({pressed:true,active:true,baseX:x,baseY:y,offsetX:0,offsetY:0,originX:centroid.x,originY:centroid.y,spread:spread});if(!isDockEnabled){updateSharedValueIfChanged(wrapperOffset,{gestureActive:true,x:0,y:0});}manager.activate();scheduleOnRN(triggerIOSHaptic);}})" };
let closure_30 = { code: "(function VoicePanelPIPTsx10({velocityX:velocityX,velocityY:velocityY}){let[gestureState,settlePIPPosition,isDockEnabled,updateSharedValueIfChanged,wrapperOffset,INACTIVE_GESTURE_STATE,scheduleOnRN,updateSourceTrackingView,resizeEnabled,setVoicePanelPIPScaleCached,workletPipStateScale]=this.__closure;const state=gestureState.get();settlePIPPosition(state,velocityX,velocityY);if(!isDockEnabled){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});}gestureState.set(INACTIVE_GESTURE_STATE);scheduleOnRN(updateSourceTrackingView);if(resizeEnabled){scheduleOnRN(setVoicePanelPIPScaleCached,workletPipStateScale.get());}})" };
let closure_31 = { code: "(function VoicePanelPIPTsx11(){let[isDockEnabled,updateSharedValueIfChanged,wrapperOffset,gestureState,INACTIVE_GESTURE_STATE]=this.__closure;if(!isDockEnabled){updateSharedValueIfChanged(wrapperOffset,{gestureActive:false});}gestureState.set(INACTIVE_GESTURE_STATE);})" };
let closure_32 = { code: "(function VoicePanelPIPTsx12(){let[scheduleOnRN,setFocused]=this.__closure;scheduleOnRN(setFocused,null);})" };
let closure_33 = { code: "(function VoicePanelPIPTsx13(){let[onMainTileTap,scheduleOnRN,pipMode,workletVoicePanelPIPModesInApp,setMode,workletVoicePanelModesPanel,controlsSpecs,workletVoicePanelControlsModesHidden,showControls,hideControls]=this.__closure;if(onMainTileTap!=null){scheduleOnRN(onMainTileTap);}else if(pipMode===workletVoicePanelPIPModesInApp){scheduleOnRN(setMode,workletVoicePanelModesPanel);}else{if(controlsSpecs.get().mode===workletVoicePanelControlsModesHidden){scheduleOnRN(showControls);}else{scheduleOnRN(hideControls);}}})" };
let closure_34 = { code: "(function VoicePanelPIPTsx14(){let[scheduleOnRN,handleSecondaryPIPTap]=this.__closure;scheduleOnRN(handleSecondaryPIPTap);})" };
let closure_35 = { code: "(function VoicePanelPIPTsx15(values){let[gestureState,withSpring,PIP_LAYOUT_PHYSICS]=this.__closure;const active=gestureState.get().active;return{animations:{originX:withSpring(values.targetOriginX,PIP_LAYOUT_PHYSICS),originY:withSpring(values.targetOriginY,PIP_LAYOUT_PHYSICS),width:active?values.targetWidth:withSpring(values.targetWidth,PIP_LAYOUT_PHYSICS),height:active?values.targetHeight:withSpring(values.targetHeight,PIP_LAYOUT_PHYSICS)},initialValues:{originX:values.currentOriginX,originY:values.currentOriginY,width:values.currentWidth,height:values.currentHeight}};})" };
let closure_36 = { code: "(function VoicePanelPIPTsx16(){let[gestureState]=this.__closure;return gestureState.get().pressed;})" };
let closure_37 = { code: "(function VoicePanelPIPTsx17(pressed,previous){let[onGesturePressedChange,scheduleOnRN]=this.__closure;if(onGesturePressedChange!=null&&previous!=null&&pressed!==previous){scheduleOnRN(onGesturePressedChange,pressed);}})" };
let closure_38 = { code: "(function VoicePanelPIPTsx18(){let[getVoicePanelPIPBorderRadius,workletPipStateWidth,workletPipStateHeight,isDockEnabled]=this.__closure;return{borderRadius:getVoicePanelPIPBorderRadius(workletPipStateWidth,workletPipStateHeight,isDockEnabled)};})" };
let closure_39 = { code: "(function VoicePanelPIPTsx19(){let[workletPipStateHeight,workletPipStateScale]=this.__closure;return{height:workletPipStateHeight*workletPipStateScale.get()};})" };
function usePIPTileHandoff() {
  let pIPPanelLayoutCommitted;
  let tmp3;
  const pipHandoff = react.useContext(VoicePanelStateContextDefault).pipHandoff;
  const obj = VoicePanelPIPStateContext;
  const mode = obj.usePIPState().mode;
  const obj2 = VoicePanelPIPHandoff;
  const pIPCardsSettled = obj2.usePIPCardsSettled(pipHandoff);
  const obj4 = { isMainPIPActive: null != mode, cardArrivedInPIP: tmp3, panelLayoutCommitted: pIPPanelLayoutCommitted };
  tmp3 = mode !== map1.IN_APP;
  const obj3 = VoicePanelPIPHandoff;
  pIPPanelLayoutCommitted = obj3.usePIPPanelLayoutCommitted(pipHandoff);
  if (!tmp3) {
    tmp3 = pIPCardsSettled;
  }
  return obj4;
}
let closure_41 = react.memo(function PIPWrapper(transitionState) {
  transitionState = transitionState.transitionState;
  const transitionCleanUp = transitionState.transitionCleanUp;
  const pipHandoff = react.useContext(transitionCleanUp(12112)).pipHandoff;
  const obj = transitionState(12123);
  const mode = obj.usePIPState().mode;
  const obj2 = transitionState(12121);
  const pIPCardsSettled = obj2.usePIPCardsSettled(pipHandoff);
  const obj3 = transitionState(12121);
  const pIPPanelLayoutCommitted = obj3.usePIPPanelLayoutCommitted(pipHandoff);
  const items = [transitionState, pIPPanelLayoutCommitted, transitionCleanUp];
  const effect = react.useEffect(() => {
    const tmp = transitionState === native.TransitionStates.YEETED && pIPPanelLayoutCommitted;
    if (tmp) {
      transitionCleanUp();
    }
  }, items);
  return closure_16(VoicePanelPIPTiles, {});
});
const memoResult = react.memo(function VoicePanelPIPWrapper() {
  let mode;
  let tmp3;
  const obj = VoicePanelPIPStateContext;
  const pIPState = obj.usePIPState();
  ({ mode, showSecondaryPIP } = pIPState);
  const TransitionItem = native.TransitionItem;
  const tmp2 = authStore3;
  if (null != mode) {
    tmp3 = { pipMode: mode };
  }
  const obj3 = { item: tmp3, renderItem: renderPIPWrapper };
  return tmp2(TransitionItem, obj3);
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/pip/VoicePanelPIP.tsx");

export default memoResult;
export { usePIPTileHandoff };
export { VoicePanelPIPTiles };
