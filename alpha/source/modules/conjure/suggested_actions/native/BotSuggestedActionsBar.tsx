// Module ID: 14040
// Function ID: 14041
// Name: BotSuggestedActionsBar
// Dependencies: [19, 17, 5399, 21, 5398, 575, 5917, 1662, 5952, 8277, 8863, 14041, 5940, 504, 1114, 4499, 2]
// Exports: default

// Module 14040 (BotSuggestedActionsBar)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import _modDef4499 from "module_4499" /* 4499 */;
import timing_timing from "timing/timing" /* 5952 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let importDefault, set2, set3, set4;

let closure_4;
let hasOwnProperty;
function AnimatedCheckmark(reducedMotion) {
  let ICON_OVERLAY_LIGHT;
  let items6;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp20;
  let tmp21;
  let tmp6;
  reducedMotion = reducedMotion.reducedMotion;
  let sharedValue;
  let sharedValue2;
  let sharedValue3;
  const variant = reducedMotion.variant;
  let tmp = closure_9();
  const useToken = reducedMotion(sharedValue2[6]).useToken;
  reducedMotion(sharedValue2[6]);
  if ("secondary" === variant) {
    ICON_OVERLAY_LIGHT = sharedValue(tmp3[5]).colors.ICON_STRONG;
    tmp6 = sharedValue;
  } else {
    ICON_OVERLAY_LIGHT = sharedValue(tmp3[5]).colors.ICON_OVERLAY_LIGHT;
    tmp6 = sharedValue;
  }
  const token = useToken(ICON_OVERLAY_LIGHT);
  let num = 0;
  const useSharedValue = reducedMotion(tmp3[7]).useSharedValue;
  reducedMotion(sharedValue2[7]);
  if (reducedMotion) {
    num = v16;
  }
  sharedValue = useSharedValue(num);
  let num2 = 0.65;
  const useSharedValue2 = reducedMotion(tmp3[7]).useSharedValue;
  reducedMotion(sharedValue2[7]);
  if (reducedMotion) {
    num2 = 1;
  }
  sharedValue2 = useSharedValue2(num2);
  let num3 = 0.3;
  const useSharedValue3 = reducedMotion(tmp3[7]).useSharedValue;
  reducedMotion(sharedValue2[7]);
  if (reducedMotion) {
    num3 = 1;
  }
  sharedValue3 = useSharedValue3(num3);
  let items = [reducedMotion, sharedValue, sharedValue2, sharedValue3];
  const effect = sharedValue3.useEffect(() => {
    let Easing;
    let Easing2;
    let Easing3;
    let Easing4;
    const tmp = sharedValue;
    if (reducedMotion) {
      const result = set(c8);
      const result1 = sharedValue2.set(1);
      const result2 = sharedValue3.set(1);
    } else {
      const result3 = set(0);
      const result4 = sharedValue2.set(0.65);
      const result5 = sharedValue3.set(0.3);
      set2 = tmp.set;
      const obj = { duration: 260, easing: Easing.out(_mod1662.Easing.cubic) };
      const withTiming = timing_timing.withTiming;
      timing_timing;
      Easing = _mod1662.Easing;
      set2(withTiming(c8, obj));
      set3 = sharedValue3.set;
      const obj2 = { duration: 140, easing: Easing2.out(_mod1662.Easing.quad) };
      const withTiming2 = timing_timing.withTiming;
      timing_timing;
      Easing2 = _mod1662.Easing;
      set3(withTiming2(1, obj2));
      set4 = sharedValue2.set;
      const withSequence = _mod1662.withSequence;
      _mod1662;
      const obj3 = { duration: 180, easing: Easing3.out(_mod1662.Easing.cubic) };
      const withTiming3 = timing_timing.withTiming;
      timing_timing;
      Easing3 = _mod1662.Easing;
      const withTiming3Result = withTiming3(1.12, obj3);
      const obj4 = { duration: 120, easing: Easing4.out(_mod1662.Easing.quad) };
      const withTiming4 = timing_timing.withTiming;
      timing_timing;
      Easing4 = _mod1662.Easing;
      set4(withSequence(withTiming3Result, withTiming4(1, obj4)));
    }
  }, items);
  const items1 = [closure_10, sharedValue3, sharedValue2];
  let c0;
  let c1;
  [tmp16, tmp17, tmp18] = items1;
  const tmp2Result7 = reducedMotion(sharedValue2[7]);
  class BotSuggestedActionsBarTsx1 {
    constructor() {
      let items;
      const obj = { opacity: _undefined.get(), transform: items };
      items = [{ scale: _undefined2.get() }];
      ({ scale: _undefined2.get() });
      return obj;
    }
  }
  const items2 = [tmp17, tmp18];
  BotSuggestedActionsBarTsx1.__closure = items2;
  BotSuggestedActionsBarTsx1.__workletHash = 10776405046889;
  BotSuggestedActionsBarTsx1.__initData = tmp16;
  const animatedStyle = tmp2Result7.useAnimatedStyle(BotSuggestedActionsBarTsx1);
  const items3 = [closure_11, sharedValue];
  c0 = undefined;
  [tmp20, tmp21] = items3;
  const tmp2Result8 = reducedMotion(sharedValue2[7]);
  class BotSuggestedActionsBarTsx2 {
    constructor() {
      const obj = { width: _undefined.get() };
      return obj;
    }
  }
  const items4 = [tmp21];
  BotSuggestedActionsBarTsx2.__closure = items4;
  BotSuggestedActionsBarTsx2.__workletHash = 4024297683864;
  BotSuggestedActionsBarTsx2.__initData = tmp20;
  const animatedStyle1 = tmp2Result8.useAnimatedStyle(BotSuggestedActionsBarTsx2);
  const items5 = [tmp.checkFrame, animatedStyle];
  const View = tmp6(tmp3[7]).View;
  let obj2 = { style: items6, children: null };
  items6 = [tmp.checkClip, animatedStyle1];
  const View2 = tmp6(tmp3[7]).View;
  size = { width: v16, height: v16, viewBox: "0 0 16 16", children: null };
  tmp6(sharedValue2[9]);
  return <View style={items5}>{null}</View>;
}
function SuggestedActionChip(isChecked) {
  let Button;
  let button;
  let closure_4;
  let index;
  let items5;
  let num2;
  let obj5;
  let obj7;
  let onCollapseComplete;
  let str;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp24Result;
  ({ button, index } = isChecked);
  isChecked = isChecked.isChecked;
  const reducedMotion = isChecked.reducedMotion;
  ({ onTap: react, onExecute: closure_4, onCollapseComplete } = isChecked);
  let sharedValue1;
  let sharedValue2;
  let sharedValue3;
  let tmp2 = index;
  const tmp3 = reducedMotion;
  let tmp = sharedValue1();
  let obj = index(reducedMotion[10]);
  const componentState = obj.useComponentState(button);
  const executeStateUpdate = componentState.executeStateUpdate;
  const id = button.id;
  const isDisabled = componentState.isDisabled;
  let obj2 = index(reducedMotion[7]);
  const sharedValue = obj2.useSharedValue(0);
  let obj3 = index(reducedMotion[7]);
  sharedValue1 = obj3.useSharedValue(0);
  let num = 0;
  const useSharedValue = index(reducedMotion[7]).useSharedValue;
  const tmp7 = index(reducedMotion[7]);
  if (reducedMotion) {
    num = 1;
  }
  sharedValue2 = useSharedValue(num);
  const tmp2Result = tmp2(tmp3[7]);
  sharedValue3 = tmp2Result.useSharedValue(0);
  let items = [reducedMotion, index, sharedValue2];
  const effect = react.useEffect(() => {
    let Easing;
    if (reducedMotion) {
      const result = set(1);
    } else {
      const _Math = Math;
      const withDelay = _mod1662.withDelay;
      _mod1662;
      const result1 = 45 * Math.min(index, 4);
      const obj = { duration: 260, easing: Easing.out(_mod1662.Easing.cubic) };
      const withTiming = timing_timing.withTiming;
      timing_timing;
      Easing = _mod1662.Easing;
      const result2 = set(withDelay(result1, withTiming(1, obj)));
    }
  }, items);
  let items1 = [isChecked, sharedValue3, sharedValue1, sharedValue];
  const items2 = [isChecked, reducedMotion, id, sharedValue3, sharedValue1, sharedValue, onCollapseComplete];
  const callback = react.useCallback((nativeEvent) => {
    const width = nativeEvent.nativeEvent.layout.width;
    const tmp = !isChecked && width > 0 && 0 === sharedValue1.get() && 0 === sharedValue3.get();
    if (tmp) {
      const result = sharedValue.set(width);
    }
  }, items1);
  const effect1 = react.useEffect(() => {
    let obj = sharedValue1;
    if (isChecked) {
      let tmp4 = 0 === obj.get();
      if (tmp4) {
        const tmp5 = sharedValue;
        tmp4 = sharedValue.get() > 0;
      }
      if (tmp4) {
        const tmp6 = sharedValue;
        let result = obj.set(sharedValue.get());
      }
      let num3 = 440;
      const _setTimeout = setTimeout;
      if (reducedMotion) {
        num3 = 200;
      }
      let closure_0 = _setTimeout(() => {
        let Easing;
        let tmp3;
        let tmp4;
        let tmp5;
        let tmp6;
        let tmp = closure_1_2;
        if (!tmp) {
          if (0 !== sharedValue.get()) {
            const tmp15 = index(reducedMotion[8]);
            const withTiming = tmp15.withTiming;
            const obj = { duration: 260, easing: Easing.out(index(reducedMotion[7]).Easing.cubic) };
            Easing = index(reducedMotion[7]).Easing;
            const items = [closure_2_13, index(reducedMotion[7]).runOnJS, onCollapseComplete, id];
            let c0;
            let c1;
            let c2;
            [tmp3, tmp4, tmp5, tmp6] = items;
            class BotSuggestedActionsBarTsx3 {
              constructor(arg0) {
                tmp = arg0;
                if (tmp) {
                  tmp2 = closure_0;
                  tmp3 = closure_1;
                  tmp4 = closure_2;
                  tmp5 = closure_0(closure_1)(closure_2);
                }
                return;
              }
            }
            const items1 = [tmp4, tmp5, tmp6];
            BotSuggestedActionsBarTsx3.__closure = items1;
            BotSuggestedActionsBarTsx3.__workletHash = 7793139603358;
            BotSuggestedActionsBarTsx3.__initData = tmp3;
            const result = set(withTiming(1, obj, "respect-motion-settings", BotSuggestedActionsBarTsx3));
          }
        }
        onCollapseComplete(id);
      }, num3);
      return () => {
        clearTimeout(closure_0);
        const obj = _mod1662;
        obj.cancelAnimation(sharedValue3);
      };
    } else {
      const result1 = obj.set(0);
      const result2 = sharedValue3.set(0);
    }
  }, items2);
  const items3 = [closure_14, sharedValue2, sharedValue3, sharedValue1, sharedValue, 8];
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items3;
  const tmp2Result4 = tmp2(tmp3[7]);
  class BotSuggestedActionsBarTsx4 {
    constructor() {
      let items;
      let items1;
      let obj4;
      const value = _undefined.get();
      const value4 = _undefined2.get();
      const value5 = _undefined3.get();
      const value6 = _undefined4.get();
      if (0 !== value4) {
        let obj;
        if (0 !== value6) {
          obj = { width: value6 * (1 - value4), marginEnd: marginEnd * (1 - value4), opacity: 1 - value4, transform: items };
          items = [{ scale: 1 - 0.08 * value4 }];
          const obj2 = { scale: 1 - 0.08 * value4 };
        }
        return obj;
      }
      if (value5 > 0) {
        obj4 = { width: value5 };
        const obj3 = { width: value5 };
      } else {
        obj4 = {};
      }
      const obj5 = { marginEnd, opacity: value, transform: items1 };
      const merged = Object.assign(obj4);
      items1 = [, ];
      const obj6 = { translateY: 8 * (1 - value) };
      items1[0] = obj6;
      const obj7 = { scale: 0.94 + 0.06 * value };
      items1[1] = obj7;
      obj = obj5;
    }
  }
  const items4 = [tmp14, tmp15, tmp16, tmp17, tmp18];
  BotSuggestedActionsBarTsx4.__closure = items4;
  BotSuggestedActionsBarTsx4.__workletHash = 15596972816662;
  BotSuggestedActionsBarTsx4.__initData = tmp13;
  const animatedStyle = tmp2Result4.useAnimatedStyle(BotSuggestedActionsBarTsx4);
  const tmp2Result5 = tmp2(tmp3[11]);
  let result = tmp2Result5.mapButtonStyleToManaVariant(button.style);
  const tmp2Result6 = tmp2(tmp3[11]);
  let result1 = tmp2Result6.formatSuggestedButtonLabel(button);
  let tmp22 = !isChecked;
  if (tmp22) {
    tmp22 = true === button.disabled || isDisabled;
  }
  let obj4 = { style: items5, onLayout: callback, children: id(Button, obj5) };
  items5 = [tmp.chipSlot, animatedStyle];
  const View = isChecked(tmp3[7]).View;
  obj5 = {
    size: "sm",
    variant: result,
    text: str,
    icon: tmp24Result,
    iconOpticalOffsetMargin: num2,
    grow: isChecked,
    accessibilityLabel: result1,
    accessibilityState: obj7,
    disabled: tmp22,
    onPress() {
      const tmp = isChecked;
      if (!tmp) {
        const obj = sharedValue;
        if (sharedValue.get() > 0) {
          const result = sharedValue1.set(obj.get());
        }
        react(id);
        marginEnd(() => executeStateUpdate());
      }
    }
  };
  str = "";
  Button = tmp2(tmp3[12]).Button;
  if (!isChecked) {
    str = result1;
  }
  tmp24Result = undefined;
  if (isChecked) {
    let obj6 = { variant: result, reducedMotion };
    tmp24Result = tmp24(AnimatedCheckmark, obj6);
  }
  num2 = 0;
  if (isChecked) {
    num2 = 2;
  }
  obj7 = undefined;
  if (isChecked) {
    obj7 = { checked: true };
  }
  return id(View, obj4);
}
({ ScrollView: closure_4, View: hasOwnProperty } = react_native);
const jsx = Fragment.jsx;
let c8 = 16;
let closure_9 = createStyles.createStyles(() => {
  const obj = { wrapper: { flexDirection: "row", alignItems: "center", paddingBottom: nativeDefault.space.PX_8 }, scroller: { flex: 1 }, contentContainer: { flexDirection: "row", alignItems: "center" }, chipSlot: { overflow: "hidden" }, checkFrame: size, checkClip: { height: v16, overflow: "hidden" } };
  size = { width: v16, height: v16, alignItems: "flex-start", justifyContent: "center" };
  ({ flexDirection: "row", alignItems: "center", paddingBottom: nativeDefault.space.PX_8 });
  return obj;
});
let closure_10 = { code: "(function BotSuggestedActionsBarTsx1(){let[opacity,scale]=this.__closure;return{opacity:opacity.get(),transform:[{scale:scale.get()}]};})" };
let closure_11 = { code: "(function BotSuggestedActionsBarTsx2(){let[revealWidth]=this.__closure;return{width:revealWidth.get()};})" };
let closure_13 = { code: "(function BotSuggestedActionsBarTsx3(finished){let[runOnJS,onCollapseComplete,buttonId]=this.__closure;if(finished)runOnJS(onCollapseComplete)(buttonId);})" };
let closure_14 = { code: "(function BotSuggestedActionsBarTsx4(){let[enterProgress,collapseProgress,lockedWidth,measuredWidth,CHIP_SPACING]=this.__closure;const enter=enterProgress.get();const p=collapseProgress.get();const locked=lockedWidth.get();const width=measuredWidth.get();if(p===0||width===0){return{...(locked>0?{width:locked}:{}),marginEnd:CHIP_SPACING,opacity:enter,transform:[{translateY:8*(1-enter)},{scale:0.94+0.06*enter}]};}return{width:width*(1-p),marginEnd:CHIP_SPACING*(1-p),opacity:1-p,transform:[{scale:1-0.08*p}]};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/suggested_actions/native/BotSuggestedActionsBar.tsx");

export default function BotSuggestedActionsBar(suppressed) {
  let buttons;
  let intl;
  let reducedMotion;
  let useReducedMotion;
  let flag = suppressed.suppressed;
  const channel = suppressed.channel;
  if (flag === undefined) {
    flag = false;
  }
  let latestBotSuggestedActions;
  const tmp = closure_9();
  let obj = latestBotSuggestedActions(14041);
  latestBotSuggestedActions = obj.useLatestBotSuggestedActions(channel, { suppressed: flag });
  const items = [AccessibilityStore];
  const obj2 = latestBotSuggestedActions(504);
  importDefault = obj2.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  let tmp5 = null;
  if (null != latestBotSuggestedActions) {
    ({ style: tmp.wrapper, accessibilityLabel: intl.string(_modDef4499.pnnndv), children: null });
    const ComponentStateContextProvider = tmp2(8863).ComponentStateContextProvider;
    intl = tmp2(1114).intl;
    ({
      horizontal: true,
      style: null,
      showsHorizontalScrollIndicator: false,
      keyboardShouldPersistTaps: "handled",
      contentContainerStyle: null,
      children: buttons.map((button, index) => {
          let message;
          const checkedIds = latestBotSuggestedActions.checkedIds;
          return <SuggestedActionChip key={"" + latestBotSuggestedActions.message.id + ":" + arg0.id} button={arg0} index={arg1} isChecked={checkedIds.has(arg0.id)} reducedMotion={reducedMotion} onTap={latestBotSuggestedActions.onTap} onExecute={function onExecute(fn) {
            const obj = latestBotSuggestedActions(dependencyMap[11]);
            return obj.queueSuggestedActionExecution(message.message, fn);
          }} onCollapseComplete={latestBotSuggestedActions.onCollapseComplete} />;
        })
    });
    ({ scroller: obj5.style, contentContainer: obj5.contentContainerStyle } = tmp);
    buttons = latestBotSuggestedActions.buttons;
    tmp5 = <ComponentStateContextProvider message={latestBotSuggestedActions.message}>{null}</ComponentStateContextProvider>;
  }
  return tmp5;
};
