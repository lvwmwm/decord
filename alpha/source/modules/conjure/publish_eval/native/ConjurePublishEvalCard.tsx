// Module ID: 19823
// Function ID: 19824
// Name: ConjurePublishEvalCard
// Dependencies: [19, 17, 21, 5398, 575, 5432, 10087, 10085, 11077, 5925, 19824, 1662, 5951, 1114, 4499, 7620, 11080, 5939, 8275, 7106, 2]
// Exports: default

// Module 19823 (ConjurePublishEvalCard)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import react_native from "react-native" /* 5432 */;
import timing_timing from "timing/timing" /* 5951 */;
import conjurePublishEval from "conjurePublishEval" /* 11077 */;
import react from "react" /* 19 */;
import react_native2 from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let set;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let rect;
function ScoreStar(score) {
  let StarOutlineIcon;
  let closure_129_1;
  let disabled;
  let obj4;
  let tmp2Result;
  let value;
  score = score.score;
  ({ value, disabled, onChange: closure_129_1 } = score);
  const dimension = score.dimension;
  const tmp = closure_8();
  const obj = react_native;
  const obj2 = { selected: value === score, disabled };
  const radioA11yNative = obj.useRadioA11yNative(obj2);
  if (null != value && score <= value) {
    StarOutlineIcon = tmp2(10087).StarIcon;
  } else {
    StarOutlineIcon = tmp2(10085).StarOutlineIcon;
  }
  const obj3 = {
    style: tmp.star,
    accessibilityLabel: tmp2Result.conjurePublishEvalScoreLabel(dimension, score),
    disabled,
    hitSlop: nativeDefault.space.PX_4,
    onPress() {
      return closure_1_1(score);
    },
    children: metroRequire(StarOutlineIcon, obj4)
  };
  const merged = Object.assign(radioA11yNative);
  tmp2Result = conjurePublishEval;
  const colors = nativeDefault.colors;
  obj4 = { size: "md", color: null != value && score <= value ? colors.ICON_BRAND : colors.ICON_MUTED };
  return metroRequire(React3, obj3);
}
function ScoreRow(dimension) {
  let disabled;
  let items;
  let onChange;
  let prop;
  let value;
  dimension = dimension.dimension;
  ({ value: importDefault, disabled: dependencyMap, onChange: react } = dimension);
  const tmp = closure_8();
  let obj = dimension(11077);
  const result = obj.conjurePublishEvalDimensionLabel(dimension);
  const obj2 = { style: tmp.scoreRow, children: items };
  items = [closure_6(dimension(5925).Text, { variant: "body-sm/medium", color: "text-default", children: result }), ];
  const obj3 = {
    style: tmp.stars,
    accessibilityRole: "radiogroup",
    accessibilityLabel: result,
    children: prop.map((score) => {
      const obj = { dimension, score, value: importDefault, disabled: dependencyMap, onChange: react };
      return metroRequire(ScoreStar, obj, score);
    })
  };
  prop = dimension(19824).CONJURE_PUBLISH_RATINGS;
  items[1] = closure_6(closure_5, obj3);
  return closure_7(closure_5, obj2);
}
({ Pressable: closure_4, View: hasOwnProperty } = react_native2);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { card: obj2, header: obj3, dismiss: rect, scores: obj4, scoreRow: obj5, stars: { flexDirection: "row" }, star: obj6 };
obj2 = { gap: nativeDefault.space.PX_12, padding: nativeDefault.space.PX_16, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
createStyles = createStyles.createStyles;
obj3 = { gap: nativeDefault.space.PX_4, paddingRight: nativeDefault.space.PX_32 };
rect = { position: "absolute", top: nativeDefault.space.PX_4, right: nativeDefault.space.PX_4 };
obj4 = { gap: nativeDefault.space.PX_4 };
obj5 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
obj6 = { padding: nativeDefault.space.PX_6 };
let closure_8 = createStyles(obj);
let closure_11 = { code: "(function ConjurePublishEvalCardTsx1(){let[entered,ENTER_OFFSET]=this.__closure;return{opacity:entered.get(),transform:[{translateY:(1-entered.get())*ENTER_OFFSET}]};})" };
let result = size.fileFinishedImporting("modules/conjure/publish_eval/native/ConjurePublishEvalCard.tsx");

export default function ConjurePublishEvalCard(pending) {
  let IconButton;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let items3;
  let items4;
  let items5;
  let items6;
  let obj27;
  let tmp7;
  let tmp8;
  let tmp9;
  let conjurePublishEvalForm;
  pending = pending.pending;
  const tmp = closure_8();
  let obj = conjurePublishEvalForm(11077);
  conjurePublishEvalForm = obj.useConjurePublishEvalForm(pending);
  const obj2 = conjurePublishEvalForm(1662);
  const sharedValue = obj2.useSharedValue(0);
  let items = [sharedValue];
  const effect = react.useEffect(() => {
    let Easing;
    set = sharedValue.set;
    let obj = { duration: 240, easing: Easing.out(_mod1662.Easing.ease) };
    const withTiming = timing_timing.withTiming;
    timing_timing;
    Easing = _mod1662.Easing;
    const result = set(withTiming(1, obj));
    return () => {
      const obj = conjurePublishEvalForm(dependencyMap[11]);
      return obj.cancelAnimation(sharedValue);
    };
  }, items);
  const items1 = [closure_11, sharedValue, 10];
  let c0;
  let c1;
  [tmp7, tmp8, tmp9] = items1;
  const obj3 = conjurePublishEvalForm(1662);
  class ConjurePublishEvalCardTsx1 {
    constructor() {
      let items;
      const obj = { opacity: _undefined.get(), transform: items };
      items = [{ translateY: (1 - _undefined.get()) * c1 }];
      ({ translateY: (1 - _undefined.get()) * c1 });
      return obj;
    }
  }
  const items2 = [tmp8, tmp9];
  ConjurePublishEvalCardTsx1.__closure = items2;
  ConjurePublishEvalCardTsx1.__workletHash = 7883000829673;
  ConjurePublishEvalCardTsx1.__initData = tmp7;
  const animatedStyle = obj3.useAnimatedStyle(ConjurePublishEvalCardTsx1);
  const obj4 = { style: items3, children: items5 };
  items3 = [tmp.card, animatedStyle];
  const obj5 = { style: tmp.header, children: items4 };
  const View = sharedValue(1662).View;
  const obj6 = { variant: "heading-md/semibold", children: intl.string(sharedValue(4499).GVLtfq) };
  const Heading = tmp2(5925).Heading;
  intl = tmp2(1114).intl;
  items4 = [closure_6(Heading, obj6), ];
  const obj7 = { variant: "body-sm/normal", color: "text-muted", children: intl2.string(sharedValue(4499)["Zj4E+A"]) };
  const Text = tmp2(5925).Text;
  intl2 = tmp2(1114).intl;
  items4[1] = closure_6(Text, obj7);
  items5 = [closure_7(closure_5, obj5), , , , , ];
  const dimensions = conjurePublishEvalForm.dimensions;
  const obj8 = { style: tmp.scores, children: items6 };
  items6 = [
    dimensions.map((dimension) => {
      conjurePublishEvalForm = dimension;
      const obj = {
        dimension,
        value: conjurePublishEvalForm.scores[dimension],
        disabled: conjurePublishEvalForm.submitting,
        onChange(arg0) {
          return conjurePublishEvalForm.setScore(dimension, arg0);
        }
      };
      return closure_1_6(ScoreRow, obj, dimension);
    }),

  ];
  const obj9 = { variant: "body-xs/normal", color: "text-muted", children: intl3.string(sharedValue(4499).BvaFUc) };
  const Text2 = tmp2(5925).Text;
  intl3 = tmp2(1114).intl;
  items6[1] = closure_6(Text2, obj9);
  items5[1] = closure_7(closure_5, obj8);
  const obj11 = { label: intl4.string(sharedValue(4499).d28g0o), placeholder: intl5.string(sharedValue(4499).EBB7lL), maxLength: conjurePublishEvalForm(11080).CONJURE_PUBLISH_EVAL_FEEDBACK_MAX_LENGTH, value: null, onChange: null, disabled: null };
  const TextArea = tmp2(7620).TextArea;
  intl4 = tmp2(1114).intl;
  intl5 = tmp2(1114).intl;
  ({ feedback: obj10.value, setFeedback: obj10.onChange, submitting: obj10.disabled } = conjurePublishEvalForm);
  items5[2] = closure_6(TextArea, obj11);
  let tmp14Result = null;
  const tmp11 = closure_7;
  const tmp12 = sharedValue;
  const tmp13 = closure_5;
  if (null != conjurePublishEvalForm.error) {
    const obj13 = { variant: "body-sm/normal", color: "text-feedback-critical", accessibilityRole: "alert", children: conjurePublishEvalForm.error };
    tmp14Result = tmp14(tmp2(5925).Text, obj13);
  }
  items5[3] = tmp14Result;
  const obj25 = { variant: "primary", text: intl6.string(tmp12(4499).CYQood), disabled: !conjurePublishEvalForm.canSubmit, loading: null, onPress: null };
  const Button = tmp2(5939).Button;
  intl6 = tmp2(1114).intl;
  ({ submitting: obj12.loading, submit: obj12.onPress } = conjurePublishEvalForm);
  items5[4] = closure_6(Button, obj25);
  const obj26 = { style: tmp.dismiss, children: closure_6(IconButton, obj27) };
  obj27 = { variant: "tertiary", size: "sm", icon: closure_6(conjurePublishEvalForm(7106).XSmallIcon, { size: "sm" }), disabled: null, onPress: null, accessibilityLabel: intl7.string(conjurePublishEvalForm(1114).t.WAI6xu) };
  IconButton = tmp2(8275).IconButton;
  ({ submitting: obj14.disabled, dismiss: obj14.onPress } = conjurePublishEvalForm);
  intl7 = tmp2(1114).intl;
  items5[5] = closure_6(tmp13, obj26);
  return tmp11(View, obj4);
};
