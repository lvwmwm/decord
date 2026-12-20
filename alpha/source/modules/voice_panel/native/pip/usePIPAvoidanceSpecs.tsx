// Module ID: 20331
// Function ID: 20332
// Name: usePIPAvoidanceSpecs
// Dependencies: [11954, 11952, 11955, 1661, 19368, 20273, 5818, 575, 10031, 20136, 20274, 11960, 11958, 2]
// Exports: default

// Module 20331 (usePIPAvoidanceSpecs)
import nativeDefault from "native" /* 575 */;
import _mod1661 from "module_1661" /* 1661 */;
import useToken from "useToken" /* 5818 */;
import VoicePanelControlsConstants from "VoicePanelControlsConstants" /* 11952 */;
import VoicePanelConstants from "VoicePanelConstants" /* 11954 */;
import MorphablePanelConstants from "MorphablePanelConstants" /* 11955 */;
import updateSharedValueIfChangedDefault from "updateSharedValueIfChanged" /* 11958 */;
import calculateVoicePanelHeaderSpecsDefault from "calculateVoicePanelHeaderSpecs" /* 11960 */;
import useAnimatedKeyboardHeightDefault from "useAnimatedKeyboardHeight" /* 19368 */;
import getPIPBottomOffsetForPIPModeDefault from "getPIPBottomOffsetForPIPMode" /* 20136 */;
import useScreenNameSharedValueDefault from "useScreenNameSharedValue" /* 20273 */;
import getAdjustedBottomOffsetsDefault from "getAdjustedBottomOffsets" /* 20274 */;
import size from "module_2" /* 2 */;

let tmp;
const cheapWorkletShallowEqual = tmp(10031);
const VoicePanelModes = VoicePanelConstants.VoicePanelModes;
const VoicePanelControlsModes = VoicePanelControlsConstants.VoicePanelControlsModes;
const PIP_WINDOW_OFFSET = MorphablePanelConstants.PIP_WINDOW_OFFSET;
let closure_6 = { code: "(function usePIPAvoidanceSpecsTsx1(){let[mode,controlsSpecs,keyboardHeight,safeArea,screenName,dockHeight]=this.__closure;return{mode:mode.get(),controlsSpecs:controlsSpecs.get(),keyboardHeight:keyboardHeight.get(),safeArea:safeArea.get(),screenName:screenName.get(),dockHeight:dockHeight.get()};})" };
let closure_7 = { code: "(function usePIPAvoidanceSpecsTsx2(props,previous){let[cheapWorkletShallowEqual,workletVoicePanelModesPip,workletVoicePanelModesPanel,workletVoicePanelControlsModesDrawer,DEFAULT_CHANNEL_INPUT_HEIGHT,PIP_WINDOW_OFFSET,getPIPBottomOffsetForPIPMode,getAdjustedBottomOffsets,workletVoicePanelControlsModesFloatingDefault,VoicePanelModes,calculateVoicePanelHeaderSpecs,edgeGutter,updateSharedValueIfChanged,pipAvoidanceSpecs]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{mode:mode,controlsSpecs:controlsSpecs,keyboardHeight:keyboardHeight,safeArea:safeArea,screenName:screenName,dockHeight:dockHeight}=props;const screenBottomOffset=function(){if(mode!==workletVoicePanelModesPip){if(mode===workletVoicePanelModesPanel&&controlsSpecs.mode===workletVoicePanelControlsModesDrawer){return DEFAULT_CHANNEL_INPUT_HEIGHT+PIP_WINDOW_OFFSET;}return 0;}return getPIPBottomOffsetForPIPMode(screenName);}();let{bottomOffset:bottomOffset}=getAdjustedBottomOffsets({screenBottomOffset:screenBottomOffset,safeAreaBottom:safeArea.bottom,keyboardHeight:keyboardHeight});if(keyboardHeight<=0&&mode===workletVoicePanelModesPanel&&controlsSpecs.mode===workletVoicePanelControlsModesFloatingDefault){bottomOffset+=controlsSpecs.height+PIP_WINDOW_OFFSET;}if(mode===VoicePanelModes.PIP){bottomOffset+=dockHeight;}const{height:headerHeight}=calculateVoicePanelHeaderSpecs(safeArea,edgeGutter);updateSharedValueIfChanged(pipAvoidanceSpecs,{top:mode===workletVoicePanelModesPanel&&controlsSpecs.mode===workletVoicePanelControlsModesFloatingDefault?headerHeight:0,bottom:bottomOffset});})" };
const result = size.fileFinishedImporting("modules/voice_panel/native/pip/usePIPAvoidanceSpecs.tsx");

export default function usePIPAvoidanceSpecs(arg0) {
  let DRAWER;
  let FLOATING_DEFAULT;
  let PANEL;
  let PIP;
  let controlsSpecs;
  let dockHeight;
  let mode;
  let safeArea;
  let tmp10;
  let tmp11;
  let tmp12;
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
  let tmp2 = dependencyMap;
  ({ mode, controlsSpecs, safeArea, dockHeight } = arg0);
  let tmp = require;
  let obj = _mod1661;
  const sharedValue = obj.useSharedValue({ top: 0, bottom: 0 });
  const tmp5 = useAnimatedKeyboardHeightDefault();
  let tmp6 = useScreenNameSharedValueDefault();
  const obj2 = useToken;
  const token = obj2.useToken(nativeDefault.modules.mobile.VOICE_PANEL_GUTTER);
  ({ PANEL, PIP } = VoicePanelModes);
  ({ DRAWER, FLOATING_DEFAULT } = VoicePanelControlsModes);
  const items = [closure_6, mode, controlsSpecs, tmp5, safeArea, tmp6, dockHeight];
  [tmp10, tmp11, tmp12, tmp13, tmp14, tmp15, tmp16] = items;
  function usePIPAvoidanceSpecsTsx1() {
    const obj = { mode: _undefined.get(), controlsSpecs: _undefined2.get(), keyboardHeight: _undefined3.get(), safeArea: _undefined4.get(), screenName: _undefined5.get(), dockHeight: _undefined6.get() };
    return obj;
  }
  const items1 = [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16];
  usePIPAvoidanceSpecsTsx1.__closure = items1;
  usePIPAvoidanceSpecsTsx1.__workletHash = 12057246335004;
  usePIPAvoidanceSpecsTsx1.__initData = tmp10;
  const items2 = [closure_7, , , , , , , , , , , , , , ];
  const useAnimatedReaction = _mod1661.useAnimatedReaction;
  items2[1] = cheapWorkletShallowEqual.cheapWorkletShallowEqual;
  items2[2] = PIP;
  items2[3] = PANEL;
  items2[4] = DRAWER;
  items2[5] = 60;
  items2[6] = PIP_WINDOW_OFFSET;
  items2[7] = getPIPBottomOffsetForPIPModeDefault;
  items2[8] = getAdjustedBottomOffsetsDefault;
  items2[9] = FLOATING_DEFAULT;
  items2[10] = VoicePanelModes;
  items2[11] = calculateVoicePanelHeaderSpecsDefault;
  items2[12] = token;
  items2[13] = updateSharedValueIfChangedDefault;
  items2[14] = sharedValue;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  let c10;
  let c11;
  let c12;
  let c13;
  [tmp17, tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31] = items2;
  function usePIPAvoidanceSpecsTsx2(dockHeight, arg1) {
    let controlsSpecs;
    let keyboardHeight;
    let mode;
    let safeArea;
    const tmp = arg1;
    const tmp2 = c0;
    if (!tmp2(dockHeight, tmp)) {
      let tmp6;
      ({ mode, controlsSpecs, keyboardHeight, safeArea } = dockHeight);
      dockHeight = dockHeight.dockHeight;
      if (mode !== c1) {
        let num = 0;
        if (mode === c2) {
          num = 0;
          if (controlsSpecs.mode === c3) {
            num = c4 + c5;
          }
        }
        tmp6 = num;
      } else {
        tmp6 = _undefined(tmp3);
      }
      const obj = { screenBottomOffset: tmp6, safeAreaBottom: safeArea.bottom, keyboardHeight };
      const bottomOffset = _undefined2(obj).bottomOffset;
      let sum = bottomOffset;
      const tmp12 = keyboardHeight <= 0 && mode === c2 && controlsSpecs.mode === c8;
      if (tmp12) {
        sum = bottomOffset + (controlsSpecs.height + c5);
      }
      let sum1 = sum;
      if (mode === _undefined3.PIP) {
        sum1 = sum + dockHeight;
      }
      let num3 = 0;
      const tmp22 = c12;
      const tmp23 = c13;
      if (mode === c2) {
        num3 = 0;
        if (controlsSpecs.mode === c8) {
          num3 = tmp21;
        }
      }
      const rect = { top: num3, bottom: sum1 };
      tmp22(tmp23, rect);
    }
  }
  const items3 = [tmp18, tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27, tmp28, tmp29, tmp30, tmp31];
  usePIPAvoidanceSpecsTsx2.__closure = items3;
  usePIPAvoidanceSpecsTsx2.__workletHash = 10558244438621;
  usePIPAvoidanceSpecsTsx2.__initData = tmp17;
  const animatedReaction = useAnimatedReaction(usePIPAvoidanceSpecsTsx1, usePIPAvoidanceSpecsTsx2);
  return sharedValue;
};
