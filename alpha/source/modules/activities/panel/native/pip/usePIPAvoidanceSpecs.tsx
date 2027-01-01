// Module ID: 12327
// Function ID: 12328
// Name: usePIPAvoidanceSpecs
// Dependencies: [12328, 12329, 12330, 1662, 11363, 10151, 11513, 2]
// Exports: default

// Module 12327 (usePIPAvoidanceSpecs)
import _mod1662 from "module_1662" /* 1662 */;
import useAnimatedKeyboardHeightDefault from "useAnimatedKeyboardHeight" /* 11363 */;
import updateSharedValueIfChangedDefault from "updateSharedValueIfChanged" /* 11513 */;
import getPIPBottomOffsetForPIPModeDefault from "getPIPBottomOffsetForPIPMode" /* 12328 */;
import useScreenNameSharedValue from "useScreenNameSharedValue" /* 12329 */;
import getAdjustedBottomOffsetsDefault from "getAdjustedBottomOffsets" /* 12330 */;
import size from "module_2" /* 2 */;

const useScreenNameSharedValueDefault = useScreenNameSharedValue;

let tmp;
const cheapWorkletShallowEqual = tmp(10151);
let closure_3 = { code: "(function usePIPAvoidanceSpecsTsx1(){let[keyboardHeight,workletSafeAreaBottom,screenName]=this.__closure;return{keyboardHeight:keyboardHeight.get(),safeAreaBottom:workletSafeAreaBottom,screenName:screenName.get()};})" };
let closure_4 = { code: "(function usePIPAvoidanceSpecsTsx2(props,previous){let[cheapWorkletShallowEqual,getPIPBottomOffsetForPIPMode,getAdjustedBottomOffsets,updateSharedValueIfChanged,pipAvoidanceSpecs]=this.__closure;if(cheapWorkletShallowEqual(props,previous!==null&&previous!==void 0?previous:undefined))return;const{keyboardHeight:keyboardHeight,safeAreaBottom:safeAreaBottom,screenName:screenName}=props;const screenBottomOffset=getPIPBottomOffsetForPIPMode(screenName);const{bottomOffset:bottomOffset}=getAdjustedBottomOffsets({screenBottomOffset:screenBottomOffset,safeAreaBottom:safeAreaBottom,keyboardHeight:keyboardHeight});updateSharedValueIfChanged(pipAvoidanceSpecs,{top:0,bottom:bottomOffset});})" };
const result = size.fileFinishedImporting("modules/activities/panel/native/pip/usePIPAvoidanceSpecs.tsx");

export default function usePIPAvoidanceSpecs(bottom) {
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
  let tmp5Result;
  let tmp2 = dependencyMap;
  let tmp = require;
  const useSharedValue = _mod1662.useSharedValue;
  bottom = bottom.bottom;
  const tmp5 = getPIPBottomOffsetForPIPModeDefault;
  let obj = useScreenNameSharedValue;
  let rect = { top: 0, bottom: getAdjustedBottomOffsetsDefault({ screenBottomOffset: tmp5Result, safeAreaBottom: bottom, keyboardHeight: 0 }).bottomOffset };
  tmp5Result = tmp5(obj.getCurrentScreenName());
  const sharedValue = useSharedValue(rect);
  const bottom2 = bottom.bottom;
  const tmp8 = useAnimatedKeyboardHeightDefault();
  const items = [closure_3, tmp8, bottom2, useScreenNameSharedValueDefault()];
  [tmp11, tmp12, tmp13, tmp14] = items;
  function usePIPAvoidanceSpecsTsx1() {
    const obj = { keyboardHeight: _undefined.get(), safeAreaBottom, screenName: _undefined2.get() };
    return obj;
  }
  const items1 = [tmp12, tmp13, tmp14];
  usePIPAvoidanceSpecsTsx1.__closure = items1;
  usePIPAvoidanceSpecsTsx1.__workletHash = 2556146122772;
  usePIPAvoidanceSpecsTsx1.__initData = tmp11;
  const items2 = [closure_4, , , , , ];
  const tmp9 = useScreenNameSharedValueDefault();
  const useAnimatedReaction = _mod1662.useAnimatedReaction;
  _mod1662;
  items2[1] = cheapWorkletShallowEqual.cheapWorkletShallowEqual;
  items2[2] = getPIPBottomOffsetForPIPModeDefault;
  items2[3] = getAdjustedBottomOffsetsDefault;
  items2[4] = updateSharedValueIfChangedDefault;
  items2[5] = sharedValue;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items2;
  function usePIPAvoidanceSpecsTsx2(screenName, arg1) {
    let keyboardHeight;
    let safeAreaBottom;
    const tmp = arg1;
    const tmp2 = c0;
    if (!tmp2(screenName, tmp)) {
      ({ keyboardHeight, safeAreaBottom } = screenName);
      const obj = { screenBottomOffset: _undefined(screenName.screenName), safeAreaBottom, keyboardHeight };
      const rect = { top: 0, bottom: _undefined2(obj).bottomOffset };
      _undefined3(c4, rect);
    }
  }
  const items3 = [tmp16, tmp17, tmp18, tmp19, tmp20];
  usePIPAvoidanceSpecsTsx2.__closure = items3;
  usePIPAvoidanceSpecsTsx2.__workletHash = 12351742460170;
  usePIPAvoidanceSpecsTsx2.__initData = tmp15;
  const animatedReaction = useAnimatedReaction(usePIPAvoidanceSpecsTsx1, usePIPAvoidanceSpecsTsx2);
  return sharedValue;
};
