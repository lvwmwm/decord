// Module ID: 18491
// Function ID: 18492
// Name: useInterestTileSelection
// Dependencies: [19, 18462, 1658, 5719, 5734, 2]
// Exports: default, interestTileFrame

// Module 18491 (useInterestTileSelection)
import _mod1658 from "module_1658" /* 1658 */;
import spring_spring from "spring/spring" /* 5719 */;
import timing_timing from "timing/timing" /* 5734 */;
import react from "react" /* 19 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18462 */;
import size from "module_2" /* 2 */;

let set;

let tmp3;
let tmp4;
let tmp5;
let tmp6;
let tmp7;
let tmp8;
let tmp9;
let closure_3 = { stiffness: 600, damping: 36, mass: 1, overshootClamping: true };
let closure_4 = { stiffness: 480, damping: 32, mass: 0.7, overshootClamping: false };
let items = [{ code: "(function interestTileFrame_useInterestTileSelectionTsx1(depth,selected,pixelRatio,reduceMotion){let[STROKE_LEAD,GRID_SELECTED_BORDER_WIDTH,PEAK_STROKE_RATIO,GRID_SELECTED_GAP_WIDTH,PRESS_SCALE,EDGE_FADE_DEPTH]=this.__closure;const d=reduceMotion?0:Math.min(1,Math.max(0,depth));const lead=Math.min(1,d+STROKE_LEAD*Math.sin(Math.PI*d));const reveal=selected?1:lead;const stroke=GRID_SELECTED_BORDER_WIDTH*(1+(PEAK_STROKE_RATIO-1)*lead)*reveal;const artInset=(GRID_SELECTED_BORDER_WIDTH+GRID_SELECTED_GAP_WIDTH)*reveal;return{scale:1-(1-PRESS_SCALE)*d,stroke:Math.round(stroke*pixelRatio)/pixelRatio,artInset:Math.round(artInset*pixelRatio)/pixelRatio,edgeOpacity:selected?0:1-Math.min(1,d/EDGE_FADE_DEPTH)};})" }, 0.06, InterestGamePickerConstants.GRID_SELECTED_BORDER_WIDTH, 1.1875, InterestGamePickerConstants.GRID_SELECTED_GAP_WIDTH, 0.98, 0.2];
let c0;
let c1;
let c2;
let c3;
let c4;
let c5;
[tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9] = items;
function interestTileFrame(arg0, arg1, arg2, arg3) {
  let num4;
  let num = 0;
  if (!arg3) {
    const _Math = Math;
    const _Math2 = Math;
    num = Math.min(1, Math.max(0, arg0));
  }
  const bound = Math.min(1, num + c0 * Math.sin(Math.PI * num));
  let num3 = 1;
  if (!arg1) {
    num3 = bound;
  }
  const obj = { scale: 1 - (1 - c4) * num, stroke: Math.round(c1 * (1 + (c2 - 1) * bound) * num3 * arg2) / arg2, artInset: Math.round((c1 + c3) * num3 * arg2) / arg2, edgeOpacity: num4 };
  num4 = 0;
  if (!arg1) {
    const _Math3 = Math;
    num4 = 1 - Math.min(1, num / c5);
  }
  return obj;
}
let items1 = [tmp4, tmp5, tmp6, tmp7, tmp8, tmp9];
interestTileFrame.__closure = items1;
interestTileFrame.__workletHash = 9908915884793;
interestTileFrame.__initData = tmp3;
let closure_5 = { code: "(function useInterestTileSelectionTsx2(finished){let[motionActive,visualSelected,selectionTarget]=this.__closure;if(finished){motionActive.set(false);visualSelected.set(selectionTarget.get());}})" };
let closure_6 = { code: "(function useInterestTileSelectionTsx3(){let[withSpring,RELEASE_SPRING,_worklet_17397616524151_init_data,motionActive,visualSelected,selectionTarget]=this.__closure;return withSpring(0,RELEASE_SPRING,'respect-motion-settings',function useInterestTileSelectionTsx2Factory([_worklet_17397616524151_init_data,motionActive,visualSelected,selectionTarget]){const useInterestTileSelectionTsx2=function(finished){if(finished){motionActive.set(false);visualSelected.set(selectionTarget.get());}};useInterestTileSelectionTsx2.__closure=[motionActive,visualSelected,selectionTarget];useInterestTileSelectionTsx2.__workletHash=17397616524151;useInterestTileSelectionTsx2.__initData=_worklet_17397616524151_init_data;return useInterestTileSelectionTsx2;}([_worklet_17397616524151_init_data,motionActive,visualSelected,selectionTarget]));})" };
let closure_7 = { code: "(function useInterestTileSelectionTsx4(finished){let[visualSelected,selectionTarget]=this.__closure;if(finished){visualSelected.set(selectionTarget.get());}})" };
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/useInterestTileSelection.tsx");

export default function useInterestTileSelection(selected) {
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  selected = selected.selected;
  const unavailable = selected.unavailable;
  const reduceMotion = selected.reduceMotion;
  let obj = selected(unavailable[2]);
  const sharedValue = obj.useSharedValue(0);
  let obj2 = selected(unavailable[2]);
  const sharedValue1 = obj2.useSharedValue(selected);
  const obj3 = selected(unavailable[2]);
  const sharedValue2 = obj3.useSharedValue(selected);
  const obj4 = selected(unavailable[2]);
  const sharedValue3 = obj4.useSharedValue(false);
  const ref = reduceMotion.useRef(false);
  const ref2 = reduceMotion.useRef(0);
  const ref3 = reduceMotion.useRef(null);
  const ref4 = reduceMotion.useRef(selected);
  const callback = reduceMotion.useCallback(() => {
    if (null != ref3.current) {
      const _clearTimeout = clearTimeout;
      clearTimeout(ref3.current);
      ref3.current = null;
    }
  }, []);
  let items = [sharedValue3, , , , , , ];
  const useCallback = reduceMotion.useCallback;
  items[1] = selected(unavailable[3]).withSpring;
  items[2] = sharedValue1;
  items[3] = sharedValue2;
  items[4] = sharedValue3;
  items[5] = sharedValue1;
  items[6] = sharedValue2;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  [tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12] = items;
  function useInterestTileSelectionTsx3() {
    let tmp2;
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp = c1;
    const items = [c2, c3, c4, c5];
    [tmp2, tmp3, tmp4, tmp5] = items;
    function useInterestTileSelectionTsx2(arg0) {
      const tmp = arg0;
      if (tmp) {
        const result = closure_1_0.set(false);
        const result1 = closure_1_1.set(closure_1_2.get());
      }
    }
    const items1 = [tmp3, tmp4, tmp5];
    useInterestTileSelectionTsx2.__closure = items1;
    useInterestTileSelectionTsx2.__workletHash = 17397616524151;
    useInterestTileSelectionTsx2.__initData = tmp2;
    return _undefined(0, tmp, "respect-motion-settings", useInterestTileSelectionTsx2);
  }
  let items1 = [tmp7, tmp8, tmp9, tmp10, tmp11, tmp12];
  useInterestTileSelectionTsx3.__closure = items1;
  useInterestTileSelectionTsx3.__workletHash = 17098491550565;
  useInterestTileSelectionTsx3.__initData = tmp6;
  const items2 = [sharedValue3, sharedValue2, sharedValue1];
  const callback1 = useCallback(useInterestTileSelectionTsx3, items2);
  const items3 = [callback];
  const effect = obj5.useEffect(() => callback, items3);
  const items4 = [callback, sharedValue, sharedValue3, reduceMotion, callback1, selected, sharedValue2, sharedValue1];
  const effect1 = obj5.useEffect(() => {
    let tmp21;
    let tmp22;
    let tmp23;
    let tmp = selected;
    ref4.current = selected;
    const current = ref4.current;
    let result = sharedValue2.set(selected);
    const tmp2 = sharedValue2;
    const tmp4 = reduceMotion;
    if (tmp4) {
      const result1 = sharedValue3.set(false);
      const result2 = sharedValue.set(0);
      const result3 = sharedValue1.set(tmp);
    } else if (current !== tmp) {
      if (ref.current) {
        callback();
        tmp36.current = false;
        const _Date = Date;
        const diff = Date.now() - ref2.current;
        set = sharedValue.set;
        const withSequence = _mod1658.withSequence;
        _mod1658;
        let num = 45;
        const withTiming = timing_timing.withTiming;
        if (diff < 120) {
          num = 32;
        }
        const items = [ref, sharedValue1, tmp2];
        const obj = { duration: num };
        [tmp21, tmp22, tmp23] = items;
        function useInterestTileSelectionTsx4(arg0) {
          const tmp = arg0;
          if (tmp) {
            const result = closure_1_0.set(closure_1_1.get());
          }
        }
        const items1 = [tmp22, tmp23];
        useInterestTileSelectionTsx4.__closure = items1;
        useInterestTileSelectionTsx4.__workletHash = 3770766739062;
        useInterestTileSelectionTsx4.__initData = tmp21;
        const withTimingResult = withTiming(1, obj, "respect-motion-settings", useInterestTileSelectionTsx4);
        const result4 = set(withSequence(withTimingResult, callback1()));
      } else if (!sharedValue3.get()) {
        const result5 = sharedValue1.set(tmp);
      }
    }
  }, items4);
  const items5 = [callback, sharedValue, sharedValue3, reduceMotion, unavailable];
  const items6 = [callback, sharedValue, callback1];
  const callback2 = obj5.useCallback(() => {
    let Easing;
    const tmp = unavailable || reduceMotion;
    if (!tmp) {
      callback();
      ref.current = true;
      const _Date = Date;
      ref2.current = Date.now();
      const result = sharedValue3.set(true);
      set = sharedValue.set;
      const withSequence = _mod1658.withSequence;
      _mod1658;
      const obj = spring_spring;
      const withSpringResult = obj.withSpring(0.65, closure_3);
      const obj2 = { duration: 330, easing: Easing.out(_mod1658.Easing.cubic) };
      const withTiming = timing_timing.withTiming;
      timing_timing;
      Easing = _mod1658.Easing;
      const result1 = set(withSequence(withSpringResult, withTiming(1, obj2)));
    }
  }, items5);
  const callback3 = obj5.useCallback((arg0) => {
    if (ref.current) {
      callback();
      const _setTimeout = setTimeout;
      ref3.current = setTimeout(() => {
        ref3.current = null;
        ref.current = false;
        const result = sharedValue.set(callback1());
      }, arg0);
    }
  }, items6);
  const items7 = [callback3];
  const items8 = [callback3];
  const callback4 = obj5.useCallback(() => callback3(50), items7);
  const obj6 = { depth: sharedValue, visualSelected: sharedValue1, pressIn: callback2, pressOut: callback4, press: reduceMotion.useCallback(() => callback3(250), items8) };
  return obj6;
};
export { interestTileFrame };
