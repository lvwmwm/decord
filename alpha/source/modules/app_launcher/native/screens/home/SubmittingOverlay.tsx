// Module ID: 12775
// Function ID: 12776
// Name: SubmittingOverlay
// Dependencies: [21, 5154, 575, 1657, 5683, 5689, 5703, 2]
// Exports: SubmittingOverlay

// Module 12775 (SubmittingOverlay)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _mod1657 from "module_1657" /* 1657 */;
import spring_spring from "spring/spring" /* 5683 */;
import springPresets from "springPresets" /* 5689 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

const _modDef1657 = _mod1657;
let num;

let tmp2;
const ButtonEllipsis = tmp2(5703);
const jsx = Fragment.jsx;
let obj = { ellipsis: { backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM, justifyContent: "center", alignItems: "center" } };
({ backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM, justifyContent: "center", alignItems: "center" });
let closure_4 = createStyles.createStyles(obj);
let closure_5 = { code: "(function SubmittingOverlayTsx1(){let[withSpring,submitting,SUBTLE_SPRING]=this.__closure;return{opacity:withSpring(submitting?1:0,SUBTLE_SPRING,'animate-always')};})" };
const result = size.fileFinishedImporting("modules/app_launcher/native/screens/home/SubmittingOverlay.tsx");

export function SubmittingOverlay(submitting) {
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  submitting = submitting.submitting;
  const style = submitting.style;
  let tmp = closure_4();
  const items = [closure_5, , , ];
  const useAnimatedStyle = _mod1657.useAnimatedStyle;
  _mod1657;
  items[1] = spring_spring.withSpring;
  items[2] = submitting;
  items[3] = springPresets.SUBTLE_SPRING;
  let c0;
  let c1;
  let c2;
  [tmp5, tmp6, tmp7, tmp8] = items;
  class SubmittingOverlayTsx1 {
    constructor() {
      num = 0;
      tmp = closure_0;
      if (closure_1) {
        num = 1;
      }
      obj = { opacity: tmp(num, closure_2, "animate-always") };
      return obj;
    }
  }
  const items1 = [tmp6, tmp7, tmp8];
  SubmittingOverlayTsx1.__closure = items1;
  SubmittingOverlayTsx1.__workletHash = 16951680167717;
  SubmittingOverlayTsx1.__initData = tmp5;
  const animatedStyle = useAnimatedStyle(SubmittingOverlayTsx1);
  const items2 = [style, tmp.ellipsis, animatedStyle];
  const View = _modDef1657.View;
  if (submitting) {
    submitting = tmp10(ButtonEllipsis.Ellipsis, { variant: "active", size: "md" });
  }
  return <View style={items2}>{submitting}</View>;
}
