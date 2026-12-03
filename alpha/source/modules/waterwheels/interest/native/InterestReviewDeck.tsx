// Module ID: 18620
// Function ID: 18621
// Name: InterestReviewDeck
// Dependencies: [19, 17, 18270, 21, 5154, 575, 1657, 5698, 6599, 5666, 6926, 1710, 5656, 1112, 2711, 18297, 5672, 5686, 2]
// Exports: default

// Module 18620 (InterestReviewDeck)
import nativeDefault from "native" /* 575 */;
import _mod1710 from "module_1710" /* 1710 */;
import timing_timing from "timing/timing" /* 5698 */;
import timingPresets from "timingPresets" /* 6599 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6926 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18270 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let set;

let StyleSheet;
let closure_4;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let rect;
({ View: closure_4, StyleSheet } = react_native);
const MAX_SELECTIONS = InterestGamePickerConstants.MAX_SELECTIONS;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { root: obj2, deck: rect, footer: obj3, button: obj4 };
obj2 = {};
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
rect = { position: "absolute", left: 0, right: 0, bottom: 0, gap: nativeDefault.space.PX_24 };
obj3 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: nativeDefault.space.PX_16 };
obj4 = { minWidth: nativeDefault.space.PX_96 + nativeDefault.space.PX_16 };
let closure_8 = createStyles(obj);
let closure_9 = { code: "(function InterestReviewDeckTsx1(){let[progress,tokens]=this.__closure;return{opacity:progress.get(),transform:[{translateY:(1-progress.get())*tokens.space.PX_32}]};})" };
let closure_10 = { code: "(function InterestReviewDeckTsx2(event){let[DECK_SWIPE_DISMISS_DISTANCE,scheduleOnRN,onDismiss]=this.__closure;if(event.translationY>DECK_SWIPE_DISMISS_DISTANCE){scheduleOnRN(onDismiss);}})" };
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestReviewDeck.tsx");

export default function InterestReviewDeck(onDismiss) {
  let Button;
  let View;
  let canContinue;
  let games;
  let intl;
  let intl2;
  let intl3;
  let items4;
  let items5;
  let items6;
  let items7;
  let obj11;
  let obj5;
  let obj9;
  let onNext;
  let onRemove;
  let reduceMotion;
  let safeAreaBottom;
  let tmp10;
  let tmp11;
  let tmp12;
  ({ games, reduceMotion } = onDismiss);
  onDismiss = onDismiss.onDismiss;
  let sharedValue;
  ({ safeAreaBottom, canContinue, onRemove, onNext } = onDismiss);
  const tmp = closure_8();
  const tmp2 = reduceMotion;
  const tmp3 = sharedValue;
  const tmp4 = reduceMotion(sharedValue[6]);
  let num = 0;
  const useSharedValue = tmp4.useSharedValue;
  if (reduceMotion) {
    num = 1;
  }
  sharedValue = useSharedValue(num);
  let obj = react;
  let items = [sharedValue, reduceMotion];
  const effect = react.useEffect(() => {
    let num = 1;
    set = sharedValue.set;
    if (!reduceMotion) {
      const obj = timing_timing;
      num = obj.withTiming(1, timingPresets.timingFast);
    }
    const result = set(num);
  }, items);
  onDismiss(tmp3[9])(() => {
    onDismiss();
    return true;
  });
  let items1 = [closure_9, sharedValue, ];
  const useAnimatedStyle = tmp2(tmp3[6]).useAnimatedStyle;
  tmp2(tmp3[6]);
  items1[2] = onDismiss(tmp3[5]);
  let c0;
  let c1;
  [tmp10, tmp11, tmp12] = items1;
  class InterestReviewDeckTsx1 {
    constructor() {
      let items;
      const obj = { opacity: _undefined.get(), transform: items };
      items = [{ translateY: (1 - _undefined.get()) * _undefined2.space.PX_32 }];
      ({ translateY: (1 - _undefined.get()) * _undefined2.space.PX_32 });
      return obj;
    }
  }
  const items2 = [tmp11, tmp12];
  InterestReviewDeckTsx1.__closure = items2;
  InterestReviewDeckTsx1.__workletHash = 7938456947043;
  InterestReviewDeckTsx1.__initData = tmp10;
  const items3 = [onDismiss];
  const animatedStyle = useAnimatedStyle(InterestReviewDeckTsx1);
  const obj2 = { style: tmp.root, accessibilityViewIsModal: true, children: items4 };
  const memo = obj.useMemo(() => {
    let tmp2;
    let tmp3;
    let tmp4;
    let tmp5;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const activeOffsetYResult = PanResult.activeOffsetY(18);
    const items = [closure_10, 60, , ];
    const onEnd = activeOffsetYResult.failOffsetX([-12, 12]).onEnd;
    activeOffsetYResult.failOffsetX([-12, 12]);
    items[2] = _mod1710.scheduleOnRN;
    items[3] = onDismiss;
    let c0;
    let c1;
    let c2;
    [tmp2, tmp3, tmp4, tmp5] = items;
    class InterestReviewDeckTsx2 {
      constructor(arg0) {
        if (arg0.translationY > closure_0) {
          tmp = closure_1;
          tmp2 = closure_2;
          tmp3 = closure_1(closure_2);
        }
        return;
      }
    }
    const items1 = [tmp3, tmp4, tmp5];
    InterestReviewDeckTsx2.__closure = items1;
    InterestReviewDeckTsx2.__workletHash = 3498213851535;
    InterestReviewDeckTsx2.__initData = tmp2;
    return onEnd(InterestReviewDeckTsx2);
  }, items3);
  const obj3 = { onDismiss, accessibilityLabel: intl.string(onDismiss(tmp3[14]).e2w2u2) };
  const Backdrop = tmp2(tmp3[12]).Backdrop;
  intl = tmp2(tmp3[13]).intl;
  items4 = [closure_6(Backdrop, obj3), ];
  const obj4 = { gesture: memo, children: closure_7(View, obj5) };
  const GestureDetector = tmp2(tmp3[10]).GestureDetector;
  obj5 = { style: items5, children: items6 };
  items5 = [tmp.deck, , ];
  const obj6 = { paddingBottom: Math.max(safeAreaBottom, onDismiss(tmp3[5]).space.PX_16) };
  View = tmp7(tmp3[6]).View;
  items5[1] = obj6;
  items5[2] = animatedStyle;
  items6 = [closure_6(onDismiss(tmp3[15]), { games, onRemove, deck: true }), ];
  const obj7 = { style: tmp.footer, children: items7 };
  const obj8 = { variant: "body-sm/medium", color: "text-muted", children: intl2.format(onDismiss(tmp3[14]).v9v0uY, obj9) };
  const Text = tmp2(tmp3[16]).Text;
  intl2 = tmp2(tmp3[13]).intl;
  obj9 = { count: games.length, max: MAX_SELECTIONS };
  items7 = [closure_6(Text, obj8), ];
  const obj10 = { style: tmp.button, children: closure_6(Button, obj11) };
  obj11 = { text: intl3.string(tmp2(tmp3[13]).t.PDTjLN), disabled: !canContinue, onPress: onNext, variant: "primary", size: "lg" };
  Button = tmp2(tmp3[17]).Button;
  intl3 = tmp2(tmp3[13]).intl;
  items7[1] = closure_6(closure_4, obj10);
  items6[1] = closure_7(closure_4, obj7);
  items4[1] = closure_6(GestureDetector, obj4);
  return closure_7(closure_4, obj2);
};
