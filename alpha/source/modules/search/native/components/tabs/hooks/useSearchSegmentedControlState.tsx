// Module ID: 20052
// Function ID: 20053
// Name: useSearchSegmentedControlState
// Dependencies: [19, 1662, 9482, 1715, 2]
// Exports: useSearchSegmentedControlState

// Module 20052 (useSearchSegmentedControlState)
import _mod1662 from "module_1662" /* 1662 */;
import _mod1715 from "module_1715" /* 1715 */;
import SegmentedControlState from "SegmentedControlState" /* 9482 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let closure_3 = { code: "(function useSearchSegmentedControlStateTsx1(){let[visibleTabsStateful]=this.__closure;return visibleTabsStateful;})" };
let closure_4 = { code: "(function useSearchSegmentedControlStateTsx2(){let[visibleTabs,activeIndex]=this.__closure;return visibleTabs.get()[activeIndex.get()];})" };
let closure_5 = { code: "(function useSearchSegmentedControlStateTsx3(){let[visibleTabs]=this.__closure;return visibleTabs.get();})" };
let closure_6 = { code: "(function useSearchSegmentedControlStateTsx4(visibleTabs){let[isFirstTabResetPending,lastSelectedTab,scheduleOnRN,setActiveIndex]=this.__closure;if(visibleTabs.length===0)return;const isResetPending=isFirstTabResetPending.get();isFirstTabResetPending.set(false);const lastSelectedTabIndex=isResetPending?0:visibleTabs.indexOf(lastSelectedTab.get());const targetIndex=Math.max(0,lastSelectedTabIndex);const maxIndex=Math.max(0,visibleTabs.length-1);const nextActiveIndex=Math.min(targetIndex,maxIndex);scheduleOnRN(setActiveIndex,nextActiveIndex,false);})" };
let closure_7 = { code: "(function useSearchSegmentedControlStateTsx5(){let[selectedTab]=this.__closure;return selectedTab.get();})" };
let closure_8 = { code: "(function useSearchSegmentedControlStateTsx6(selectedTab){let[lastSelectedTab,scheduleOnRN,onSelectedTabChange]=this.__closure;if(selectedTab==null)return;lastSelectedTab.set(selectedTab);scheduleOnRN(onSelectedTabChange,selectedTab);})" };
let result = size.fileFinishedImporting("modules/search/native/components/tabs/hooks/useSearchSegmentedControlState.tsx");

export function useSearchSegmentedControlState(visibleTabs) {
  let items;
  let onSelectedTabChange;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp5;
  let tmp6;
  let width;
  visibleTabs = visibleTabs.visibleTabs;
  ({ items, onSelectedTabChange, width } = visibleTabs);
  const obj = _mod1662;
  const sharedValue = obj.useSharedValue(visibleTabs[0]);
  const obj2 = _mod1662;
  const sharedValue1 = obj2.useSharedValue(false);
  const items1 = [closure_3, visibleTabs];
  [tmp5, tmp6] = items1;
  function useSearchSegmentedControlStateTsx1() {
    return c0;
  }
  const items2 = [tmp6];
  useSearchSegmentedControlStateTsx1.__closure = items2;
  useSearchSegmentedControlStateTsx1.__workletHash = 15809985377575;
  useSearchSegmentedControlStateTsx1.__initData = tmp5;
  const obj3 = _mod1662;
  const derivedValue = obj3.useDerivedValue(useSearchSegmentedControlStateTsx1);
  const items3 = [sharedValue1];
  const callback = react.useCallback((arg0) => {
    if (0 !== arg0) {
      const result = sharedValue1.set(false);
    }
  }, items3);
  const tmpResult = SegmentedControlState;
  const segmentedControlState = tmpResult.useSegmentedControlState({ items, defaultIndex: 0, pageWidth: width, onSetActiveIndex: callback, onPageChange: callback });
  const setActiveIndex = segmentedControlState.setActiveIndex;
  const activeIndex = segmentedControlState.activeIndex;
  const items4 = [closure_4, derivedValue, activeIndex];
  [tmp10, tmp11, tmp12] = items4;
  function useSearchSegmentedControlStateTsx2() {
    const value = _undefined.get();
    return value[_undefined2.get(_undefined2)];
  }
  const items5 = [tmp11, tmp12];
  useSearchSegmentedControlStateTsx2.__closure = items5;
  useSearchSegmentedControlStateTsx2.__workletHash = 486888790446;
  useSearchSegmentedControlStateTsx2.__initData = tmp10;
  const tmpResult4 = _mod1662;
  const derivedValue1 = tmpResult4.useDerivedValue(useSearchSegmentedControlStateTsx2);
  const items6 = [closure_5, derivedValue];
  [tmp15, tmp16] = items6;
  function useSearchSegmentedControlStateTsx3() {
    return _undefined.get();
  }
  const items7 = [tmp16];
  useSearchSegmentedControlStateTsx3.__closure = items7;
  useSearchSegmentedControlStateTsx3.__workletHash = 2804619280412;
  useSearchSegmentedControlStateTsx3.__initData = tmp15;
  const items8 = [closure_6, sharedValue1, sharedValue, , ];
  const useAnimatedReaction = tmp(1662).useAnimatedReaction;
  _mod1662;
  items8[3] = _mod1715.scheduleOnRN;
  items8[4] = setActiveIndex;
  let c3;
  [tmp17, tmp18, tmp19, tmp20, tmp21] = items8;
  function useSearchSegmentedControlStateTsx4(arr) {
    if (0 !== arr.length) {
      const value = _undefined.get();
      const result = _undefined.set(false);
      let num = 0;
      if (!value) {
        num = arr.indexOf(_undefined2.get());
      }
      const _Math = Math;
      const _Math2 = Math;
      const bound = Math.max(0, num);
      const _Math3 = Math;
      _undefined3(c3, Math.min(bound, Math.max(0, arr.length - 1)), false);
    }
  }
  const items9 = [tmp18, tmp19, tmp20, tmp21];
  useSearchSegmentedControlStateTsx4.__closure = items9;
  useSearchSegmentedControlStateTsx4.__workletHash = 4206409164151;
  useSearchSegmentedControlStateTsx4.__initData = tmp17;
  const animatedReaction = useAnimatedReaction(useSearchSegmentedControlStateTsx3, useSearchSegmentedControlStateTsx4);
  const items10 = [closure_7, derivedValue1];
  [tmp24, tmp25] = items10;
  function useSearchSegmentedControlStateTsx5() {
    return _undefined.get();
  }
  const items11 = [tmp25];
  useSearchSegmentedControlStateTsx5.__closure = items11;
  useSearchSegmentedControlStateTsx5.__workletHash = 4304064409818;
  useSearchSegmentedControlStateTsx5.__initData = tmp24;
  const items12 = [closure_8, sharedValue, , ];
  const useAnimatedReaction2 = tmp(1662).useAnimatedReaction;
  _mod1662;
  items12[2] = _mod1715.scheduleOnRN;
  items12[3] = onSelectedTabChange;
  let c0;
  let c1;
  let c2;
  [tmp26, tmp27, tmp28, tmp29] = items12;
  function useSearchSegmentedControlStateTsx6(arg0) {
    if (null != arg0) {
      const result = _undefined.set(arg0);
      _undefined2(c2, arg0);
    }
  }
  const items13 = [tmp27, tmp28, tmp29];
  useSearchSegmentedControlStateTsx6.__closure = items13;
  useSearchSegmentedControlStateTsx6.__workletHash = 3261294603829;
  useSearchSegmentedControlStateTsx6.__initData = tmp26;
  const animatedReaction2 = useAnimatedReaction2(useSearchSegmentedControlStateTsx5, useSearchSegmentedControlStateTsx6);
  const items14 = [sharedValue1, setActiveIndex];
  const callback1 = obj4.useCallback(() => {
    const result = sharedValue1.set(true);
    setActiveIndex(0, false, true);
  }, items14);
  const items15 = [segmentedControlState, derivedValue1, callback1];
  return react.useMemo(() => ({ segmentedControlState, selectedTab: derivedValue1, resetSelectedTab: callback1 }), items15);
}
