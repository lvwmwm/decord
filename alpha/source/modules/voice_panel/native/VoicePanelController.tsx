// Module ID: 20241
// Function ID: 20242
// Name: VoicePanelController
// Dependencies: [32, 19, 17, 5311, 5161, 5499, 5216, 9020, 14478, 10022, 502, 5162, 2138, 5242, 5515, 5214, 5511, 8077, 11767, 11765, 1071, 5503, 5513, 11768, 21, 20242, 1660, 10031, 1713, 1088, 504, 20243, 13538, 6022, 1114, 9403, 15950, 20244, 5671, 10047, 20245, 1501, 1635, 20249, 11775, 11793, 20250, 11769, 11771, 12, 1272, 1109, 1266, 11799, 13153, 6068, 1259, 11727, 2152, 9059, 10012, 20207, 5370, 20252, 5874, 5896, 5690, 7478, 20253, 20254, 11794, 5232, 20255, 20256, 20261, 20262, 20209, 11777, 11766, 13946, 18931, 2]
// Exports: default

// Module 20241 (VoicePanelController)
import react_native from "react-native" /* 17 */;
import DurationsDefault from "Durations" /* 1088 */;
import embeddedActivityLocationUtils from "embeddedActivityLocationUtils" /* 5232 */;
import ActivityPanelConstants from "ActivityPanelConstants" /* 5503 */;
import CallConstants from "CallConstants" /* 5513 */;
import EmbeddedActivitiesActionCreators from "EmbeddedActivitiesActionCreators" /* 10047 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11768 */;
import VoicePanelPIPStateContext from "VoicePanelPIPStateContext" /* 11777 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5161 */;
import ChannelRTCStore from "ChannelRTCStore" /* 5499 */;
import ImpersonateStore from "ImpersonateStore" /* 5216 */;
import AppFreezeStore from "AppFreezeStore" /* 9020 */;
import SafeAreaDisabledStore from "SafeAreaDisabledStore" /* 14478 */;
import ChannelCallLifecycleStore from "ChannelCallLifecycleStore" /* 10022 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import MediaEngineStore from "MediaEngineStore" /* 2138 */;
import PermissionStore from "PermissionStore" /* 5242 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5515 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5214 */;
import VoiceStateStore from "VoiceStateStore" /* 5511 */;
import VoicePanelStore from "VoicePanelStore" /* 8077 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11767 */;
import VoicePanelControlsConstants from "VoicePanelControlsConstants" /* 11765 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import size_mod from "module_2" /* 2 */;

let constants2, dependencyMap, importDefault, set;

let closure_21;
let closure_22;
let closure_23;
let closure_24;
let closure_25;
let closure_26;
let closure_27;
let closure_28;
let closure_29;
let closure_33;
let closure_34;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const AppState = react_native.AppState;
({ VoicePanelModes: closure_21, getAnalyticsNameForVoicePanelMode: closure_22 } = VoicePanelConstants);
({ CONTROLS_HEIGHT: closure_23, CONTROLS_HEIGHT_PTT: closure_24, CONTROLS_HIDE_TIMEOUT: closure_25, VoicePanelControlsModes: closure_26 } = VoicePanelControlsConstants);
({ AnalyticEvents: closure_27, ComponentActions: closure_28, InputModes: closure_29 } = Constants);
const ActivityPanelModes = ActivityPanelConstants.ActivityPanelModes;
const isActivityParticipant = CallConstants.isActivityParticipant;
const MorphablePanelModes = MorphablePanelConstants.MorphablePanelModes;
({ jsx: closure_33, jsxs: closure_34 } = Fragment);
let closure_35 = { code: "(function VoicePanelControllerTsx1(){let[focused,mode,connected]=this.__closure;var _focused$get;return[(_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id,mode.get(),connected.get()];})" };
let closure_36 = { code: "(function VoicePanelControllerTsx2(props,previous){let[cheapWorkletArrayShallowEqual,scheduleOnRN,handleAnimatedReaction]=this.__closure;if(cheapWorkletArrayShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const[focusedParticipantId,voicePanelMode,connectedValue]=props;scheduleOnRN(handleAnimatedReaction,{focusedParticipantId:focusedParticipantId,voicePanelMode:voicePanelMode,connectedValue:connectedValue});})" };
const MINUTE = DurationsDefault.Millis.MINUTE;
let closure_38 = { code: "(function VoicePanelControllerTsx3(){let[focused,workletPipStateId]=this.__closure;var _focused$get;return[(_focused$get=focused.get())===null||_focused$get===void 0?void 0:_focused$get.id,workletPipStateId];})" };
let closure_39 = { code: "(function VoicePanelControllerTsx4(props,previous){let[cheapWorkletArrayShallowEqual,scheduleOnRN,handleStateUpdates]=this.__closure;if(cheapWorkletArrayShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const[focusedId,pipParticipantId]=props;scheduleOnRN(handleStateUpdates,{focusedId:focusedId,pipParticipantId:pipParticipantId});})" };
let closure_40 = { code: "(function VoicePanelControllerTsx5(value){let[isFocusedVideoZoomed]=this.__closure;isFocusedVideoZoomed.set(value);})" };
let closure_41 = { code: "(function VoicePanelControllerTsx6(){let[mode,workletVoicePanelModesPanel,workletMorphablePanelModesPanel,workletVoicePanelModesPip,workletMorphablePanelModesPip,workletMorphablePanelModesUndefined]=this.__closure;switch(mode.get()){case workletVoicePanelModesPanel:{return workletMorphablePanelModesPanel;}case workletVoicePanelModesPip:{return workletMorphablePanelModesPip;}default:{return workletMorphablePanelModesUndefined;}}})" };
let closure_42 = { code: "(function VoicePanelControllerTsx7(){let[controlsSpecs,workletVoicePanelControlsModesFloatingDefault,scheduleOnRN,_queueHideControls]=this.__closure;const specs=controlsSpecs.get();if(specs.locked)return;if(specs.mode!==workletVoicePanelControlsModesFloatingDefault)return;scheduleOnRN(_queueHideControls);})" };
let closure_43 = { code: "(function VoicePanelControllerTsx8(){let[mode]=this.__closure;return mode.get();})" };
let closure_44 = { code: "(function VoicePanelControllerTsx9(value){let[workletVoicePanelModesPanel,scheduleOnRN,_queueHideControls,_clearHideControlsQueue]=this.__closure;if(value===workletVoicePanelModesPanel){scheduleOnRN(_queueHideControls);}else{scheduleOnRN(_clearHideControlsQueue);}})" };
let closure_45 = { code: "(function VoicePanelControllerTsx10(){let[connected]=this.__closure;return connected.get();})" };
let closure_46 = { code: "(function VoicePanelControllerTsx11(connected){let[updateSharedValueIfChanged,controlsSpecs,pushToTalk,CONTROLS_HEIGHT_PTT,CONTROLS_HEIGHT]=this.__closure;updateSharedValueIfChanged(controlsSpecs,{height:pushToTalk&&connected?CONTROLS_HEIGHT_PTT:CONTROLS_HEIGHT,pushToTalk:pushToTalk});})" };
let closure_47 = { code: "(function VoicePanelControllerTsx12({windowState:windowState,safeAreaState:safeAreaState,contentState:contentState}){let[isConnected,cheapWorkletShallowEqual,contentDimensions,windowDimensions,safeArea,scheduleOnRN,executeLayoutManagerEffect]=this.__closure;if(isConnected&&!cheapWorkletShallowEqual(contentDimensions.get(),contentState)){contentDimensions.set(contentState);}if(!cheapWorkletShallowEqual(windowDimensions.get(),windowState)){windowDimensions.set(windowState);}if(!cheapWorkletShallowEqual(safeArea.get(),safeAreaState)){safeArea.set(safeAreaState);}scheduleOnRN(executeLayoutManagerEffect);})" };
let closure_48 = { code: "(function VoicePanelControllerTsx13(){let[connected,mode,sharedTransitionState]=this.__closure;return[connected.get(),mode.get(),sharedTransitionState.get()];})" };
let closure_49 = { code: "(function VoicePanelControllerTsx14(props,previous){let[cheapWorkletArrayShallowEqual,workletTransitionStatesYeeted,workletVoicePanelModesDismissed,scheduleOnRN,setMode,workletVoicePanelModesPanel,workletVoicePanelModesPip,isDockEnabled]=this.__closure;if(cheapWorkletArrayShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const[isConnected,currentMode,currentTransitionState]=props;if(currentTransitionState===workletTransitionStatesYeeted){if(currentMode!==workletVoicePanelModesDismissed){scheduleOnRN(setMode,workletVoicePanelModesDismissed);}}else if(currentMode===workletVoicePanelModesDismissed){var _previous$;let previousMode=(_previous$=previous===null||previous===void 0?void 0:previous[1])!==null&&_previous$!==void 0?_previous$:workletVoicePanelModesPanel;switch(previousMode){case workletVoicePanelModesPanel:case workletVoicePanelModesPip:if(!isConnected){previousMode=workletVoicePanelModesPanel;}break;default:previousMode=workletVoicePanelModesPanel;}scheduleOnRN(setMode,previousMode);}else if(!isDockEnabled&&!isConnected&&(previous===null||previous===void 0?void 0:previous[0])===true&&currentMode===workletVoicePanelModesPip){scheduleOnRN(setMode,workletVoicePanelModesPanel);}})" };
let closure_50 = { code: "(function VoicePanelControllerTsx15(){let[mode,controlsSpecs]=this.__closure;return[mode.get(),controlsSpecs.get().mode];})" };
let closure_51 = { code: "(function VoicePanelControllerTsx16(props,previous){let[cheapWorkletArrayShallowEqual,workletVoicePanelControlsModesDrawer,workletVoicePanelModesPanel,scheduleOnRN,dismissKeyboard]=this.__closure;if(cheapWorkletArrayShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const[currentMode,currentControlsMode]=props;if(currentControlsMode!==workletVoicePanelControlsModesDrawer||currentMode!==workletVoicePanelModesPanel||(previous===null||previous===void 0?void 0:previous[0])!==workletVoicePanelModesPanel){scheduleOnRN(dismissKeyboard);}})" };
let closure_52 = { code: "(function VoicePanelControllerTsx17(){let[wrapperDimensions,preJoinContentSize,dockMorphState,controlsSpecs,safeArea]=this.__closure;const{drawerHeight:drawerHeight}=wrapperDimensions.get();const contentHeight=preJoinContentSize.get();if(!dockMorphState.isHeldElsewhere.get()||contentHeight<=0||drawerHeight<=0)return 0;return Math.max(drawerHeight-contentHeight-controlsSpecs.get().height-safeArea.get().bottom,0.2*drawerHeight);})" };
let closure_53 = { code: "(function VoicePanelControllerTsx18(top){let[heldSheetTop]=this.__closure;if(top!==heldSheetTop.get())heldSheetTop.set(top);})" };
let closure_54 = { code: "(function VoicePanelControllerTsx19(){let[dockHeight,dockActivityHideProgress]=this.__closure;return dockHeight.get()*(1-dockActivityHideProgress.get());})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelController.tsx");

export default function VoicePanelController(channelId) {
  let DISMISSED;
  let PANEL;
  let PANEL2;
  let PANEL3;
  let PANEL6;
  let PIP;
  let PIP2;
  let PIP3;
  let Provider2;
  let Provider3;
  let UNDEFINED;
  let beginDockEntry;
  let controlsSpecs;
  let dockActivityHideProgress;
  let dockHeight;
  let dockJoinMorphOrigin;
  let heldSheetTop2;
  let isConnected;
  let items;
  let items87;
  let obj16;
  let obj17;
  let obj7;
  let tmp101;
  let tmp102;
  let tmp103;
  let tmp104;
  let tmp105;
  let tmp106;
  let tmp112;
  let tmp113;
  let tmp114;
  let tmp115;
  let tmp116;
  let tmp117;
  let tmp120;
  let tmp121;
  let tmp164;
  let tmp165;
  let tmp166;
  let tmp169;
  let tmp170;
  let tmp171;
  let tmp172;
  let tmp173;
  let tmp174;
  let tmp182;
  let tmp183;
  let tmp184;
  let tmp185;
  let tmp188;
  let tmp189;
  let tmp190;
  let tmp191;
  let tmp192;
  let tmp193;
  let tmp194;
  let tmp195;
  let tmp196;
  let tmp20;
  let tmp200;
  let tmp201;
  let tmp202;
  let tmp206;
  let tmp215;
  let tmp216;
  let tmp217;
  let tmp220;
  let tmp221;
  let tmp222;
  let tmp223;
  let tmp229;
  let tmp230;
  let tmp231;
  let tmp232;
  let tmp235;
  let tmp236;
  let tmp237;
  let tmp238;
  let tmp267;
  let tmp35;
  let tmp36;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp51;
  let tmp52;
  let tmp72;
  let tmp73;
  let tmp74;
  let tmp75;
  let tmp76;
  let tmp81;
  let tmp82;
  let tmp85;
  let tmp86;
  let tmp87;
  let tmp88;
  let tmp89;
  let tmp95;
  let tmp96;
  let tmpResult48;
  let transitionCleanUp;
  let transitionState;
  channelId = channelId.channelId;
  const guildId = channelId.guildId;
  ({ transitionState, transitionCleanUp } = channelId);
  let streamOutputSinkStack;
  let first1;
  let first2;
  let type;
  let sharedValue;
  let sharedValue13;
  let sharedValue5;
  let sharedValue6;
  let sharedValue1;
  let sharedValue7;
  let sharedValue21;
  let sharedValue4;
  let sharedValue2;
  let sharedValue3;
  let sharedValue8;
  let callback;
  let sharedValue10;
  let derivedValue;
  let first4;
  let closure_24;
  let callback3;
  constants2 = undefined;
  let callback5;
  let callback4;
  let callback6;
  let setControlsMode;
  let first6;
  let callback7;
  let dismissPanel;
  let callback8;
  let stateFromStores2;
  let pipAvoidanceSpecs;
  let sharedValue15;
  let callback13;
  let dismissToPIPGestureRef;
  let dockPTTPortalHostName;
  let dockPTTMeasureHostRef;
  let tmp = channelId;
  let tmp2 = streamOutputSinkStack;
  const children = channelId.children;
  let obj = channelId(streamOutputSinkStack[30]);
  let tmp3 = sharedValue4;
  let items1 = [sharedValue4];
  const stateFromStores = obj.useStateFromStores(items1, () => sharedValue4.getMode() === callback6.PUSH_TO_TALK);
  let obj2 = first2;
  let tmp5 = first1;
  streamOutputSinkStack = first1(first2.useState(() => {
    const tmp = guildId(first[68]);
    const tmp2 = new tmp(sharedValue4.getMediaEngine());
    return tmp2;
  }), 1)[0];
  const items2 = [streamOutputSinkStack];
  const effect = first2.useEffect(() => () => streamOutputSinkStack.cleanUp(), items2);
  let tmp8 = guildId;
  const tmp9 = guildId(streamOutputSinkStack[69])(channelId, guildId);
  ({ items, isConnected } = tmp9);
  first1 = undefined;
  first1 = first1(first2.useState(() => {
    set = new Set();
    return set;
  }), 1)[0];
  const items3 = [isConnected, items, first1];
  const effect1 = first2.useEffect(() => {
    const tmp = isConnected;
    if (tmp) {
      let obj = items(first1[67]);
      let closure_0 = obj.runAfterInteractions(() => {
        set.clear();
        for (const item10008 of closure_0) {
          let addResult = set.add(item10008.id);
          continue;
        }
      }, 100);
      return () => {
        const obj = closure_0;
        if (closure_0 != null) {
          obj.cancel();
        }
      };
    } else {
      let tmp2 = first1;
      first1.clear();
    }
  }, items3);
  const useState = first2.useState;
  let obj3 = channelId(streamOutputSinkStack[70]);
  first2 = first1(useState(obj3.useIsMobileRTCV2Enabled("VoicePanelController")), 1)[0];
  const items4 = [channelId, first2];
  const layoutEffect = first2.useLayoutEffect(() => {
    const tmp = first2;
    if (tmp) {
      let state = VoicePanelStore.getState();
      const result = state.setChannelPanelWithDock(channelId, true);
      return () => {
        const state = sharedValue9.getState();
        return state.setChannelPanelWithDock(channelId, false);
      };
    }
  }, items4);
  size = undefined;
  let rect;
  let sharedValue9;
  let isHeldElsewhere;
  let sharedValue11;
  let first5;
  let channel = sharedValue21.getChannel(channelId);
  let flag;
  const tmp14 = sharedValue21;
  if (channel != null) {
    flag = channel.isDM();
  }
  if (flag == null) {
    flag = false;
  }
  type = undefined;
  if (channel != null) {
    type = channel.type;
  }
  const tmpResult = tmp(tmp2[26]);
  sharedValue = tmpResult.useSharedValue(isConnected);
  const first3 = tmp5(obj2.useState(() => {
    let tmp2 = first2;
    if (tmp2) {
      if (!tmp) {
        let tmp6;
        let PIP;
        const voicePanelsPIP = sharedValue9.getState().voicePanelsPIP;
        if (!voicePanelsPIP.has(tmp3)) {
          tmp6 = sharedValue10;
          PIP = sharedValue10.PANEL;
        }
        tmp2 = PIP === tmp6.PIP;
      }
      PIP = sharedValue10.PIP;
      tmp6 = sharedValue10;
    }
    return tmp2;
  }), 1)[0];
  const useSharedValue = tmp(tmp2[26]).useSharedValue;
  tmp(tmp2[26]);
  if (first3) {
    PANEL = tmp19.PIP;
    tmp20 = tmp19;
  } else {
    PANEL = tmp19.PANEL;
    tmp20 = tmp19;
  }
  sharedValue1 = useSharedValue(PANEL);
  const tmpResult42 = tmp(tmp2[41]);
  size = tmpResult42.getWindowDimensions();
  const size1 = { width: size.width, height: size.height, landscape: size.width > size.height };
  const tmpResult43 = tmp(tmp2[26]);
  sharedValue2 = tmpResult43.useSharedValue(size1);
  const tmpResult44 = tmp(tmp2[42]);
  rect = tmpResult44.getSafeAreaInsets();
  let obj4 = {};
  const useSharedValue2 = tmp(tmp2[26]).useSharedValue;
  tmp(tmp2[26]);
  let merged = Object.assign(rect);
  sharedValue21 = useSharedValue2(obj4);
  const obj5 = { windowWidth: size.width, connected: isConnected, safeAreaLeft: rect.left, safeAreaRight: rect.right };
  const tmpResult46 = tmp(tmp2[43]);
  const maxPanelWidth = tmpResult46.getMaxPanelWidth(obj5);
  const useSharedValue3 = tmp(tmp2[26]).useSharedValue;
  tmp(tmp2[26]);
  if (first3) {
    let obj6 = { drawerHeight: null, drawerWidth: null, drawerX: 0, drawerY: 0, pipX: -1, pipY: -1, animated: false, mode: tmp20.PIP };
    ({ height: obj15.drawerHeight, width: obj15.drawerWidth } = size);
    obj7 = obj6;
  } else {
    obj7 = { drawerHeight: size.height, drawerWidth: maxPanelWidth, drawerX: tmpResult48.getPanelX(size.width, maxPanelWidth), drawerY: size.height, pipX: -1, pipY: -1, animated: true, mode: tmp20.PANEL };
    tmpResult48 = tmp(tmp2[43]);
  }
  sharedValue3 = useSharedValue3(obj7);
  const tmpResult49 = tmp(tmp2[26]);
  sharedValue4 = tmpResult49.useSharedValue(0);
  const tmpResult50 = tmp(tmp2[26]);
  sharedValue5 = tmpResult50.useSharedValue(false);
  const tmpResult51 = tmp(tmp2[26]);
  sharedValue6 = tmpResult51.useSharedValue(null);
  const tmpResult52 = tmp(tmp2[26]);
  sharedValue7 = tmpResult52.useSharedValue(0);
  first4 = tmp5(obj2.useState(() => {
    const tmp = new guildId(first[44])();
    return tmp;
  }), 1)[0];
  const tmpResult53 = tmp(tmp2[26]);
  sharedValue8 = tmpResult53.useSharedValue(false);
  const items5 = [dockPTTPortalHostName, sharedValue8];
  let c0;
  [tmp35, tmp36] = items5;
  class VoicePanelControllerTsx5 {
    constructor(arg0) {
      const result = _undefined.set(arg0);
    }
  }
  const items6 = [tmp36];
  VoicePanelControllerTsx5.__closure = items6;
  VoicePanelControllerTsx5.__workletHash = 1592214518983;
  VoicePanelControllerTsx5.__initData = tmp35;
  const items7 = [sharedValue8];
  callback = obj2.useCallback(VoicePanelControllerTsx5, items7);
  const tmpResult54 = tmp(tmp2[26]);
  sharedValue9 = tmpResult54.useSharedValue(sharedValue.useReducedMotion);
  const items8 = [sharedValue9];
  const effect2 = obj2.useEffect(() => {
    function onChange() {
      const result = sharedValue9.set(rect.useReducedMotion);
    }
    let result = rect.addReactChangeListener(onChange);
    return () => {
      const result = sharedValue.removeReactChangeListener(onChange);
    };
  }, items8);
  const tmpResult55 = tmp(tmp2[26]);
  sharedValue10 = tmpResult55.useSharedValue({ gestureActive: false, x: 0, y: 0 });
  const tmpResult56 = tmp(tmp2[45]);
  isHeldElsewhere = tmpResult56.useIsHeldElsewhere(channelId);
  const tmpResult57 = tmp(tmp2[26]);
  sharedValue11 = tmpResult57.useSharedValue(isHeldElsewhere);
  const items9 = [sharedValue11, isHeldElsewhere];
  const layoutEffect1 = obj2.useLayoutEffect(() => {
    const result = sharedValue11.set(isHeldElsewhere);
  }, items9);
  const tmpResult58 = tmp(tmp2[26]);
  const sharedValue12 = tmpResult58.useSharedValue(0);
  const tmp45 = tmp8(tmp2[46])({ isDockEnabled: first2, mountsMinimized: first3, mode: sharedValue1, connected: sharedValue, isHeldElsewhere: sharedValue11, heldSheetTop: sharedValue12, safeArea: sharedValue21, wrapperOffset: sharedValue10, wrapperDimensions: sharedValue3 });
  ({ PANEL: PANEL2, PIP } = tmp20);
  ({ PANEL: PANEL3, PIP: PIP2, UNDEFINED } = callback7);
  const items10 = [dockPTTMeasureHostRef, sharedValue1, PANEL2, PANEL3, PIP, PIP2, UNDEFINED];
  c0 = undefined;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp46, tmp47, tmp48, tmp49, tmp50, tmp51, tmp52] = items10;
  const tmpResult59 = tmp(tmp2[26]);
  class VoicePanelControllerTsx6 {
    constructor() {
      const value = _undefined.get();
      if (c1 === value) {
        return c2;
      } else if (c3 === value) {
        return c4;
      } else {
        return c5;
      }
    }
  }
  const items11 = [tmp47, tmp48, tmp49, tmp50, tmp51, tmp52];
  VoicePanelControllerTsx6.__closure = items11;
  VoicePanelControllerTsx6.__workletHash = 4241355294740;
  VoicePanelControllerTsx6.__initData = tmp46;
  derivedValue = tmpResult59.useDerivedValue(VoicePanelControllerTsx6);
  first5 = tmp5(obj2.useState(() => {
    const obj = new guildId(first[47])(channelId);
    obj.updateItems(items);
    const obj2 = { windowWidth: size.width, windowHeight: size.height, safeAreaLeft: rect.left, safeAreaRight: rect.right, safeAreaTop: rect.top, safeAreaBottom: rect.bottom, controlBarSize: stateFromStores ? closure_24 : first4 };
    obj.updateProps(obj2);
    return obj;
  }), 1)[0];
  const items12 = [first5];
  const layoutEffect2 = obj2.useLayoutEffect(() => () => first5.cleanUp(), items12);
  const tmpResult60 = tmp(tmp2[26]);
  sharedValue13 = tmpResult60.useSharedValue(first5.getContentDimensions());
  closure_24 = tmp45;
  _slicedToArray = undefined;
  react = undefined;
  let callback1;
  let callback2;
  let cancelControlsDebounce;
  setControlsMode = undefined;
  let closure_9;
  tmp(tmp2[26]);
  const obj8 = { mode: constants2.FLOATING_DEFAULT, locked: false, height: null, pushToTalk: null };
  if (stateFromStores) {
    let tmp59;
    if (isConnected) {
      tmp59 = closure_24;
    }
    obj8.height = tmp59;
    obj8.pushToTalk = stateFromStores;
    const tmp57Result = tmp57(obj8);
    _slicedToArray = tmp57Result;
    let num = -1;
    react = obj2.useRef(-1);
    callback1 = obj2.useCallback(() => {
      if (-1 !== ref.current) {
        const _clearTimeout = clearTimeout;
        clearTimeout(ref.current);
        ref.current = -1;
      }
    }, []);
    const items13 = [tmp57Result, callback1, sharedValue1];
    callback2 = obj2.useCallback(() => {
      let tmp2;
      callback1();
      if (-1 === ref.current) {
        const _setTimeout = setTimeout;
        tmp2.current = setTimeout(() => {
          callback1();
          if (sharedValue1.get() === constants.PANEL) {
            let locked = closure_1_3.get().mode !== constants2.FLOATING_DEFAULT;
            const tmp2 = constants2;
            if (!locked) {
              locked = obj.get().locked;
            }
            if (!locked) {
              const obj2 = { mode: tmp2.HIDDEN };
              isConnected(stateFromStores[48])(closure_1_3, obj2);
            }
          }
        }, callback3);
      }
    }, items13);
    const items14 = [tmp57Result, callback2];
    const memo = obj2.useMemo(() => {
      let obj = isConnected(stateFromStores[49]);
      let closure_0 = obj.debounce(function _setControlsMode(mode, returnMode) {
        const obj = { mode, returnMode };
        isConnected(stateFromStores[48])(closure_1_3, obj);
        callback2();
      }, 200);
      let obj2 = {
        cancelControlsDebounce() {
          return closure_0.cancel();
        },
        setControlsMode(returnMode) {
          let debounce;
          let mode;
          ({ mode, debounce } = returnMode);
          if (debounce === undefined) {
            debounce = false;
          }
          let FLOATING_DEFAULT = returnMode.returnMode;
          if (FLOATING_DEFAULT === undefined) {
            FLOATING_DEFAULT = constants.FLOATING_DEFAULT;
          }
          if (debounce) {
            closure_0(mode, FLOATING_DEFAULT);
          } else {
            closure_0.cancel();
            const obj2 = { mode, returnMode: FLOATING_DEFAULT };
            guildId(first[48])(closure_3, obj2);
            callback2();
          }
        }
      };
      return obj2;
    }, items14);
    cancelControlsDebounce = memo.cancelControlsDebounce;
    setControlsMode = memo.setControlsMode;
    const _Set = Set;
    const self = this;
    const self2 = this;
    const useRef = obj2.useRef;
    set = new Set();
    closure_9 = useRef(set);
    const items15 = [tmp57Result, callback2, callback1];
    const items16 = [setControlsMode];
    callback3 = obj2.useCallback((arg0) => {
      let v4Result = arg0;
      if (arg0 == null) {
        let tmp2 = sharedValue1;
        let obj = sharedValue1(stateFromStores[50]);
        v4Result = obj.v4();
      }
      sharedValue1 = v4Result;
      return {
        lock(FLOATING_DEFAULT) {
          const current = ref.current;
          const tmp2 = v4Result;
          if (!current.has(v4Result)) {
            callback1();
            const current2 = tmp.current;
            current2.add(tmp2);
            const obj = { locked: ref.current.size > 0 };
            if (null != FLOATING_DEFAULT) {
              obj.mode = FLOATING_DEFAULT;
            }
            guildId(first[48])(closure_3, obj);
          }
        },
        unlock(mode) {
          const current = ref.current;
          const tmp2 = v4Result;
          if (current.has(v4Result)) {
            const current2 = tmp.current;
            current2.delete(tmp2);
            const obj = { locked: ref.current.size > 0 };
            if (null != mode) {
              obj.mode = mode;
            }
            guildId(first[48])(closure_3, obj);
            callback2();
          }
        }
      };
    }, items15);
    const items17 = [setControlsMode, tmp57Result];
    callback4 = obj2.useCallback(() => {
      let obj = arg0;
      if (arg0 === undefined) {
        obj = { debounce: false };
      }
      const obj2 = { mode: constants2.HIDDEN, debounce: obj.debounce };
      setControlsMode(obj2);
    }, items16);
    callback5 = obj2.useCallback(() => {
      let obj = arg0;
      if (arg0 === undefined) {
        obj = {};
      }
      let debounce = obj.debounce;
      if (debounce === undefined) {
        debounce = false;
      }
      let mode = closure_3.get().returnMode;
      const tmp = setControlsMode;
      if (mode == null) {
        mode = constants2.FLOATING_DEFAULT;
      }
      return tmp({ mode, debounce });
    }, items17);
    let FLOATING_DEFAULT = tmp58.FLOATING_DEFAULT;
    const items18 = [closure_42, tmp57Result, FLOATING_DEFAULT, , ];
    const useCallback = obj2.useCallback;
    items18[3] = tmp(tmp2[28]).scheduleOnRN;
    items18[4] = callback2;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp72, tmp73, tmp74, tmp75, tmp76] = items18;
    class VoicePanelControllerTsx7 {
      constructor() {
        const value = _undefined.get();
        if (!value.locked) {
          if (value.mode === c1) {
            _undefined2(c3);
          }
        }
      }
    }
    const items19 = [tmp73, tmp74, tmp75, tmp76];
    VoicePanelControllerTsx7.__closure = items19;
    VoicePanelControllerTsx7.__workletHash = 6743849587297;
    VoicePanelControllerTsx7.__initData = tmp72;
    const items20 = [tmp57Result, callback2, FLOATING_DEFAULT];
    callback6 = useCallback(VoicePanelControllerTsx7, items20);
    const PANEL4 = tmp20.PANEL;
    const items21 = [closure_43, sharedValue1];
    c0 = undefined;
    [tmp81, tmp82] = items21;
    const tmpResult62 = tmp(tmp2[26]);
    class VoicePanelControllerTsx8 {
      constructor() {
        return _undefined.get();
      }
    }
    const items22 = [tmp82];
    VoicePanelControllerTsx8.__closure = items22;
    VoicePanelControllerTsx8.__workletHash = 6699398210324;
    VoicePanelControllerTsx8.__initData = tmp81;
    const items23 = [closure_44, PANEL4, , , ];
    const useAnimatedReaction = tmpResult62.useAnimatedReaction;
    items23[2] = tmp(tmp2[28]).scheduleOnRN;
    items23[3] = callback2;
    items23[4] = callback1;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    [tmp85, tmp86, tmp87, tmp88, tmp89] = items23;
    class VoicePanelControllerTsx9 {
      constructor(arg0) {
        _undefined(arg0 === c0 ? c2 : c3);
      }
    }
    const items24 = [tmp86, tmp87, tmp88, tmp89];
    VoicePanelControllerTsx9.__closure = items24;
    VoicePanelControllerTsx9.__workletHash = 10101856584165;
    VoicePanelControllerTsx9.__initData = tmp85;
    const animatedReaction = useAnimatedReaction(VoicePanelControllerTsx8, VoicePanelControllerTsx9);
    const items25 = [stateFromStores, tmp57Result, isConnected];
    const layoutEffect3 = obj2.useLayoutEffect(() => {
      if (stateFromStores) {
        let tmp5;
        const tmp4 = isConnected;
        if (tmp4) {
          tmp5 = closure_24;
        }
        const obj = { height: tmp5, pushToTalk: tmp3 };
        tmp(tmp2, obj);
      }
      tmp5 = first4;
    }, items25);
    const items26 = [closure_45, sharedValue];
    c0 = undefined;
    [tmp95, tmp96] = items26;
    const tmpResult63 = tmp(tmp2[26]);
    class VoicePanelControllerTsx10 {
      constructor() {
        return _undefined.get();
      }
    }
    const items27 = [tmp96];
    VoicePanelControllerTsx10.__closure = items27;
    VoicePanelControllerTsx10.__workletHash = 739056177037;
    VoicePanelControllerTsx10.__initData = tmp95;
    const items28 = [closure_46, , , , , ];
    const useAnimatedReaction2 = tmpResult63.useAnimatedReaction;
    items28[1] = tmp8(tmp2[48]);
    items28[2] = tmp57Result;
    items28[3] = stateFromStores;
    items28[4] = closure_24;
    let tmp99 = first4;
    items28[5] = first4;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp101, tmp102, tmp103, tmp104, tmp105, tmp106] = items28;
    class VoicePanelControllerTsx11 {
      constructor(arg0) {
        if (c2) {
          let tmp5;
          const tmp4 = arg0;
          if (tmp4) {
            tmp5 = c3;
          }
          const obj = { height: tmp5, pushToTalk: tmp3 };
          tmp(tmp2, obj);
        }
        tmp5 = c4;
      }
    }
    const items29 = [tmp102, tmp103, tmp104, tmp105, tmp106];
    VoicePanelControllerTsx11.__closure = items29;
    VoicePanelControllerTsx11.__workletHash = 17384584861986;
    VoicePanelControllerTsx11.__initData = tmp101;
    const animatedReaction2 = useAnimatedReaction2(VoicePanelControllerTsx10, VoicePanelControllerTsx11);
    const items30 = [, ];
    const tmp98 = closure_24;
    class VoicePanelControllerTsx5 {
      constructor(arg0) {
        const result = _undefined.set(arg0);
      }
    }
    items30[1] = callback1;
    const layoutEffect4 = obj2.useLayoutEffect(() => () => {
      cancelControlsDebounce();
      callback1();
    }, items30);
    const items31 = [setControlsMode];
    const effect3 = obj2.useEffect(() => {
      function closeTiV() {
        const obj = { mode: constants2.FLOATING_DEFAULT };
        setControlsMode(obj);
      }
      let ComponentDispatch = sharedValue1(stateFromStores[51]).ComponentDispatch;
      const subscription = ComponentDispatch.subscribe(constants3.VOICE_PANEL_TIV_CLOSE, closeTiV);
      return () => {
        const ComponentDispatch = channelId(first[51]).ComponentDispatch;
        ComponentDispatch.unsubscribe(callback4.VOICE_PANEL_TIV_CLOSE, closeTiV);
      };
    }, items31);
    constants2 = tmp57Result;
    const heldSheetTop = tmp45.heldSheetTop;
    const items32 = [closure_52, sharedValue3, sharedValue7, tmp45, tmp57Result, sharedValue21];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp112, tmp113, tmp114, tmp115, tmp116, tmp117] = items32;
    const tmpResult64 = tmp(tmp2[26]);
    class VoicePanelControllerTsx17 {
      constructor() {
        const drawerHeight = _undefined.get().drawerHeight;
        const value = _undefined2.get();
        const isHeldElsewhere = _undefined3.isHeldElsewhere;
        let num = 0;
        if (isHeldElsewhere.get()) {
          num = 0;
          if (value > 0) {
            num = 0;
            if (drawerHeight > 0) {
              const _Math = Math;
              const diff = drawerHeight - value;
              const diff1 = diff - _undefined4.get().height;
              num = max(diff1 - _undefined5.get().bottom, 0.2 * drawerHeight);
            }
          }
        }
        return num;
      }
    }
    const items33 = [tmp113, tmp114, tmp115, tmp116, tmp117];
    VoicePanelControllerTsx17.__closure = items33;
    VoicePanelControllerTsx17.__workletHash = 11328167554169;
    VoicePanelControllerTsx17.__initData = tmp112;
    const items34 = [closure_53, heldSheetTop];
    c0 = undefined;
    [tmp120, tmp121] = items34;
    class VoicePanelControllerTsx18 {
      constructor(arg0) {
        const obj = _undefined;
        if (arg0 !== _undefined.get()) {
          const result = obj.set(arg0);
        }
      }
    }
    const items35 = [tmp121];
    VoicePanelControllerTsx18.__closure = items35;
    VoicePanelControllerTsx18.__workletHash = 14058664561511;
    VoicePanelControllerTsx18.__initData = tmp120;
    const animatedReaction1 = tmpResult64.useAnimatedReaction(VoicePanelControllerTsx17, VoicePanelControllerTsx18);
    ({ beginDockEntry, dockJoinMorphOrigin, heldSheetTop: heldSheetTop2 } = tmp45);
    let closure_5 = tmp57Result;
    class VoicePanelControllerTsx6 {
      constructor() {
        const value = _undefined.get();
        if (c1 === value) {
          return c2;
        } else if (c3 === value) {
          return c4;
        } else {
          return c5;
        }
      }
    }
    const tmp5Result = tmp5(obj2.useState(() => {
      const tmp3 = first2;
      if (!tmp3) {
        let PIP;
        const voicePanelsPIP = sharedValue9.getState().voicePanelsPIP;
        if (!voicePanelsPIP.has(tmp)) {
          PIP = sharedValue10.PANEL;
        }
        return PIP;
      }
      PIP = sharedValue10.PIP;
    }), 2);
    first6 = tmp5Result[0];
    let closure_10 = tmp125;
    react = tmp125;
    closure_9 = obj2.useRef(isConnected);
    const items36 = [channelId, dockJoinMorphOrigin, heldSheetTop2, isConnected, first2, tmp5Result[1], sharedValue3];
    const layoutEffect5 = obj2.useLayoutEffect(() => {
      let drawerHeight;
      let drawerWidth;
      let drawerX;
      let drawerY;
      const tmp = isConnected;
      if (tmp) {
        const tmp3 = first2;
        if (tmp3) {
          if (!ref.current) {
            tmp4.current = true;
            if (null == sharedValue5.getSelectedParticipantId(channelId)) {
              const value = sharedValue3.get();
              ({ drawerX, drawerY, drawerWidth, drawerHeight } = value);
              const value2 = heldSheetTop2.get();
              size = { x: drawerX, y: drawerY + value2, width: drawerWidth, height: drawerHeight - value2 };
              const result = dockJoinMorphOrigin.set(size);
              closure_4(sharedValue10.PIP);
            }
          }
        }
      } else {
        ref.current = false;
      }
    }, items36);
    const items37 = [beginDockEntry, first3];
    const layoutEffect6 = obj2.useLayoutEffect(() => {
      const tmp = first3;
      if (tmp) {
        beginDockEntry();
      }
    }, items37);
    const items38 = [sharedValue1, first4];
    callback7 = obj2.useCallback((arg0) => {
      if (arg0 === sharedValue10.PANEL) {
        if (sharedValue1.get() === tmp.PIP) {
          const obj = channelId(first[65]);
          obj.dismissKeyboard();
          const cardThaw2 = sharedValue5.cardThaw;
        }
        closure_10(arg0);
      }
      const cardThaw = sharedValue5.cardThaw;
      cardThaw.cancel();
    }, items38);
    const layoutEffect7 = obj2.useLayoutEffect(() => {
      const result = sharedValue1.set(first6);
      if (transitionState !== channelId(first[62]).TransitionStates.YEETED) {
        const result1 = sharedValue.set(isConnected);
      }
    });
    const items39 = [channelId, sharedValue, sharedValue1, tmp57Result, setControlsMode, callback7];
    dismissPanel = obj2.useCallback(() => {
      if (closure_5.get().mode === constants2.DRAWER) {
        const obj2 = { mode: tmp.FLOATING_DEFAULT };
        setControlsMode(obj2);
        flag = true;
      } else {
        if (!sharedValue.get()) {
          const obj = channelId(first[45]);
          const tmp4 = channelId;
          if (null == obj.getDockedCall(channelId)) {
            const state = sharedValue9.getState();
            state.closeChannel(tmp4);
            flag = true;
          }
        }
        let flag2 = sharedValue1.get() === sharedValue10.PANEL;
        if (flag2) {
          callback7(tmp9.PIP);
          flag2 = true;
        }
        flag = flag2;
      }
      return flag;
    }, items39);
    const items40 = [sharedValue5];
    const tmpResult65 = tmp(tmp2[30]);
    const stateFromStores1 = tmpResult65.useStateFromStores(items40, () => sharedValue5.getSelectedParticipantId(channelId));
    const items41 = [guildId, channelId];
    callback8 = obj2.useCallback((id2) => {
      let result = null == id2;
      if (!result) {
        const obj = channelId(first[63]);
        result = obj.isVoicePanelParticipantFocusable(guildId, channelId, id2);
      }
      if (result) {
        const obj2 = guildId(first[64]);
        const participant = obj2.selectParticipant(channelId, id2);
      }
    }, items41);
    closure_5 = obj2.useRef(undefined);
    const getTargetDimensions = first5.getTargetDimensions;
    const targetDimensions = getTargetDimensions(stateFromStores1);
    const items42 = [sharedValue6, stateFromStores1, targetDimensions];
    const layoutEffect8 = obj2.useLayoutEffect(() => {
      let tmp2 = null;
      if (null != stateFromStores1) {
        const obj = { id: tmp };
        const merged = Object.assign(targetDimensions);
        tmp2 = obj;
      }
      const cheapWorkletShallowEqual = channelId(first[27]).cheapWorkletShallowEqual;
      channelId(first[27]);
      const current = ref.current;
      const tmp7 = tmp2;
      const tmp8 = ref;
      if (!cheapWorkletShallowEqual(tmp7, current)) {
        tmp8.current = tmp2;
        const result = sharedValue6.set(tmp2);
      }
    }, items42);
    const tmp136 = tmp8(tmp2[63])(guildId, channelId, stateFromStores1);
    let closure_7 = tmp136;
    const items43 = [stateFromStores1, tmp136, callback8];
    const effect4 = obj2.useEffect(() => {
      if (null != stateFromStores1) {
        const tmp = closure_7;
        if (!tmp) {
          callback8(null);
        }
      }
    }, items43);
    const items44 = [channelId, callback8];
    const effect5 = obj2.useEffect(() => () => {
      channel = channel.getChannel(voiceChannelId.getVoiceChannelId());
      let isGuildStageVoiceResult;
      const obj = voiceChannelId;
      if (channel != null) {
        isGuildStageVoiceResult = channel.isGuildStageVoice();
      }
      let tmp2 = true === isGuildStageVoiceResult;
      if (tmp2) {
        const obj3 = guildId(sharedValue6[57]);
        tmp2 = !obj3.isStageUnifiedCall(channel, "VoicePanelController");
      }
      if (tmp2) {
        tmp2 = obj.getVoiceChannelId() === channelId;
      }
      if (!tmp2) {
        callback8(null);
      }
    }, items44);
    const items45 = [sharedValue13];
    const tmpResult66 = tmp(tmp2[30]);
    stateFromStores2 = tmpResult66.useStateFromStores(items45, () => {
      const connectedActivityLocation = EmbeddedActivitiesStore.getConnectedActivityLocation();
      const obj = embeddedActivityLocationUtils;
      const embeddedActivityLocationChannelId = obj.getEmbeddedActivityLocationChannelId(connectedActivityLocation);
      let tmp4 = null != connectedActivityLocation;
      const activityPanelMode = EmbeddedActivitiesStore.getActivityPanelMode();
      if (tmp4) {
        tmp4 = embeddedActivityLocationChannelId !== channelId;
      }
      if (tmp4) {
        tmp4 = activityPanelMode === ActivityPanelModes.PANEL;
      }
      return tmp4;
    });
    const tmp141 = first2 && transitionState === tmp(tmp2[62]).TransitionStates.YEETED;
    const tmp5Result3 = tmp5(obj2.useState(() => {
      let height;
      let width;
      const obj = channelId(first[41]);
      const windowDimensions = obj.getWindowDimensions();
      ({ width, height } = windowDimensions);
      size = { width, height, landscape: width > height };
      return size;
    }), 2);
    const first7 = tmp5Result3[0];
    let closure_6 = tmp144;
    const useState2 = obj2.useState;
    const tmpResult67 = tmp(tmp2[42]);
    const tmp5Result4 = tmp5(useState2(tmpResult67.getSafeAreaInsets()), 2);
    const first8 = tmp5Result4[0];
    let closure_8 = tmp147;
    const tmpResult68 = tmp(tmp2[47]);
    const managerSubscription = tmpResult68.useManagerSubscription(first5);
    const obj9 = { timeout: -1, layoutKey: managerSubscription, connected: isConnected, windowState: first7, safeAreaState: first8, contentDimensions: { width: 0, height: 0 } };
    const ref = obj2.useRef(obj9);
    dependencyMap = tmp144;
    _slicedToArray = tmp147;
    const items46 = [ref, isConnected, tmp5Result3[1], tmp5Result4[1]];
    const layoutEffect9 = obj2.useLayoutEffect(() => {
      let tmp;
      if (ref.current.connected !== isConnected) {
        ref.current.connected = tmp;
        let tmp2 = closure_2;
        closure_2((safeAreaState) => {
          let height;
          let width;
          let windowState = safeAreaState;
          const obj = isConnected(closure_2[41]);
          const windowDimensions = obj.getWindowDimensions();
          ({ width, height } = windowDimensions);
          ref.current.windowState = { width, height, landscape: width > height };
          const obj2 = isConnected(closure_2[27]);
          const tmp2 = ref;
          if (!obj2.cheapWorkletShallowEqual(safeAreaState, ref.current.windowState)) {
            windowState = tmp2.current.windowState;
          }
          return windowState;
        });
        closure_3((safeAreaState) => {
          const current = ref.current;
          const obj = isConnected(closure_2[42]);
          current.safeAreaState = obj.getSafeAreaInsets();
          const obj2 = isConnected(closure_2[27]);
          const tmp = ref;
          if (!obj2.cheapWorkletShallowEqual(safeAreaState, ref.current.safeAreaState)) {
            safeAreaState = tmp.current.safeAreaState;
          }
          return safeAreaState;
        });
      }
    }, items46);
    const callback9 = obj2.useCallback(() => {
      clearTimeout(ref.current.timeout);
      ref.current.timeout = setTimeout(() => {
        clearTimeout(ref.current.timeout);
        let obj = sharedValue2(sharedValue13[52]);
        obj.batchUpdates(() => {
          let tmp = closure_1_6((current) => {
            let windowState = current;
            const obj = closure_2_0(closure_2_2[27]);
            const tmp = ref;
            if (!obj.cheapWorkletShallowEqual(ref.current.windowState, current)) {
              windowState = tmp.current.windowState;
            }
            return windowState;
          });
          closure_1_8((current) => {
            let safeAreaState = current;
            const obj = closure_2_0(closure_2_2[27]);
            const tmp = ref;
            if (!obj.cheapWorkletShallowEqual(ref.current.safeAreaState, current)) {
              safeAreaState = tmp.current.safeAreaState;
            }
            return safeAreaState;
          });
        });
      }, 60);
    }, []);
    const items47 = [callback9];
    const layoutEffect10 = obj2.useLayoutEffect(() => {
      let height;
      let width;
      let tmp = sharedValue21;
      let closure_0 = sharedValue21(sharedValue13[53])(function updateSafeAreas(current) {
        const obj = sharedValue2(sharedValue13[27]);
        const tmp = ref;
        if (!obj.cheapWorkletShallowEqual(ref.current.safeAreaState, current)) {
          current = tmp.current;
          const obj2 = {};
          const merged = Object.assign(current);
          current.safeAreaState = obj2;
          callback9();
        }
      });
      let obj = sharedValue2(sharedValue13[42]);
      const safeAreaInsets = obj.getSafeAreaInsets();
      let obj2 = sharedValue2(sharedValue13[27]);
      if (!obj2.cheapWorkletShallowEqual(ref.current.safeAreaState, safeAreaInsets)) {
        let obj3 = {};
        let current = tmp5.current;
        let merged = Object.assign(safeAreaInsets);
        current.safeAreaState = obj3;
        callback9();
      }
      function updateWindowDimensions() {
        let height;
        let width;
        let windowDimensions = arg0;
        if (arg0 === undefined) {
          const obj = sharedValue2(sharedValue13[41]);
          windowDimensions = obj.getWindowDimensions();
        }
        ({ width, height } = windowDimensions);
        size = { width, height, landscape: width > height };
        const obj3 = sharedValue2(sharedValue13[27]);
        const tmp4 = ref;
        if (!obj3.cheapWorkletShallowEqual(ref.current.windowState, size)) {
          tmp4.current.windowState = size;
          callback9();
        }
      }
      let closure_1 = tmp(tmp2[54])(updateWindowDimensions);
      const tmp3Result = sharedValue2(sharedValue13[41]);
      let windowDimensions = tmp3Result.getWindowDimensions();
      ({ width, height } = windowDimensions);
      size = { width, height, landscape: width > height };
      const tmp3Result2 = sharedValue2(sharedValue13[27]);
      if (!tmp3Result2.cheapWorkletShallowEqual(ref.current.windowState, size)) {
        ref.current.windowState = size;
        callback9();
      }
      return () => {
        closure_0();
        closure_1();
      };
    }, items47);
    const id1 = obj2.useId();
    const items48 = [isConnected, id1];
    const layoutEffect11 = obj2.useLayoutEffect(() => {
      let key;
      const tmp = isConnected;
      if (tmp) {
        let state = first5.getState();
        let obj = { key: id1, lockEnabled: true };
        let safeAreaDisableLock = state.requestSafeAreaDisableLock(obj);
        return () => {
          const state = callback9.getState();
          const obj = { key, lockEnabled: false };
          const safeAreaDisableLock = state.requestSafeAreaDisableLock(obj);
        };
      }
    }, items48);
    const tmp139 = sharedValue13;
    if (!tmp141) {
      first5.updateItems(items);
    }
    const obj10 = { windowWidth: null, windowHeight: null, safeAreaLeft: null, safeAreaRight: null, safeAreaTop: null, safeAreaBottom: null, controlBarSize: tmp99 };
    ({ width: obj36.windowWidth, height: obj36.windowHeight } = first7);
    ({ left: obj36.safeAreaLeft, right: obj36.safeAreaRight, top: obj36.safeAreaTop, bottom: obj36.safeAreaBottom } = first8);
    const updateProps = first5.updateProps;
    if (stateFromStores) {
      tmp99 = tmp98;
    }
    const updatePropsResult = updateProps(obj10);
    const items49 = [sharedValue13, updatePropsResult, managerSubscription, first5, sharedValue21, first8, sharedValue2, first7, isConnected];
    const layoutEffect12 = obj2.useLayoutEffect(() => {
      let tmp2;
      let tmp3;
      let tmp4;
      let tmp5;
      let tmp6;
      let tmp7;
      let tmp8;
      let tmp9;
      ref.current.layoutKey = managerSubscription;
      let tmp = channelId(first[28]);
      const items = [closure_2_47, isConnected, , , , , , ];
      const scheduleOnUI = tmp.scheduleOnUI;
      items[2] = channelId(first[27]).cheapWorkletShallowEqual;
      items[3] = sharedValue13;
      items[4] = sharedValue2;
      items[5] = sharedValue21;
      items[6] = channelId(first[28]).scheduleOnRN;
      items[7] = function executeLayoutManagerEffect() {
        return first5.handleLayoutEffect();
      };
      let c0;
      let c1;
      let c2;
      let c3;
      let c4;
      let c5;
      let c6;
      [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9] = items;
      class VoicePanelControllerTsx12 {
        constructor(arg0) {
          let contentState;
          let safeAreaState;
          let windowState;
          ({ windowState, safeAreaState, contentState } = arg0);
          const tmp = c0 && !_undefined(_undefined2.get(), contentState);
          if (tmp) {
            const result = _undefined2.set(contentState);
          }
          const obj = _undefined3;
          const tmp6 = _undefined;
          if (!_undefined(_undefined3.get(), windowState)) {
            const result1 = obj.set(windowState);
          }
          const obj2 = _undefined4;
          if (!tmp6(_undefined4.get(), safeAreaState)) {
            const result2 = obj2.set(safeAreaState);
          }
          _undefined5(c6);
        }
      }
      const items1 = [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9];
      VoicePanelControllerTsx12.__closure = items1;
      VoicePanelControllerTsx12.__workletHash = 2580994334793;
      VoicePanelControllerTsx12.__initData = tmp2;
      let obj = { windowState: first7, safeAreaState: first8, contentState: updatePropsResult };
      scheduleOnUI(VoicePanelControllerTsx12, obj);
    }, items49);
    const items50 = [first5];
    const effect6 = obj2.useEffect(() => {
      let c0;
      function checkDimensions() {
        let tmp = c3;
        if (!tmp) {
          let tmp3 = sharedValue13;
          let obj = sharedValue2(sharedValue13[41]);
          size = obj.getWindowDimensions();
          const width = size.width;
          const height = size.height;
          let window_height = height;
          let tmp4 = checkDimensions;
          const result = checkDimensions.checkDimensionsMismatch(width, height);
          const wasDirty = result;
          if (null != result) {
            const _setTimeout = setTimeout;
            window_height = setTimeout(() => {
              let height;
              const obj = channelId(first[41]);
              const windowDimensions = obj.getWindowDimensions();
              ({ width, height } = windowDimensions);
              let tmp4 = width === width;
              const tmp = first;
              const tmp3 = width;
              if (tmp4) {
                tmp4 = window_height === height;
              }
              if (tmp4) {
                if (null != first5.checkDimensionsMismatch(width, height)) {
                  c3 = true;
                  const obj4 = { layout_width: null, layout_height: null, window_width: tmp3, window_height, was_dirty: wasDirty.wasDirty };
                  ({ staleWidth: obj3.layout_width, staleHeight: obj3.layout_height } = wasDirty);
                  const obj2 = guildId(tmp[56]);
                  obj2.track(callback5.VOICE_PANEL_LAYOUT_DESYNC, obj4);
                  c1 = null;
                }
              }
            }, 250);
          }
        }
      }
      if (!sharedValue2(sharedValue13[55]).isStable) {
        let tmp = globalThis;
        let _setInterval = setInterval;
        let interval = setInterval(checkDimensions, 1000);
        let c1 = null;
        let tmp3 = first7;
        let closure_2 = first7.addEventListener("change", (event) => {
          let interval;
          if ("active" === event) {
            if (null == interval) {
              const _setInterval = setInterval;
              interval = setInterval(checkDimensions, 1000);
            }
          }
          if ("active" !== event) {
            const _clearInterval = clearInterval;
            clearInterval(interval);
            const _clearTimeout = clearTimeout;
            clearTimeout(c1);
            interval = null;
          }
        });
        let c3 = false;
        return () => {
          clearInterval(c0);
          clearTimeout(c1);
          closure_2.remove();
        };
      }
    }, items50);
    const layoutEffect13 = obj2.useLayoutEffect(() => () => clearTimeout(ref.current.timeout), []);
    const items51 = [first6, stateFromStores2];
    const layoutEffect14 = obj2.useLayoutEffect(() => {
      const tmp = first6 === sharedValue10.PANEL && stateFromStores2;
      if (tmp) {
        const obj = EmbeddedActivitiesActionCreators;
        const result = obj.updateActivityPanelMode(ActivityPanelModes.PIP);
      }
    }, items51);
    const DRAWER = tmp58.DRAWER;
    const PANEL5 = tmp20.PANEL;
    const items52 = [closure_50, sharedValue1, tmp57Result];
    c0 = undefined;
    c1 = undefined;
    [tmp164, tmp165, tmp166] = items52;
    const tmpResult69 = tmp(tmp2[26]);
    class VoicePanelControllerTsx15 {
      constructor() {
        const items = [_undefined.get(), _undefined2.get().mode];
        return items;
      }
    }
    const items53 = [tmp165, tmp166];
    VoicePanelControllerTsx15.__closure = items53;
    VoicePanelControllerTsx15.__workletHash = 14860349997978;
    VoicePanelControllerTsx15.__initData = tmp164;
    const items54 = [closure_51, , , , , ];
    const useAnimatedReaction3 = tmpResult69.useAnimatedReaction;
    items54[1] = tmp(tmp2[27]).cheapWorkletArrayShallowEqual;
    items54[2] = DRAWER;
    items54[3] = PANEL5;
    items54[4] = tmp(tmp2[28]).scheduleOnRN;
    items54[5] = tmp(tmp2[65]).dismissKeyboard;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    [tmp169, tmp170, tmp171, tmp172, tmp173, tmp174] = items54;
    class VoicePanelControllerTsx16 {
      constructor(arg0, arg1) {
        const tmp = c0;
        const tmp2 = arg1;
        if (!tmp(arg0, tmp2)) {
          let tmp7 = first1(arg0, 2)[1] === c1;
          first1(arg0, 2);
          if (tmp7) {
            tmp7 = tmp5 === c2;
          }
          if (tmp7) {
            let first;
            if (arg1 != null) {
              first = arg1[0];
            }
            tmp7 = first === c2;
          }
          if (!tmp7) {
            _undefined(c4);
          }
        }
      }
    }
    const items55 = [tmp170, tmp171, tmp172, tmp173, tmp174];
    VoicePanelControllerTsx16.__closure = items55;
    VoicePanelControllerTsx16.__workletHash = 4827135502251;
    VoicePanelControllerTsx16.__initData = tmp169;
    const animatedReaction3 = useAnimatedReaction3(VoicePanelControllerTsx15, VoicePanelControllerTsx16);
    const tmpResult70 = tmp(tmp2[26]);
    const sharedValue14 = tmpResult70.useSharedValue(transitionState);
    const items56 = [transitionState, sharedValue14, transitionCleanUp, channelId];
    const layoutEffect15 = obj2.useLayoutEffect(() => {
      const result = sharedValue14.set(transitionState);
      if (transitionState === channelId(first[62]).TransitionStates.YEETED) {
        state = flag.getState();
        const _HermesInternal = HermesInternal;
        const requestFreezeLock = state.requestFreezeLock;
        const obj = { lockEnabled: false, key: "voice-panel-freeze-" + channelId };
        const freezeLock = requestFreezeLock(obj);
        const _setTimeout = setTimeout;
        const timeout = setTimeout(transitionCleanUp, 500);
        return () => clearTimeout(closure_0);
      }
    }, items56);
    const items57 = [channelId];
    const layoutEffect16 = obj2.useLayoutEffect(() => () => {
      state = state.getState();
      const obj = { lockEnabled: false, key: "voice-panel-freeze-" + channelId };
      const freezeLock = state.requestFreezeLock(obj);
    }, items57);
    const YEETED = tmp(tmp2[62]).TransitionStates.YEETED;
    ({ DISMISSED, PANEL: PANEL6, PIP: PIP3 } = tmp20);
    const items58 = [closure_48, sharedValue, sharedValue1, sharedValue14];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp182, tmp183, tmp184, tmp185] = items58;
    const tmpResult71 = tmp(tmp2[26]);
    class VoicePanelControllerTsx13 {
      constructor() {
        const items = [_undefined.get(), _undefined2.get(), _undefined3.get()];
        return items;
      }
    }
    const items59 = [tmp183, tmp184, tmp185];
    VoicePanelControllerTsx13.__closure = items59;
    VoicePanelControllerTsx13.__workletHash = 15466493412616;
    VoicePanelControllerTsx13.__initData = tmp182;
    const items60 = [closure_49, , , , , , , , ];
    const useAnimatedReaction4 = tmpResult71.useAnimatedReaction;
    items60[1] = tmp(tmp2[27]).cheapWorkletArrayShallowEqual;
    items60[2] = YEETED;
    items60[3] = DISMISSED;
    items60[4] = tmp(tmp2[28]).scheduleOnRN;
    items60[5] = callback7;
    items60[6] = PANEL6;
    items60[7] = PIP3;
    items60[8] = first2;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    c3 = undefined;
    c4 = undefined;
    c5 = undefined;
    let c6;
    let c7;
    [tmp188, tmp189, tmp190, tmp191, tmp192, tmp193, tmp194, tmp195, tmp196] = items60;
    class VoicePanelControllerTsx14 {
      constructor(arg0, arg1) {
        let tmp5;
        let tmp6;
        const tmp = c0;
        const tmp2 = arg1;
        if (!tmp(arg0, tmp2)) {
          const tmp4 = first1(arg0, 3);
          [tmp5, tmp6] = tmp4;
          if (tmp4[2] === c1) {
            if (tmp6 !== c2) {
              _undefined(c4, tmp22);
            }
          } else if (tmp6 === c2) {
            let tmp18;
            let tmp15;
            if (arg1 != null) {
              tmp15 = arg1[1];
            }
            if (tmp15 == null) {
              tmp15 = c5;
            }
            if (c5 === tmp15) {
              tmp18 = tmp15;
              if (!tmp5) {
                tmp18 = tmp16;
              }
            } else {
              tmp18 = tmp16;
            }
            _undefined(c4, tmp18);
          } else {
            let tmp8 = c7 || tmp5;
            if (!tmp8) {
              let first;
              if (arg1 != null) {
                first = arg1[0];
              }
              tmp8 = true !== first;
            }
            if (!tmp8) {
              tmp8 = tmp6 !== c6;
            }
            if (!tmp8) {
              _undefined(c4, c5);
            }
          }
        }
      }
    }
    const items61 = [tmp189, tmp190, tmp191, tmp192, tmp193, tmp194, tmp195, tmp196];
    VoicePanelControllerTsx14.__closure = items61;
    VoicePanelControllerTsx14.__workletHash = 15852906942401;
    VoicePanelControllerTsx14.__initData = tmp188;
    const animatedReaction4 = useAnimatedReaction4(VoicePanelControllerTsx13, VoicePanelControllerTsx14);
    ({ dockHeight, dockActivityHideProgress } = tmp45);
    const items62 = [closure_54, dockHeight, dockActivityHideProgress];
    c0 = undefined;
    c1 = undefined;
    [tmp200, tmp201, tmp202] = items62;
    const tmpResult72 = tmp(tmp2[26]);
    class VoicePanelControllerTsx19 {
      constructor() {
        const value = _undefined.get();
        return value * (1 - _undefined2.get());
      }
    }
    const items63 = [tmp201, tmp202];
    VoicePanelControllerTsx19.__closure = items63;
    VoicePanelControllerTsx19.__workletHash = 13076690965030;
    VoicePanelControllerTsx19.__initData = tmp200;
    const derivedValue1 = tmpResult72.useDerivedValue(VoicePanelControllerTsx19);
    const obj11 = { mode: sharedValue1, controlsSpecs: tmp57Result, safeArea: sharedValue21, windowDimensions: sharedValue2, dockHeight: derivedValue1 };
    const tmp204 = tmp8(tmp2[72])(obj11);
    pipAvoidanceSpecs = tmp204;
    const obj12 = { channelId, connected: isConnected, focusedId: tmp206, layoutManager: first5, mode: first6, windowDimensions: sharedValue2, pipAvoidanceSpecs: tmp204, safeArea: sharedValue21 };
    const useControllerPIPState = tmp(tmp2[73]).useControllerPIPState;
    tmp(tmp2[73]);
    const controllerPIPState = useControllerPIPState(obj12);
    dependencyMap = obj2.useRef(null);
    const items64 = [first6, stateFromStores1, channelId];
    const layoutEffect17 = obj2.useLayoutEffect(() => {
      const rTCConnection = sharedValue3.getRTCConnection();
      let tmp = null != rTCConnection;
      const obj = sharedValue3;
      if (tmp) {
        tmp = obj.getChannelId() === channelId;
      }
      if (tmp) {
        const tmp3 = ref;
        if (ref.current !== sharedValue10.PIP) {
          if (first6 === sharedValue10.PIP) {
            rTCConnection.setPipOpen(true);
          }
        }
        const tmp7 = tmp3.current === tmp4.PIP && first6 !== tmp4.PIP;
        if (tmp7) {
          rTCConnection.setPipOpen(false);
        }
      }
    }, items64);
    const layoutEffect18 = obj2.useLayoutEffect(() => {
      ref.current = first6;
    });
    const items65 = [channelId];
    const callback10 = obj2.useCallback((arg0) => {
      let focusedId;
      let intl;
      let pipParticipantId;
      ({ focusedId, pipParticipantId } = arg0);
      const result = sharedValue1.shouldReactToSeriousThermalStateWhenActivityFocused();
      let tmp3 = null != focusedId;
      const result1 = sharedValue1.consumedRequestToRespondToSeriousThermalState();
      if (tmp3) {
        tmp3 = first6(sharedValue5.getParticipant(channelId, focusedId));
      }
      let participant;
      if (null != pipParticipantId) {
        participant = sharedValue5.getParticipant(channelId, pipParticipantId);
      }
      let streamId;
      if (participant != null) {
        streamId = participant.streamId;
      }
      let tmp11 = null != streamId;
      if (tmp11) {
        let selfVideo;
        if (participant != null) {
          const voiceState = participant.voiceState;
          if (voiceState != null) {
            selfVideo = voiceState.selfVideo;
          }
        }
        tmp11 = true === selfVideo;
      }
      if (tmp3) {
        if (result) {
          if (!result1) {
            const isVideoEnabledResult = sharedValue4.isVideoEnabled();
            const tmp15 = isVideoEnabledResult || tmp11;
            if (tmp15) {
              const obj = { text: intl.string(channelId(first[34]).t.O2IlPT), icon: channelId(first[36]).VideoSlashIcon };
              const open = guildId(first[33]).open;
              guildId(first[33]);
              intl = channelId(first[34]).intl;
              open("EMBEDDED_ACTIVITIES_VIDEO_DISABLED_FOR_THERMAL_STATE", obj);
              const obj2 = channelId(first[37]);
              const result2 = obj2.trackActivityThermalStateNoticeShown();
            }
            if (isVideoEnabledResult) {
              const obj3 = guildId(first[38]);
              obj3.setVideoEnabled(false);
            }
            const obj4 = channelId(first[39]);
            const result3 = obj4.consumeRequestToReactToSeriousThermalState();
          }
        }
      }
    }, items65);
    const items66 = [stateFromStores1, controllerPIPState, callback10, channelId];
    const effect7 = obj2.useEffect(() => {
      let id;
      const items = [sharedValue1, sharedValue5];
      const batchedStoreListener = new channelId(stateFromStores1[30]).BatchedStoreListener(items, () => {
        const obj = { focusedId: stateFromStores1, pipParticipantId: id.id };
        callback10(obj);
      });
      batchedStoreListener.attach("thermal-state-reactions-" + batchedStoreListener);
      return () => batchedStoreListener.detach();
    }, items66);
    let id = controllerPIPState.id;
    const items67 = [callback13, sharedValue6, id];
    c0 = undefined;
    c1 = undefined;
    [tmp215, tmp216, tmp217] = items67;
    tmp206 = stateFromStores1;
    const tmpResult74 = tmp(tmp2[26]);
    class VoicePanelControllerTsx3 {
      constructor() {
        const value = _undefined.get();
        let id;
        if (value != null) {
          id = value.id;
        }
        const items = [id, c1];
        return items;
      }
    }
    const items68 = [tmp216, tmp217];
    VoicePanelControllerTsx3.__closure = items68;
    VoicePanelControllerTsx3.__workletHash = 9944650826374;
    VoicePanelControllerTsx3.__initData = tmp215;
    const items69 = [dismissToPIPGestureRef, , , ];
    const useAnimatedReaction5 = tmpResult74.useAnimatedReaction;
    items69[1] = tmp(tmp2[27]).cheapWorkletArrayShallowEqual;
    items69[2] = tmp(tmp2[28]).scheduleOnRN;
    items69[3] = callback10;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp220, tmp221, tmp222, tmp223] = items69;
    class VoicePanelControllerTsx4 {
      constructor(arg0, arg1) {
        const tmp = arg1;
        const tmp2 = c0;
        if (!tmp2(arg0, tmp)) {
          const obj = { focusedId: null, pipParticipantId: null };
          [obj.focusedId, obj.pipParticipantId] = first1(arg0, 2);
          first1(arg0, 2);
          _undefined(c2, obj);
        }
      }
    }
    const items70 = [tmp221, tmp222, tmp223];
    VoicePanelControllerTsx4.__closure = items70;
    VoicePanelControllerTsx4.__workletHash = 13500285487054;
    VoicePanelControllerTsx4.__initData = tmp220;
    const animatedReaction5 = useAnimatedReaction5(VoicePanelControllerTsx3, VoicePanelControllerTsx4);
    const items71 = [channelId];
    const callback11 = obj2.useCallback((arg0) => {
      let connectedValue;
      let focusedParticipantId;
      ({ focusedParticipantId, connectedValue } = arg0);
      if (connectedValue) {
        connectedValue = tmp === sharedValue10.PANEL;
      }
      const tmp3 = null != focusedParticipantId && first6(sharedValue5.getParticipant(channelId, focusedParticipantId)) && connectedValue;
      const state = sharedValue9.getState();
      state.setIsActivityFocused(tmp3);
    }, items71);
    const items72 = [stateFromStores2, sharedValue6, sharedValue1, sharedValue];
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp229, tmp230, tmp231, tmp232] = items72;
    const tmpResult75 = tmp(tmp2[26]);
    class VoicePanelControllerTsx1 {
      constructor() {
        const value = _undefined.get();
        let id;
        if (value != null) {
          id = value.id;
        }
        const items = [id, _undefined2.get(), _undefined3.get()];
        return items;
      }
    }
    const items73 = [tmp230, tmp231, tmp232];
    VoicePanelControllerTsx1.__closure = items73;
    VoicePanelControllerTsx1.__workletHash = 7885006587204;
    VoicePanelControllerTsx1.__initData = tmp229;
    const items74 = [pipAvoidanceSpecs, , , ];
    const useAnimatedReaction6 = tmpResult75.useAnimatedReaction;
    items74[1] = tmp(tmp2[27]).cheapWorkletArrayShallowEqual;
    items74[2] = tmp(tmp2[28]).scheduleOnRN;
    items74[3] = callback11;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    [tmp235, tmp236, tmp237, tmp238] = items74;
    class VoicePanelControllerTsx2 {
      constructor(arg0, arg1) {
        const tmp = arg1;
        const tmp2 = c0;
        if (!tmp2(arg0, tmp)) {
          const obj = { focusedParticipantId: null, voicePanelMode: null, connectedValue: null };
          [obj.focusedParticipantId, obj.voicePanelMode, obj.connectedValue] = first1(arg0, 3);
          first1(arg0, 3);
          _undefined(c2, obj);
        }
      }
    }
    const items75 = [tmp236, tmp237, tmp238];
    VoicePanelControllerTsx2.__closure = items75;
    VoicePanelControllerTsx2.__workletHash = 229994875745;
    VoicePanelControllerTsx2.__initData = tmp235;
    const animatedReaction6 = useAnimatedReaction6(VoicePanelControllerTsx1, VoicePanelControllerTsx2);
    const items76 = [setControlsMode];
    const callback12 = obj2.useCallback(() => {
      const obj = { mode: constants.FLOATING_DEFAULT };
      setControlsMode(obj);
    }, items76);
    const obj13 = { onTransition: callback12 };
    tmp8(tmp2[25])(obj13);
    obj2.useRef(false);
    dependencyMap = obj2.useRef(0);
    const items77 = [tmp3, sharedValue3, tmp14, callback, sharedValue7, sharedValue2, sharedValue6];
    const tmpResult76 = tmp(tmp2[30]);
    const stateFromStores3 = tmpResult76.useStateFromStores(items77, () => {
      channelId = sharedValue3.getChannelId();
      let channel = null;
      if (null != channelId) {
        channel = sharedValue21.getChannel(channelId);
      }
      let speakingWhileMuted = sharedValue4.getSpeakingWhileMuted();
      const tmp4 = sharedValue4;
      if (speakingWhileMuted) {
        let voiceStateForChannel = null;
        const tmp7 = first;
        const tmp8 = guildId(first[31]);
        if (null != channel) {
          voiceStateForChannel = VoiceStateStore.getVoiceStateForChannel(channel.id);
        }
        const obj2 = { channel, AuthenticationStore: sharedValue7, VoiceStateStore, MediaEngineStore: tmp4, PermissionStore: sharedValue2, ImpersonateStore: sharedValue6 };
        const obj = channelId(tmp7[32]);
        speakingWhileMuted = tmp8(channel, voiceStateForChannel, obj.getMuteStates(obj2).suppress);
      }
      return speakingWhileMuted;
    });
    const items78 = [tmp3];
    const tmpResult77 = tmp(tmp2[30]);
    const stateFromStores4 = tmpResult77.useStateFromStores(items78, () => sharedValue4.isMute());
    const items79 = [sharedValue3];
    const items80 = [];
    const tmpResult78 = tmp(tmp2[30]);
    items80[0] = tmpResult78.useStateFromStores(items79, () => sharedValue3.getRTCConnectionId());
    const effect8 = obj2.useEffect(() => {
      ref2.current = performance.now();
      ref.current = false;
    }, items80);
    const items81 = [stateFromStores4];
    const effect9 = obj2.useEffect(() => {
      const tmp = stateFromStores4;
      if (tmp) {
        const _performance = performance;
        ref2.current = performance.now();
      } else {
        ref.current = false;
      }
    }, items81);
    const items82 = [stateFromStores3, callback5];
    const effect10 = obj2.useEffect(() => {
      let intl;
      const tmp = stateFromStores3 && !ref.current;
      if (tmp) {
        const _performance = performance;
        if (performance.now() - ref2.current >= sharedValue15) {
          ref.current = true;
          callback5();
          const obj = { text: intl.string(channelId(first[34]).t["29gnR4"]), icon: channelId(first[35]).MicrophoneSlashIcon, duration: 3 * guildId(first[29]).Millis.SECOND };
          const open = guildId(first[33]).open;
          guildId(first[33]);
          intl = channelId(first[34]).intl;
          open("SPEAKING_WHILE_MUTED", obj);
        }
      }
    }, items82);
    tmp8(tmp2[74])(channelId, sharedValue1, callback7, sharedValue);
    tmp8(tmp2[75])(first2, sharedValue1, callback7);
    tmp8(tmp2[76])();
    const items83 = [tmp139];
    const tmpResult79 = tmp(tmp2[30]);
    const stateFromStoresObject = tmpResult79.useStateFromStoresObject(items83, () => {
      let UNLOCKED;
      const currentEmbeddedActivity = sharedValue13.getCurrentEmbeddedActivity();
      let applicationId;
      const obj = sharedValue13;
      if (currentEmbeddedActivity != null) {
        applicationId = currentEmbeddedActivity.applicationId;
      }
      let compositeInstanceId;
      if (currentEmbeddedActivity != null) {
        compositeInstanceId = currentEmbeddedActivity.compositeInstanceId;
      }
      const obj2 = { applicationId, instanceId: compositeInstanceId, activityOrientationLockState: UNLOCKED };
      if (null != applicationId) {
        let UNLOCKED2 = obj.getOrientationLockStateForApp(applicationId);
        if (UNLOCKED2 == null) {
          UNLOCKED2 = channelId(first[58]).EmbeddedActivityOrientationLockState.UNLOCKED;
        }
        UNLOCKED = UNLOCKED2;
      } else {
        UNLOCKED = channelId(first[58]).EmbeddedActivityOrientationLockState.UNLOCKED;
      }
      return obj2;
    });
    let applicationId = stateFromStoresObject.applicationId;
    const activityOrientationLockState = stateFromStoresObject.activityOrientationLockState;
    const instanceId = stateFromStoresObject.instanceId;
    const items84 = [applicationId, isConnected, first6, activityOrientationLockState, stateFromStores1, stateFromStores2, instanceId];
    const layoutEffect19 = obj2.useLayoutEffect(() => {
      let tmp = stateFromStores2;
      if (!tmp) {
        const channel = sharedValue21.getChannel(sharedValue8.getVoiceChannelId());
        let isGuildStageVoiceResult;
        if (channel != null) {
          isGuildStageVoiceResult = channel.isGuildStageVoice();
        }
        let tmp6 = true === isGuildStageVoiceResult;
        if (tmp6) {
          const obj2 = channelId(first[57]);
          tmp6 = !obj2.isStageUnifiedCall(channel, "VoicePanelController");
        }
        tmp = tmp6;
      }
      if (!tmp) {
        if (first6 === sharedValue10.PANEL) {
          const tmp11 = isConnected;
          if (tmp11) {
            if (null != applicationId) {
              const obj = { applicationId: tmp15, instanceId };
              const obj4 = channelId(first[60]);
              if (stateFromStores1 === obj4.getEmbeddedActivityParticipantId(obj)) {
                guildId(first[61])(activityOrientationLockState);
              }
            }
            const obj6 = channelId(first[59]);
            obj6.unlockOrientation({ unlockAfterRotatingToPreviousLock: false });
          }
        }
        const obj3 = channelId(first[59]);
        const result = obj3.restoreDefaultOrientation();
      }
    }, items84);
    const layoutEffect20 = obj2.useLayoutEffect(() => {
      let voiceChannelId;
      return () => {
        channel = channel.getChannel(voiceChannelId.getVoiceChannelId());
        let isGuildStageVoiceResult;
        if (channel != null) {
          isGuildStageVoiceResult = channel.isGuildStageVoice();
        }
        let tmp2 = true === isGuildStageVoiceResult;
        if (tmp2) {
          const obj2 = channelId(streamOutputSinkStack[57]);
          tmp2 = !obj2.isStageUnifiedCall(channel, "VoicePanelController");
        }
        if (!tmp2) {
          const obj3 = channelId(streamOutputSinkStack[59]);
          const result = obj3.restoreDefaultOrientation();
        }
      };
    }, []);
    const items85 = [first6, channelId, isConnected, first2];
    const effect11 = obj2.useEffect(() => {
      let tmp2 = first6 !== sharedValue10.DISMISSED;
      const tmp = first6;
      if (tmp2) {
        tmp2 = isConnected;
      }
      if (tmp2) {
        const obj = { video_layout: derivedValue(tmp, first2) };
        const track = guildId(first[56]).track;
        const VIDEO_LAYOUT_TOGGLED = callback5.VIDEO_LAYOUT_TOGGLED;
        guildId(first[56]);
        const obj2 = channelId(first[66]);
        const merged = Object.assign(obj2.collectVoiceAnalyticsMetadata(channelId));
        track(VIDEO_LAYOUT_TOGGLED, obj);
      }
    }, items85);
    importDefault = obj2.useRef(-1);
    const tmpResult80 = tmp(tmp2[26]);
    sharedValue15 = tmpResult80.useSharedValue(null);
    const items86 = [sharedValue1, sharedValue15];
    callback13 = obj2.useCallback((arg0) => {
      if (sharedValue1.get() === sharedValue10.PANEL) {
        let result = sharedValue15.set(arg0);
        if (null != arg0) {
          const _clearTimeout = clearTimeout;
          clearTimeout(ref.current);
          const _setTimeout = setTimeout;
          ref.current = setTimeout(() => {
            const result = sharedValue15.set(null);
          }, channelId(first[40]).FLOATING_CTA_HIDE_TIMEOUT);
        }
      }
    }, items86);
    const layoutEffect21 = obj2.useLayoutEffect(() => () => clearTimeout(ref.current), []);
    dismissToPIPGestureRef = obj2.useRef(undefined);
    let _HermesInternal = HermesInternal;
    dockPTTPortalHostName = "voice-panel-dock-ptt-" + obj2.useId();
    dockPTTMeasureHostRef = obj2.useRef(null);
    const obj14 = {
      value: tmp5(obj2.useState(() => {
          const obj = { channelId, channelType: type, committedMode: closure_24.committedMode, connected: sharedValue, contentDimensions: sharedValue13, controlsSpecs, dismissPanel, dismissToPIPGestureRef, dockContentSwap: closure_24.dockContentSwap, dockRestLeft: closure_24.dockRestLeft, dockRestWidth: closure_24.dockRestWidth, dockSlotWidth: closure_24.dockSlotWidth, dockSheetWidth: closure_24.dockSheetWidth, dockSheetLeft: closure_24.dockSheetLeft, dockTouched: closure_24.dockTouched, isDockInLayout: closure_24.isDockInLayout, isDockSlotEmpty: closure_24.isDockSlotEmpty, dockEntryProgress: closure_24.dockEntryProgress, dockHeight: closure_24.dockHeight, dockJoinMorphOrigin: closure_24.dockJoinMorphOrigin, dockMinimizeProgress: closure_24.dockMinimizeProgress, dockPressProgress: closure_24.dockPressProgress, dockPressed: closure_24.dockPressed, dockPTTPortalHostName, dockPTTMeasureHostRef, dragScrolling: sharedValue5, focused: sharedValue6, generateStateLocker: callback3, guildId, handleDockSheetLayout: closure_24.handleDockSheetLayout, hideControls: callback4, isCall: flag, isDockConnected: closure_24.isDockConnected, isHeldElsewhere: closure_24.isHeldElsewhere, heldSheetTop: closure_24.heldSheetTop, sheetMorphOrigin: closure_24.sheetMorphOrigin, isDockEnabled: first2, isDockExpanding: closure_24.isDockExpanding, isFocusedVideoZoomed: sharedValue8, layoutManager: first5, mode: sharedValue1, morphablePanelMode: derivedValue, mountedCards: first1, pipAvoidanceSpecs, preJoinContentSize: sharedValue7, refreshIdleTimeout: callback6, safeArea: sharedValue21, scrollPosition: sharedValue4, setControlsMode, setFocused: callback8, setIsFocusedVideoZoomed, setMode: callback7, setShowFloatingCTA: callback13, sheetExitProgress: closure_24.sheetExitProgress, showControls: callback5, showFloatingCTA: sharedValue15, streamOutputSinkStack, usePIPState: VoicePanelPIPStateContext.usePIPState, useReducedMotion: sharedValue9, windowDimensions: sharedValue2, wrapperDimensions: sharedValue3, wrapperOffset: sharedValue10, pipHandoff: first4 };
          return obj;
        }), 1)[0],
      children: dismissPanel(Provider2, obj16)
    };
    const Provider = tmp8(tmp2[78]).Provider;
    obj16 = { value: controllerPIPState, children: tmp267(Provider3, obj17) };
    Provider2 = tmp(tmp2[77]).VoicePanelPIPStateContext.Provider;
    let tmp268 = guildId;
    Provider3 = tmp8(tmp2[79]).Provider;
    tmp267 = callback8;
    if (guildId == null) {
      tmp268 = null;
    }
    obj17 = { value: tmp268, children: items87 };
    const obj18 = { channelId };
    items87 = [dismissPanel(tmp(tmp2[80]).CallTransferAnnouncer, obj18), children];
    return dismissPanel(Provider, obj14);
  }
  tmp59 = first4;
};
