// Module ID: 20468
// Function ID: 20469
// Name: useVoicePanelDockMorphState
// Dependencies: [19, 12117, 12141, 1662, 5936, 12155, 20469, 5951, 2]
// Exports: default

// Module 20468 (useVoicePanelDockMorphState)
import spring_spring from "spring/spring" /* 5936 */;
import VoicePanelConstants from "VoicePanelConstants" /* 12117 */;
import VoicePanelSheetMorph from "VoicePanelSheetMorph" /* 12155 */;
import useIsDockCoveredByActivityDefault from "useIsDockCoveredByActivity" /* 20469 */;
import react from "react" /* 19 */;
import VoicePanelDockConstants from "VoicePanelDockConstants" /* 12141 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap, importDefault, set;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
({ DOCK_PRESS_PHYSICS: hasOwnProperty, getDockInset: metroRequire, getVoicePanelDockHeight: metroImportDefault } = VoicePanelDockConstants);
let closure_8 = { code: "(function useVoicePanelDockMorphStateTsx1(){let[isDockEnabled,getVoicePanelDockHeight,safeArea]=this.__closure;return isDockEnabled?getVoicePanelDockHeight(safeArea.get().bottom):0;})" };
let closure_9 = { code: "(function useVoicePanelDockMorphStateTsx2(){let[mode]=this.__closure;return mode.get();})" };
let closure_10 = { code: "(function useVoicePanelDockMorphStateTsx3(current,previous){let[committedMode]=this.__closure;if(current!==previous&&committedMode.get()!=null){committedMode.set(null);}})" };
let closure_11 = { code: "(function useVoicePanelDockMorphStateTsx4(){let[mode]=this.__closure;return mode.get();})" };
let closure_12 = { code: "(function useVoicePanelDockMorphStateTsx5(current,previous){let[VoicePanelModes,dismissedFromDock]=this.__closure;if(current===VoicePanelModes.DISMISSED&&previous!=null){dismissedFromDock.set(previous===VoicePanelModes.PIP);}})" };
let closure_13 = { code: "(function useVoicePanelDockMorphStateTsx6(){let[connected,isHeldElsewhere,mode]=this.__closure;return{isConnected:connected.get()||isHeldElsewhere.get(),currentMode:mode.get()};})" };
let closure_14 = { code: "(function useVoicePanelDockMorphStateTsx7({isConnected:isConnected,currentMode:currentMode}){let[VoicePanelModes,wasDockConnected]=this.__closure;if(currentMode!==VoicePanelModes.DISMISSED){wasDockConnected.set(isConnected||currentMode===VoicePanelModes.PIP);}})" };
let closure_15 = { code: "(function useVoicePanelDockMorphStateTsx8(){let[isDockEnabled,mode,VoicePanelModes,wasDockConnected,connected,isHeldElsewhere]=this.__closure;if(!isDockEnabled)return false;return mode.get()===VoicePanelModes.DISMISSED?wasDockConnected.get():connected.get()||isHeldElsewhere.get()||mode.get()===VoicePanelModes.PIP;})" };
let closure_16 = { code: "(function useVoicePanelDockMorphStateTsx9(){let[mode,VoicePanelModes,dismissedFromDock,committedMode]=this.__closure;var _committedMode$get;if(mode.get()===VoicePanelModes.DISMISSED){return dismissedFromDock.get()?1:0;}return((_committedMode$get=committedMode.get())!==null&&_committedMode$get!==void 0?_committedMode$get:mode.get())===VoicePanelModes.PIP?1:0;})" };
let closure_17 = { code: "(function useVoicePanelDockMorphStateTsx10(){let[dockShapeTarget]=this.__closure;return dockShapeTarget.get()===0;})" };
let closure_18 = { code: "(function useVoicePanelDockMorphStateTsx11(){let[dockPressed,wrapperOffset,mode,VoicePanelModes]=this.__closure;return dockPressed.get()||wrapperOffset.get().gestureActive&&mode.get()===VoicePanelModes.PIP;})" };
let closure_19 = { code: "(function useVoicePanelDockMorphStateTsx12(){let[withSpring,isDockHeld,DOCK_PRESS_PHYSICS]=this.__closure;return withSpring(isDockHeld.get()?1:0,DOCK_PRESS_PHYSICS);})" };
let closure_20 = { code: "(function useVoicePanelDockMorphStateTsx13(){let[withSpring,mode,VoicePanelModes,isDockConnected,DOCK_SPACE_SPRING_CONFIG]=this.__closure;return withSpring(mode.get()===VoicePanelModes.DISMISSED&&isDockConnected.get()?1:0,DOCK_SPACE_SPRING_CONFIG);})" };
let closure_21 = { code: "(function useVoicePanelDockMorphStateTsx14(){let[withSpring,isCoveredByActivity,dockShapeTarget,DOCK_SPACE_SPRING_CONFIG]=this.__closure;return withSpring(isCoveredByActivity&&dockShapeTarget.get()===1?1:0,DOCK_SPACE_SPRING_CONFIG);})" };
let closure_22 = { code: "(function useVoicePanelDockMorphStateTsx15(){let[isDockConnected,wrapperOffset,mode,VoicePanelModes,wrapperDimensions,dockHeight,heldSheetTop,clamp,dockShapeTarget,morphSkipsEntryAnimation,withSpring,SHEET_MORPH_PHYSICS]=this.__closure;if(!isDockConnected.get())return 0;const offset=wrapperOffset.get();if(offset.gestureActive&&mode.get()!==VoicePanelModes.DISMISSED){const travel=wrapperDimensions.get().drawerHeight-dockHeight.get()-heldSheetTop.get();if(travel<=0)return 0;return clamp(offset.y/travel,0,1);}const target=dockShapeTarget.get();if(morphSkipsEntryAnimation.get()){return target;}return withSpring(target,SHEET_MORPH_PHYSICS);})" };
let closure_23 = { code: "(function useVoicePanelDockMorphStateTsx16(){let[morphSkipsEntryAnimation,dockMinimizeProgress,dockShapeTarget]=this.__closure;return morphSkipsEntryAnimation.get()&&dockMinimizeProgress.get()===dockShapeTarget.get();})" };
let closure_24 = { code: "(function useVoicePanelDockMorphStateTsx17(settled){let[morphSkipsEntryAnimation]=this.__closure;if(settled){morphSkipsEntryAnimation.set(false);}})" };
let closure_25 = { code: "(function useVoicePanelDockMorphStateTsx18(){let[heldSheetTop,dockJoinMorphOrigin,wrapperDimensions]=this.__closure;const top=heldSheetTop.get();if(dockJoinMorphOrigin.get()!=null||top<=0)return dockJoinMorphOrigin.get();const{drawerX:drawerX,drawerY:drawerY,drawerWidth:drawerWidth,drawerHeight:drawerHeight}=wrapperDimensions.get();return{x:drawerX,y:drawerY+top,width:drawerWidth,height:drawerHeight-top};})" };
let closure_26 = { code: "(function useVoicePanelDockMorphStateTsx19(){let[dockJoinMorphOrigin,connected,dockMinimizeProgress,SHEET_MORPH_PHYSICS,wrapperOffset,mode,VoicePanelModes]=this.__closure;return dockJoinMorphOrigin.get()!=null&&connected.get()&&(dockMinimizeProgress.get()>=1-SHEET_MORPH_PHYSICS.restDisplacementThreshold||wrapperOffset.get().gestureActive||mode.get()===VoicePanelModes.DISMISSED);})" };
let closure_27 = { code: "(function useVoicePanelDockMorphStateTsx20(done){let[dockJoinMorphOrigin]=this.__closure;if(done){dockJoinMorphOrigin.set(null);}})" };
let closure_28 = { code: "(function useVoicePanelDockMorphStateTsx21(){let[wrapperOffset,mode,VoicePanelModes,isDockExpanding,dockMinimizeProgress,SHEET_MORPH_PHYSICS]=this.__closure;const{gestureActive:gestureActive}=wrapperOffset.get();return mode.get()===VoicePanelModes.DISMISSED||gestureActive&&mode.get()===VoicePanelModes.PANEL||!gestureActive&&(!isDockExpanding.get()||dockMinimizeProgress.get()<=SHEET_MORPH_PHYSICS.restDisplacementThreshold);})" };
let closure_29 = { code: "(function useVoicePanelDockMorphStateTsx22(released){let[dockContentSwap,withTiming,DOCK_CONTENT_SWAP_TIMING]=this.__closure;if(released&&dockContentSwap.get()!==0){dockContentSwap.set(withTiming(0,DOCK_CONTENT_SWAP_TIMING));}})" };
let closure_30 = { code: "(function useVoicePanelDockMorphStateTsx23(){let[isRemoteDrawer,dockContentSwap,isDockExpanding]=this.__closure;return isRemoteDrawer.get()&&(dockContentSwap.get()>0||isDockExpanding.get());})" };
let closure_31 = { code: "(function useVoicePanelDockMorphStateTsx24(){let[getDockInset,dockPressProgress,isRemoteDrawer,dockMinimizeProgress]=this.__closure;return getDockInset(Math.max(dockPressProgress.get(),isRemoteDrawer.get()?1-dockMinimizeProgress.get():0));})" };
let closure_32 = { code: "(function useVoicePanelDockMorphStateTsx25(){let[isDockConnected,dockTouched,wrapperOffset,isDockSlotEmpty,dockShapeTarget,SHEET_MORPH_PHYSICS,dockMinimizeProgress,dockPressProgress,dockContentSwap,dockJoinMorphOrigin]=this.__closure;if(!isDockConnected.get()||dockTouched.get()||wrapperOffset.get().gestureActive)return false;if(isDockSlotEmpty.get())return false;if(dockShapeTarget.get()!==1)return false;const restThreshold=SHEET_MORPH_PHYSICS.restDisplacementThreshold;return dockMinimizeProgress.get()>=1-restThreshold&&dockPressProgress.get()<=restThreshold&&dockContentSwap.get()===0&&dockJoinMorphOrigin.get()==null;})" };
let closure_33 = { code: "(function useVoicePanelDockMorphStateTsx26(){let[safeArea]=this.__closure;return safeArea.get().left;})" };
let closure_34 = { code: "(function useVoicePanelDockMorphStateTsx27(){let[dockSlotWidth,dockRestLeft,wrapperDimensions]=this.__closure;const slotWidth=dockSlotWidth.get();return slotWidth>0?Math.min(dockRestLeft.get()+slotWidth,wrapperDimensions.get().drawerWidth):0;})" };
let closure_35 = { code: "(function useVoicePanelDockMorphStateTsx28(){let[isDockEnabled,wrapperDimensions,dockRestWidth,dockJoinMorphOrigin,dockMinimizeProgress,dockShapeTarget,dockContentSwap]=this.__closure;if(!isDockEnabled)return null;const fullWidth=wrapperDimensions.get().drawerWidth;const restWidth=dockRestWidth.get();const isMeasured=restWidth>0;const isBesideChat=isMeasured&&restWidth<fullWidth;if(dockJoinMorphOrigin.get()!=null){const progress=dockMinimizeProgress.get();const width=isBesideChat?fullWidth+(restWidth-fullWidth)*progress:fullWidth;return{width:width,isWide:!isBesideChat,isMeasured:isMeasured,follows:true};}const isWide=!isBesideChat||dockShapeTarget.get()===0||dockContentSwap.get()>0;return{width:isWide?fullWidth:restWidth,isWide:isWide,isMeasured:isMeasured,follows:false};})" };
let closure_36 = { code: "(function useVoicePanelDockMorphStateTsx29(current,previous){let[dockSheetWidth,withSpring,SHEET_MORPH_PHYSICS]=this.__closure;if(current==null)return;if(previous!=null&&current.width===previous.width&&current.isWide===previous.isWide)return;const animates=!current.follows&&previous!=null&&previous.isMeasured&&current.isWide!==previous.isWide;dockSheetWidth.set(animates?withSpring(current.width,SHEET_MORPH_PHYSICS):current.width);})" };
let closure_37 = { code: "(function useVoicePanelDockMorphStateTsx30(){let[wrapperDimensions,dockRestLeft,dockRestWidth,clamp,dockSheetWidth]=this.__closure;const fullWidth=wrapperDimensions.get().drawerWidth;const restLeft=dockRestLeft.get();const restWidth=dockRestWidth.get();const narrowing=fullWidth-restWidth;if(restLeft<=0||restWidth<=0||narrowing<=0)return 0;return restLeft*clamp((fullWidth-dockSheetWidth.get())/narrowing,0,1);})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/dock/useVoicePanelDockMorphState.tsx");

export default function useVoicePanelDockMorphState(arg0) {
  let connected;
  let heldSheetTop;
  let isDockEnabled;
  let isHeldElsewhere;
  let isRemoteDrawer;
  let mode;
  let mountsMinimized;
  let ref;
  let ref2;
  let safeArea;
  let sharedValue4;
  let tmp10;
  let tmp100;
  let tmp101;
  let tmp102;
  let tmp105;
  let tmp106;
  let tmp107;
  let tmp108;
  let tmp11;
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
  let tmp124;
  let tmp125;
  let tmp126;
  let tmp127;
  let tmp128;
  let tmp129;
  let tmp13;
  let tmp130;
  let tmp131;
  let tmp132;
  let tmp133;
  let tmp134;
  let tmp136;
  let tmp137;
  let tmp138;
  let tmp139;
  let tmp141;
  let tmp142;
  let tmp143;
  let tmp144;
  let tmp145;
  let tmp150;
  let tmp151;
  let tmp152;
  let tmp153;
  let tmp154;
  let tmp155;
  let tmp156;
  let tmp157;
  let tmp158;
  let tmp159;
  let tmp16;
  let tmp160;
  let tmp163;
  let tmp164;
  let tmp166;
  let tmp167;
  let tmp168;
  let tmp169;
  let tmp17;
  let tmp173;
  let tmp174;
  let tmp175;
  let tmp176;
  let tmp177;
  let tmp178;
  let tmp179;
  let tmp180;
  let tmp181;
  let tmp182;
  let tmp183;
  let tmp184;
  let tmp187;
  let tmp188;
  let tmp189;
  let tmp19;
  let tmp190;
  let tmp191;
  let tmp192;
  let tmp20;
  let tmp21;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  let tmp4;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp46;
  let tmp47;
  let tmp5;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp56;
  let tmp57;
  let tmp6;
  let tmp60;
  let tmp61;
  let tmp62;
  let tmp63;
  let tmp66;
  let tmp67;
  let tmp68;
  let tmp69;
  let tmp7;
  let tmp70;
  let tmp71;
  let tmp75;
  let tmp76;
  let tmp77;
  let tmp78;
  let tmp79;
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
  let tmp97;
  let tmp98;
  let tmp99;
  let wrapperDimensions;
  let wrapperOffset;
  ({ isDockEnabled, mode, connected, isHeldElsewhere, isRemoteDrawer, heldSheetTop, safeArea, wrapperDimensions } = arg0);
  let tmp = sharedValue4;
  let tmp2 = dependencyMap;
  ({ mountsMinimized, wrapperOffset } = arg0);
  let obj = sharedValue4(1662);
  let sharedValue = obj.useSharedValue({ gestureActive: false, x: 0, y: 0 });
  if (isDockEnabled) {
    sharedValue = wrapperOffset;
  }
  const items = [closure_8, isDockEnabled, closure_7, safeArea];
  [tmp4, tmp5, tmp6, tmp7] = items;
  function useVoicePanelDockMorphStateTsx1() {
    let num = 0;
    if (c0) {
      num = _undefined(_undefined2.get().bottom);
    }
    return num;
  }
  const items1 = [tmp5, tmp6, tmp7];
  useVoicePanelDockMorphStateTsx1.__closure = items1;
  useVoicePanelDockMorphStateTsx1.__workletHash = 16574063931371;
  useVoicePanelDockMorphStateTsx1.__initData = tmp4;
  const tmpResult = tmp(1662);
  const derivedValue = tmpResult.useDerivedValue(useVoicePanelDockMorphStateTsx1);
  const tmpResult35 = tmp(1662);
  const sharedValue1 = tmpResult35.useSharedValue(null);
  const items2 = [closure_9, mode];
  [tmp10, tmp11] = items2;
  function useVoicePanelDockMorphStateTsx2() {
    return _undefined.get();
  }
  const items3 = [tmp11];
  useVoicePanelDockMorphStateTsx2.__closure = items3;
  useVoicePanelDockMorphStateTsx2.__workletHash = 1130154786589;
  useVoicePanelDockMorphStateTsx2.__initData = tmp10;
  const items4 = [closure_10, sharedValue1];
  [tmp12, tmp13] = items4;
  function useVoicePanelDockMorphStateTsx3(arg0, arg1) {
    const tmp = arg0 !== arg1 && null != _undefined.get();
    if (tmp) {
      const result = _undefined.set(null);
    }
  }
  const items5 = [tmp13];
  useVoicePanelDockMorphStateTsx3.__closure = items5;
  useVoicePanelDockMorphStateTsx3.__workletHash = 11294143921957;
  useVoicePanelDockMorphStateTsx3.__initData = tmp12;
  const tmpResult36 = tmp(1662);
  const animatedReaction = tmpResult36.useAnimatedReaction(useVoicePanelDockMorphStateTsx2, useVoicePanelDockMorphStateTsx3);
  const tmpResult37 = tmp(1662);
  const sharedValue2 = tmpResult37.useSharedValue(false);
  const items6 = [closure_11, mode];
  [tmp16, tmp17] = items6;
  function useVoicePanelDockMorphStateTsx4() {
    return _undefined.get();
  }
  const items7 = [tmp17];
  useVoicePanelDockMorphStateTsx4.__closure = items7;
  useVoicePanelDockMorphStateTsx4.__workletHash = 6511286054171;
  useVoicePanelDockMorphStateTsx4.__initData = tmp16;
  const items8 = [closure_12, VoicePanelModes, sharedValue2];
  [tmp19, tmp20, tmp21] = items8;
  function useVoicePanelDockMorphStateTsx5(arg0, arg1) {
    let tmp2 = arg0 === _undefined.DISMISSED;
    const tmp = _undefined;
    if (tmp2) {
      tmp2 = null != arg1;
    }
    if (tmp2) {
      const result = _undefined2.set(arg1 === tmp.PIP);
    }
  }
  const items9 = [tmp20, tmp21];
  useVoicePanelDockMorphStateTsx5.__closure = items9;
  useVoicePanelDockMorphStateTsx5.__workletHash = 16449264979544;
  useVoicePanelDockMorphStateTsx5.__initData = tmp19;
  const tmpResult38 = tmp(1662);
  const animatedReaction1 = tmpResult38.useAnimatedReaction(useVoicePanelDockMorphStateTsx4, useVoicePanelDockMorphStateTsx5);
  const tmpResult39 = tmp(1662);
  const sharedValue3 = tmpResult39.useSharedValue(false);
  const items10 = [closure_13, connected, isHeldElsewhere, mode];
  [tmp24, tmp25, tmp26, tmp27] = items10;
  function useVoicePanelDockMorphStateTsx6() {
    const value = _undefined.get() || _undefined2.get();
    const obj = { isConnected: value, currentMode: _undefined3.get() };
    return obj;
  }
  const items11 = [tmp25, tmp26, tmp27];
  useVoicePanelDockMorphStateTsx6.__closure = items11;
  useVoicePanelDockMorphStateTsx6.__workletHash = 5399033822876;
  useVoicePanelDockMorphStateTsx6.__initData = tmp24;
  const items12 = [closure_14, VoicePanelModes, sharedValue3];
  [tmp28, tmp29, tmp30] = items12;
  function useVoicePanelDockMorphStateTsx7(arg0) {
    let currentMode;
    let isConnected;
    ({ isConnected, currentMode } = arg0);
    if (currentMode !== _undefined.DISMISSED) {
      set = _undefined2.set;
      if (!isConnected) {
        isConnected = currentMode === tmp.PIP;
      }
      const result = set(isConnected);
    }
  }
  const items13 = [tmp29, tmp30];
  useVoicePanelDockMorphStateTsx7.__closure = items13;
  useVoicePanelDockMorphStateTsx7.__workletHash = 10331916200307;
  useVoicePanelDockMorphStateTsx7.__initData = tmp28;
  const tmpResult40 = tmp(1662);
  const animatedReaction2 = tmpResult40.useAnimatedReaction(useVoicePanelDockMorphStateTsx6, useVoicePanelDockMorphStateTsx7);
  const items14 = [closure_15, isDockEnabled, mode, VoicePanelModes, sharedValue3, connected, isHeldElsewhere];
  [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38] = items14;
  function useVoicePanelDockMorphStateTsx8() {
    let tmp = c0;
    if (tmp) {
      let value;
      const obj = _undefined;
      if (_undefined.get() === _undefined2.DISMISSED) {
        value = _undefined3.get();
      } else {
        value = _undefined4.get() || _undefined5.get() || obj.get() === tmp2.PIP;
      }
      tmp = value;
    }
    return tmp;
  }
  const items15 = [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38];
  useVoicePanelDockMorphStateTsx8.__closure = items15;
  useVoicePanelDockMorphStateTsx8.__workletHash = 483905490972;
  useVoicePanelDockMorphStateTsx8.__initData = tmp32;
  const tmpResult41 = tmp(1662);
  const derivedValue1 = tmpResult41.useDerivedValue(useVoicePanelDockMorphStateTsx8);
  const items16 = [closure_16, mode, VoicePanelModes, sharedValue2, sharedValue1];
  [tmp40, tmp41, tmp42, tmp43, tmp44] = items16;
  function useVoicePanelDockMorphStateTsx9() {
    let num;
    const obj = _undefined;
    if (_undefined.get() === _undefined2.DISMISSED) {
      let num2 = 0;
      if (_undefined3.get()) {
        num2 = 1;
      }
      num = num2;
    } else {
      let value = _undefined4.get();
      if (value == null) {
        value = obj.get();
      }
      num = 0;
      if (value === tmp.PIP) {
        num = 1;
      }
    }
    return num;
  }
  const items17 = [tmp41, tmp42, tmp43, tmp44];
  useVoicePanelDockMorphStateTsx9.__closure = items17;
  useVoicePanelDockMorphStateTsx9.__workletHash = 11998655504610;
  useVoicePanelDockMorphStateTsx9.__initData = tmp40;
  const tmpResult42 = tmp(1662);
  const derivedValue2 = tmpResult42.useDerivedValue(useVoicePanelDockMorphStateTsx9);
  const items18 = [closure_17, derivedValue2];
  [tmp46, tmp47] = items18;
  function useVoicePanelDockMorphStateTsx10() {
    return 0 === _undefined.get();
  }
  const items19 = [tmp47];
  useVoicePanelDockMorphStateTsx10.__closure = items19;
  useVoicePanelDockMorphStateTsx10.__workletHash = 9313360300259;
  useVoicePanelDockMorphStateTsx10.__initData = tmp46;
  const tmpResult43 = tmp(1662);
  const derivedValue3 = tmpResult43.useDerivedValue(useVoicePanelDockMorphStateTsx10);
  const tmpResult44 = tmp(1662);
  sharedValue4 = tmpResult44.useSharedValue(1);
  importDefault = react.useRef(false);
  dependencyMap = react.useRef(false);
  const items20 = [sharedValue4];
  const items21 = [sharedValue4];
  const callback = react.useCallback(() => {
    const result = sharedValue4.set(0);
    const tmp = sharedValue4;
    if (ref.current) {
      set = tmp.set;
      const obj = spring_spring;
      const result1 = set(obj.withSpring(1, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG));
    } else {
      ref2.current = true;
    }
  }, items20);
  const callback1 = react.useCallback(() => {
    ref.current = true;
    if (ref2.current) {
      tmp.current = false;
      set = sharedValue4.set;
      const obj = spring_spring;
      const result = set(obj.withSpring(1, VoicePanelSheetMorph.DOCK_SPACE_SPRING_CONFIG));
    }
  }, items21);
  const tmpResult45 = tmp(1662);
  const sharedValue5 = tmpResult45.useSharedValue(false);
  const items22 = [closure_18, sharedValue5, sharedValue, mode, VoicePanelModes];
  [tmp53, tmp54, tmp55, tmp56, tmp57] = items22;
  function useVoicePanelDockMorphStateTsx11() {
    let value = _undefined.get();
    if (!value) {
      const gestureActive = _undefined2.get().gestureActive && _undefined3.get() === _undefined4.PIP;
      value = gestureActive;
    }
    return value;
  }
  const items23 = [tmp54, tmp55, tmp56, tmp57];
  useVoicePanelDockMorphStateTsx11.__closure = items23;
  useVoicePanelDockMorphStateTsx11.__workletHash = 2842369107004;
  useVoicePanelDockMorphStateTsx11.__initData = tmp53;
  const tmpResult46 = tmp(1662);
  const derivedValue4 = tmpResult46.useDerivedValue(useVoicePanelDockMorphStateTsx11);
  const items24 = [closure_19, , , ];
  const useDerivedValue = tmp(1662).useDerivedValue;
  tmp(1662);
  items24[1] = tmp(5936).withSpring;
  items24[2] = derivedValue4;
  items24[3] = closure_5;
  [tmp60, tmp61, tmp62, tmp63] = items24;
  function useVoicePanelDockMorphStateTsx12() {
    let num = 0;
    const tmp = c0;
    if (_undefined.get()) {
      num = 1;
    }
    return tmp(num, c2);
  }
  const items25 = [tmp61, tmp62, tmp63];
  useVoicePanelDockMorphStateTsx12.__closure = items25;
  useVoicePanelDockMorphStateTsx12.__workletHash = 4055713938309;
  useVoicePanelDockMorphStateTsx12.__initData = tmp60;
  const derivedValue5 = useDerivedValue(useVoicePanelDockMorphStateTsx12);
  const items26 = [closure_20, , , , , ];
  const useDerivedValue2 = tmp(1662).useDerivedValue;
  tmp(1662);
  items26[1] = tmp(5936).withSpring;
  items26[2] = mode;
  items26[3] = VoicePanelModes;
  items26[4] = derivedValue1;
  items26[5] = tmp(12155).DOCK_SPACE_SPRING_CONFIG;
  [tmp66, tmp67, tmp68, tmp69, tmp70, tmp71] = items26;
  function useVoicePanelDockMorphStateTsx13() {
    let num = 0;
    const tmp = c0;
    if (_undefined.get() === _undefined2.DISMISSED) {
      num = 0;
      if (_undefined3.get()) {
        num = 1;
      }
    }
    return tmp(num, c4);
  }
  const items27 = [tmp67, tmp68, tmp69, tmp70, tmp71];
  useVoicePanelDockMorphStateTsx13.__closure = items27;
  useVoicePanelDockMorphStateTsx13.__workletHash = 11884228837973;
  useVoicePanelDockMorphStateTsx13.__initData = tmp66;
  const derivedValue21 = useDerivedValue2(useVoicePanelDockMorphStateTsx13);
  const items28 = [closure_21, , , , ];
  const tmp73 = useIsDockCoveredByActivityDefault();
  const useDerivedValue3 = tmp(1662).useDerivedValue;
  tmp(1662);
  items28[1] = tmp(5936).withSpring;
  items28[2] = tmp73;
  items28[3] = derivedValue2;
  items28[4] = tmp(12155).DOCK_SPACE_SPRING_CONFIG;
  [tmp75, tmp76, tmp77, tmp78, tmp79] = items28;
  function useVoicePanelDockMorphStateTsx14() {
    let num = 0;
    const tmp = c0;
    if (c1) {
      num = 0;
      if (1 === _undefined.get()) {
        num = 1;
      }
    }
    return tmp(num, c3);
  }
  const items29 = [tmp76, tmp77, tmp78, tmp79];
  useVoicePanelDockMorphStateTsx14.__closure = items29;
  useVoicePanelDockMorphStateTsx14.__workletHash = 15444941422787;
  useVoicePanelDockMorphStateTsx14.__initData = tmp75;
  const derivedValue31 = useDerivedValue3(useVoicePanelDockMorphStateTsx14);
  const tmpResult50 = tmp(1662);
  const sharedValue6 = tmpResult50.useSharedValue(mountsMinimized);
  const items30 = [closure_22, derivedValue1, sharedValue, mode, VoicePanelModes, wrapperDimensions, derivedValue, heldSheetTop, , , , , ];
  const useDerivedValue4 = tmp(1662).useDerivedValue;
  tmp(1662);
  items30[8] = tmp(1662).clamp;
  items30[9] = derivedValue2;
  items30[10] = sharedValue6;
  items30[11] = tmp(5936).withSpring;
  items30[12] = tmp(12155).SHEET_MORPH_PHYSICS;
  let c10;
  let c11;
  [tmp83, tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95] = items30;
  function useVoicePanelDockMorphStateTsx15() {
    if (_undefined.get()) {
      const value = _undefined2.get();
      if (value.gestureActive) {
        if (_undefined3.get() !== _undefined4.DISMISSED) {
          const diff = _undefined5.get().drawerHeight - _undefined6.get();
          const diff1 = diff - _undefined7.get();
          let num3 = 0;
          if (diff1 > 0) {
            num3 = _undefined8(value.y / diff1, 0, 1);
          }
          return num3;
        }
      }
      const value2 = _undefined9.get();
      let tmp8 = value2;
      if (!_undefined10.get()) {
        tmp8 = _undefined11(value2, c11);
      }
      return tmp8;
    } else {
      return 0;
    }
  }
  const items31 = [tmp84, tmp85, tmp86, tmp87, tmp88, tmp89, tmp90, tmp91, tmp92, tmp93, tmp94, tmp95];
  useVoicePanelDockMorphStateTsx15.__closure = items31;
  useVoicePanelDockMorphStateTsx15.__workletHash = 1912206671275;
  useVoicePanelDockMorphStateTsx15.__initData = tmp83;
  const derivedValue41 = useDerivedValue4(useVoicePanelDockMorphStateTsx15);
  const items32 = [closure_23, sharedValue6, derivedValue41, derivedValue2];
  [tmp97, tmp98, tmp99, tmp100] = items32;
  function useVoicePanelDockMorphStateTsx16() {
    let value = _undefined.get();
    if (value) {
      const value2 = _undefined2.get();
      value = value2 === _undefined3.get();
    }
    return value;
  }
  const items33 = [tmp98, tmp99, tmp100];
  useVoicePanelDockMorphStateTsx16.__closure = items33;
  useVoicePanelDockMorphStateTsx16.__workletHash = 14318216426357;
  useVoicePanelDockMorphStateTsx16.__initData = tmp97;
  const items34 = [closure_24, sharedValue6];
  [tmp101, tmp102] = items34;
  function useVoicePanelDockMorphStateTsx17(arg0) {
    const tmp = arg0;
    if (tmp) {
      const result = _undefined.set(false);
    }
  }
  const items35 = [tmp102];
  useVoicePanelDockMorphStateTsx17.__closure = items35;
  useVoicePanelDockMorphStateTsx17.__workletHash = 14577082908322;
  useVoicePanelDockMorphStateTsx17.__initData = tmp101;
  const tmpResult52 = tmp(1662);
  const animatedReaction3 = tmpResult52.useAnimatedReaction(useVoicePanelDockMorphStateTsx16, useVoicePanelDockMorphStateTsx17);
  const tmpResult53 = tmp(1662);
  const sharedValue7 = tmpResult53.useSharedValue(null);
  const items36 = [closure_25, heldSheetTop, sharedValue7, wrapperDimensions];
  [tmp105, tmp106, tmp107, tmp108] = items36;
  function useVoicePanelDockMorphStateTsx18() {
    const value = _undefined.get();
    const obj = _undefined2;
    if (null == _undefined2.get()) {
      if (value > 0) {
        const value2 = _undefined3.get();
        size = { x: value2.drawerX, y: value2.drawerY + value, width: value2.drawerWidth, height: value2.drawerHeight - value };
        return size;
      }
    }
    return obj.get();
  }
  const items37 = [tmp106, tmp107, tmp108];
  useVoicePanelDockMorphStateTsx18.__closure = items37;
  useVoicePanelDockMorphStateTsx18.__workletHash = 7259243882893;
  useVoicePanelDockMorphStateTsx18.__initData = tmp105;
  const tmpResult54 = tmp(1662);
  const derivedValue6 = tmpResult54.useDerivedValue(useVoicePanelDockMorphStateTsx18);
  const items38 = [closure_26, sharedValue7, connected, derivedValue41, , , , ];
  const useAnimatedReaction = tmp(1662).useAnimatedReaction;
  tmp(1662);
  items38[4] = tmp(12155).SHEET_MORPH_PHYSICS;
  items38[5] = sharedValue;
  items38[6] = mode;
  items38[7] = VoicePanelModes;
  [tmp111, tmp112, tmp113, tmp114, tmp115, tmp116, tmp117, tmp118] = items38;
  function useVoicePanelDockMorphStateTsx19() {
    let value = null != _undefined.get() && _undefined2.get();
    if (value) {
      const gestureActive = _undefined3.get() >= 1 - _undefined4.restDisplacementThreshold || _undefined5.get().gestureActive || _undefined6.get() === _undefined7.DISMISSED;
      value = gestureActive;
    }
    return value;
  }
  const items39 = [tmp112, tmp113, tmp114, tmp115, tmp116, tmp117, tmp118];
  useVoicePanelDockMorphStateTsx19.__closure = items39;
  useVoicePanelDockMorphStateTsx19.__workletHash = 3357926863821;
  useVoicePanelDockMorphStateTsx19.__initData = tmp111;
  const items40 = [closure_27, sharedValue7];
  [tmp119, tmp120] = items40;
  function useVoicePanelDockMorphStateTsx20(arg0) {
    const tmp = arg0;
    if (tmp) {
      const result = _undefined.set(null);
    }
  }
  const items41 = [tmp120];
  useVoicePanelDockMorphStateTsx20.__closure = items41;
  useVoicePanelDockMorphStateTsx20.__workletHash = 2820041105024;
  useVoicePanelDockMorphStateTsx20.__initData = tmp119;
  const animatedReaction4 = useAnimatedReaction(useVoicePanelDockMorphStateTsx19, useVoicePanelDockMorphStateTsx20);
  const tmpResult56 = tmp(1662);
  const sharedValue8 = tmpResult56.useSharedValue(0);
  const items42 = [closure_28, sharedValue, mode, VoicePanelModes, derivedValue3, derivedValue41, ];
  const useAnimatedReaction2 = tmp(1662).useAnimatedReaction;
  tmp(1662);
  items42[6] = tmp(12155).SHEET_MORPH_PHYSICS;
  [tmp124, tmp125, tmp126, tmp127, tmp128, tmp129, tmp130] = items42;
  function useVoicePanelDockMorphStateTsx21() {
    const gestureActive = _undefined.get().gestureActive;
    let tmp2 = _undefined2.get() === _undefined3.DISMISSED;
    if (!tmp2) {
      tmp2 = gestureActive && obj.get() === tmp.PANEL;
      gestureActive && _undefined2.get() === tmp.PANEL;
    }
    if (!tmp2) {
      let tmp4 = !gestureActive;
      if (tmp4) {
        const value = _undefined4.get();
        let tmp7 = !value;
        if (value) {
          tmp7 = _undefined5.get() <= _undefined6.restDisplacementThreshold;
        }
        tmp4 = tmp7;
      }
      tmp2 = tmp4;
    }
    return tmp2;
  }
  const items43 = [tmp125, tmp126, tmp127, tmp128, tmp129, tmp130];
  useVoicePanelDockMorphStateTsx21.__closure = items43;
  useVoicePanelDockMorphStateTsx21.__workletHash = 2660722775839;
  useVoicePanelDockMorphStateTsx21.__initData = tmp124;
  const items44 = [closure_29, sharedValue8, tmp(5951).withTiming, tmp(12155).DOCK_CONTENT_SWAP_TIMING];
  [tmp131, tmp132, tmp133, tmp134] = items44;
  function useVoicePanelDockMorphStateTsx22(arg0) {
    const tmp = arg0 && 0 !== _undefined.get();
    if (tmp) {
      const result = _undefined.set(_undefined2(0, c2));
    }
  }
  const items45 = [tmp132, tmp133, tmp134];
  useVoicePanelDockMorphStateTsx22.__closure = items45;
  useVoicePanelDockMorphStateTsx22.__workletHash = 8727620680019;
  useVoicePanelDockMorphStateTsx22.__initData = tmp131;
  const animatedReaction21 = useAnimatedReaction2(useVoicePanelDockMorphStateTsx21, useVoicePanelDockMorphStateTsx22);
  const items46 = [closure_30, isRemoteDrawer, sharedValue8, derivedValue3];
  [tmp136, tmp137, tmp138, tmp139] = items46;
  function useVoicePanelDockMorphStateTsx23() {
    let value = _undefined.get();
    if (value) {
      const value2 = _undefined2.get() > 0 || _undefined3.get();
      value = value2;
    }
    return value;
  }
  const items47 = [tmp137, tmp138, tmp139];
  useVoicePanelDockMorphStateTsx23.__closure = items47;
  useVoicePanelDockMorphStateTsx23.__workletHash = 13673634769889;
  useVoicePanelDockMorphStateTsx23.__initData = tmp136;
  const tmpResult58 = tmp(1662);
  const derivedValue7 = tmpResult58.useDerivedValue(useVoicePanelDockMorphStateTsx23);
  const items48 = [closure_31, closure_6, derivedValue5, isRemoteDrawer, derivedValue41];
  [tmp141, tmp142, tmp143, tmp144, tmp145] = items48;
  function useVoicePanelDockMorphStateTsx24() {
    const _Math = Math;
    const value = _undefined.get();
    let num = 0;
    const tmp = c0;
    if (_undefined2.get()) {
      num = 1 - _undefined3.get();
    }
    return tmp(max(value, num));
  }
  const items49 = [tmp142, tmp143, tmp144, tmp145];
  useVoicePanelDockMorphStateTsx24.__closure = items49;
  useVoicePanelDockMorphStateTsx24.__workletHash = 2481539846698;
  useVoicePanelDockMorphStateTsx24.__initData = tmp141;
  const tmpResult59 = tmp(1662);
  const derivedValue8 = tmpResult59.useDerivedValue(useVoicePanelDockMorphStateTsx24);
  const tmpResult60 = tmp(1662);
  const sharedValue9 = tmpResult60.useSharedValue(false);
  const tmpResult61 = tmp(1662);
  const sharedValue10 = tmpResult61.useSharedValue(false);
  const items50 = [closure_32, derivedValue1, sharedValue9, sharedValue, sharedValue10, derivedValue2, , , , , ];
  const useDerivedValue5 = tmp(1662).useDerivedValue;
  tmp(1662);
  items50[6] = tmp(12155).SHEET_MORPH_PHYSICS;
  items50[7] = derivedValue41;
  items50[8] = derivedValue5;
  items50[9] = sharedValue8;
  items50[10] = sharedValue7;
  let c7;
  let c8;
  let c9;
  [tmp150, tmp151, tmp152, tmp153, tmp154, tmp155, tmp156, tmp157, tmp158, tmp159, tmp160] = items50;
  function useVoicePanelDockMorphStateTsx25() {
    if (_undefined.get()) {
      if (!_undefined2.get()) {
        if (!_undefined3.get().gestureActive) {
          if (_undefined4.get()) {
            return false;
          } else if (1 !== _undefined5.get()) {
            return false;
          } else {
            const restDisplacementThreshold = _undefined6.restDisplacementThreshold;
            const tmp7 = _undefined7.get() >= 1 - restDisplacementThreshold && _undefined8.get() <= restDisplacementThreshold && 0 === _undefined9.get() && null == _undefined10.get();
            return tmp7;
          }
        }
      }
    }
    return false;
  }
  const items51 = [tmp151, tmp152, tmp153, tmp154, tmp155, tmp156, tmp157, tmp158, tmp159, tmp160];
  useVoicePanelDockMorphStateTsx25.__closure = items51;
  useVoicePanelDockMorphStateTsx25.__workletHash = 9044865456960;
  useVoicePanelDockMorphStateTsx25.__initData = tmp150;
  const derivedValue51 = useDerivedValue5(useVoicePanelDockMorphStateTsx25);
  const tmpResult63 = tmp(1662);
  const sharedValue11 = tmpResult63.useSharedValue(0);
  const items52 = [closure_33, safeArea];
  [tmp163, tmp164] = items52;
  function useVoicePanelDockMorphStateTsx26() {
    return _undefined.get().left;
  }
  const items53 = [tmp164];
  useVoicePanelDockMorphStateTsx26.__closure = items53;
  useVoicePanelDockMorphStateTsx26.__workletHash = 12867596693406;
  useVoicePanelDockMorphStateTsx26.__initData = tmp163;
  const tmpResult64 = tmp(1662);
  const derivedValue9 = tmpResult64.useDerivedValue(useVoicePanelDockMorphStateTsx26);
  const items54 = [closure_34, sharedValue11, derivedValue9, wrapperDimensions];
  [tmp166, tmp167, tmp168, tmp169] = items54;
  function useVoicePanelDockMorphStateTsx27() {
    const value = _undefined.get();
    let num = 0;
    if (value > 0) {
      const _Math = Math;
      const sum = _undefined2.get() + value;
      num = min(sum, _undefined3.get().drawerWidth);
    }
    return num;
  }
  const items55 = [tmp167, tmp168, tmp169];
  useVoicePanelDockMorphStateTsx27.__closure = items55;
  useVoicePanelDockMorphStateTsx27.__workletHash = 17287529949309;
  useVoicePanelDockMorphStateTsx27.__initData = tmp166;
  const tmpResult65 = tmp(1662);
  const derivedValue10 = tmpResult65.useDerivedValue(useVoicePanelDockMorphStateTsx27);
  const tmpResult66 = tmp(1662);
  const sharedValue12 = tmpResult66.useSharedValue(wrapperDimensions.get().drawerWidth);
  const items56 = [closure_35, isDockEnabled, wrapperDimensions, derivedValue10, sharedValue7, derivedValue41, derivedValue2, sharedValue8];
  let c5;
  let c6;
  [tmp173, tmp174, tmp175, tmp176, tmp177, tmp178, tmp179, tmp180] = items56;
  function useVoicePanelDockMorphStateTsx28() {
    const tmp = c0;
    if (tmp) {
      const drawerWidth = _undefined.get().drawerWidth;
      const value = _undefined2.get();
      if (null != _undefined3.get()) {
        let sum = drawerWidth;
        if (value > 0 && value < drawerWidth) {
          sum = drawerWidth + (value - drawerWidth) * tmp15;
        }
        return { width: sum, isWide: !(value > 0 && value < drawerWidth), isMeasured: value > 0, follows: true };
      } else {
        let tmp10 = !tmp7;
        if (value > 0 && value < drawerWidth) {
          tmp10 = 0 === _undefined4.get();
        }
        if (!tmp10) {
          tmp10 = _undefined5.get() > 0;
        }
        let tmp13 = value;
        if (tmp10) {
          tmp13 = drawerWidth;
        }
        return { width: tmp13, isWide: tmp10, isMeasured: value > 0, follows: false };
      }
    } else {
      return null;
    }
  }
  const items57 = [tmp174, tmp175, tmp176, tmp177, tmp178, tmp179, tmp180];
  useVoicePanelDockMorphStateTsx28.__closure = items57;
  useVoicePanelDockMorphStateTsx28.__workletHash = 9826604294943;
  useVoicePanelDockMorphStateTsx28.__initData = tmp173;
  const items58 = [closure_36, sharedValue12, , ];
  const useAnimatedReaction3 = tmp(1662).useAnimatedReaction;
  tmp(1662);
  items58[2] = tmp(5936).withSpring;
  items58[3] = tmp(12155).SHEET_MORPH_PHYSICS;
  [tmp181, tmp182, tmp183, tmp184] = items58;
  function useVoicePanelDockMorphStateTsx29(width, width2) {
    if (null != width) {
      set = _undefined.set;
      const tmp = !width.follows && null != width2 && width2.isMeasured && width.isWide !== width2.isWide;
      if (tmp) {
        width = _undefined2(width.width, c2);
      } else {
        width = width.width;
      }
      const result = set(width);
    }
  }
  const items59 = [tmp182, tmp183, tmp184];
  useVoicePanelDockMorphStateTsx29.__closure = items59;
  useVoicePanelDockMorphStateTsx29.__workletHash = 2405103657907;
  useVoicePanelDockMorphStateTsx29.__initData = tmp181;
  const animatedReaction31 = useAnimatedReaction3(useVoicePanelDockMorphStateTsx28, useVoicePanelDockMorphStateTsx29);
  const items60 = [closure_37, wrapperDimensions, derivedValue9, derivedValue10, , ];
  const useDerivedValue6 = tmp(1662).useDerivedValue;
  tmp(1662);
  items60[4] = tmp(1662).clamp;
  items60[5] = sharedValue12;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp187, tmp188, tmp189, tmp190, tmp191, tmp192] = items60;
  function useVoicePanelDockMorphStateTsx30() {
    const drawerWidth = _undefined.get().drawerWidth;
    const value = _undefined2.get();
    const value2 = _undefined3.get();
    const diff = drawerWidth - value2;
    let num = 0;
    if (value > 0) {
      num = 0;
      if (value2 > 0) {
        num = 0;
        if (diff > 0) {
          num = value * _undefined4((drawerWidth - _undefined5.get()) / diff, 0, 1);
        }
      }
    }
    return num;
  }
  const items61 = [tmp188, tmp189, tmp190, tmp191, tmp192];
  useVoicePanelDockMorphStateTsx30.__closure = items61;
  useVoicePanelDockMorphStateTsx30.__workletHash = 16698708043823;
  useVoicePanelDockMorphStateTsx30.__initData = tmp187;
  const obj2 = { beginDockEntry: callback, committedMode: sharedValue1, dockContentSwap: sharedValue8, dockEntryProgress: sharedValue4, dockHeight: derivedValue, dockJoinMorphOrigin: sharedValue7, dockMinimizeProgress: derivedValue41, dockPressProgress: derivedValue5, dockPressed: sharedValue5, dockRestLeft: derivedValue9, dockRestWidth: derivedValue10, dockSlotWidth: sharedValue11, dockSheetLeft: useDerivedValue6(useVoicePanelDockMorphStateTsx30), dockSheetWidth: sharedValue12, dockTouched: sharedValue9, isDockInLayout: derivedValue51, isDockSlotEmpty: sharedValue10, handleDockSheetLayout: callback1, dockActivityHideProgress: derivedValue31, isDockConnected: derivedValue1, isDockExpanding: derivedValue3, isHeldElsewhere, isRemoteDrawer, isRemoteDrawerShown: derivedValue7, dockRowInset: derivedValue8, heldSheetTop, sheetExitProgress: derivedValue21, sheetMorphOrigin: derivedValue6 };
  return obj2;
};
