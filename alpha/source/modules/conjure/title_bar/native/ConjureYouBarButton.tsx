// Module ID: 19320
// Function ID: 19321
// Name: ConjureYouBarButton
// Dependencies: [19, 17, 12338, 21, 5398, 575, 15206, 1510, 15209, 19230, 7862, 15215, 15217, 19321, 15213, 11172, 2]

// Module 19320 (ConjureYouBarButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7862 */;
import YouBarConstants from "YouBarConstants" /* 12338 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 15206 */;
import useConjureCopyTooltipDefault from "useConjureCopyTooltip" /* 15209 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 15215 */;
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin" /* 15217 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 19230 */;
import YouBarButtonDefault from "YouBarButton" /* 19321 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let obj2;
let tmp2;
const ConjureWorkingWandDefault = tmp2(15213);
const View = react_native.View;
const YOU_BAR_BUTTON_ICON_SIZE = YouBarConstants.YOU_BAR_BUTTON_ICON_SIZE;
const jsx = Fragment.jsx;
let obj = { icon: { width: YOU_BAR_BUTTON_ICON_SIZE, height: YOU_BAR_BUTTON_ICON_SIZE }, badge: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_7 = createStyles.createStyles(obj);
const memoResult = react.memo(function ConjureYouBarButton(hasNameplate) {
  let accessibilityLabel;
  let str;
  let working;
  hasNameplate = hasNameplate.hasNameplate;
  const canUnpin = hasNameplate.canUnpin;
  let tmp = closure_7();
  const tmp4 = useConjureWandStatusDefault();
  const hasBadge = tmp4.hasBadge;
  ({ working, accessibilityLabel } = tmp4);
  let obj = hasBadge(1510);
  const isFocused = obj.useIsFocused();
  const ref = react.useRef(null);
  useConjureCopyTooltipDefault(ref, { focused: isFocused, position: "top" });
  const items = [hasBadge];
  const items1 = [hasBadge];
  const callback = react.useCallback(() => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "conjure", hasDotBadge: hasBadge };
    const tmp = trackNavButtonClickedDefault;
    tmp(obj);
    openConjureProjectsSheetDefault();
  }, items);
  const callback1 = react.useCallback(() => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "conjure", hasDotBadge: hasBadge, gesture: "long_press" };
    const tmp = trackNavButtonClickedDefault;
    tmp(obj);
    confirmConjureYouBarPinDefault(false);
  }, items1);
  YouBarButtonDefault;
  const tmp5 = hasBadge;
  if (working) {
    const obj4 = { size: YOU_BAR_BUTTON_ICON_SIZE, paused: !isFocused };
    let tmp11Result = tmp11(ConjureWorkingWandDefault, obj4);
  } else {
    const obj5 = { size: "custom", style: tmp.icon, color: str };
    str = undefined;
    const MagicWandIcon = tmp5(11172).MagicWandIcon;
    if (hasNameplate) {
      str = "white";
    }
    tmp11Result = tmp11(MagicWandIcon, obj5);
  }
  return <tmp12 ref={ref} collapsable={false}>{null}</tmp12>;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouBarButton.tsx");

export default memoResult;
