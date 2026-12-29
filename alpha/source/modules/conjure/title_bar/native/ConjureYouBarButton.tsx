// Module ID: 19232
// Function ID: 19233
// Name: ConjureYouBarButton
// Dependencies: [19, 12189, 21, 5398, 575, 15092, 1510, 19144, 7862, 15103, 15108, 19233, 15101, 11147, 2]

// Module 19232 (ConjureYouBarButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7862 */;
import YouBarConstants from "YouBarConstants" /* 12189 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 15092 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 15103 */;
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin" /* 15108 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 19144 */;
import YouBarButtonDefault from "YouBarButton" /* 19233 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let obj2;
let tmp2;
const ConjureWorkingWandDefault = tmp2(15101);
const YOU_BAR_BUTTON_ICON_SIZE = YouBarConstants.YOU_BAR_BUTTON_ICON_SIZE;
const jsx = Fragment.jsx;
let obj = { icon: { width: YOU_BAR_BUTTON_ICON_SIZE, height: YOU_BAR_BUTTON_ICON_SIZE }, badge: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_6 = createStyles.createStyles(obj);
const memoResult = react.memo(function ConjureYouBarButton(hasNameplate) {
  let accessibilityLabel;
  let str;
  let tmp9Result;
  let working;
  hasNameplate = hasNameplate.hasNameplate;
  const canUnpin = hasNameplate.canUnpin;
  let tmp = closure_6();
  const tmp4 = useConjureWandStatusDefault();
  const hasBadge = tmp4.hasBadge;
  ({ working, accessibilityLabel } = tmp4);
  let obj = hasBadge(1510);
  const items = [hasBadge];
  const isFocused = obj.useIsFocused();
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
    const obj3 = { size: YOU_BAR_BUTTON_ICON_SIZE, paused: !isFocused };
    tmp9Result = tmp9(ConjureWorkingWandDefault, obj3);
  } else {
    const obj4 = { size: "custom", style: tmp.icon, color: str };
    str = undefined;
    const MagicWandIcon = tmp5(11147).MagicWandIcon;
    if (hasNameplate) {
      str = "white";
    }
    tmp9Result = tmp9(MagicWandIcon, obj4);
  }
  let tmp13;
  if (canUnpin) {
    tmp13 = callback1;
  }
  return <tmp10 hasNameplate={hasNameplate} icon={tmp9Result} hasBadge={hasBadge} badgeStyle={tmp.badge} onPress={callback} onLongPress={tmp13} accessibilityLabel={accessibilityLabel} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouBarButton.tsx");

export default memoResult;
