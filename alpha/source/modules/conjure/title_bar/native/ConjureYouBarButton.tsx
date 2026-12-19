// Module ID: 19060
// Function ID: 19061
// Name: ConjureYouBarButton
// Dependencies: [19, 17545, 21, 5299, 575, 14856, 1509, 18972, 7761, 14867, 14872, 19061, 14865, 10984, 2]

// Module 19060 (ConjureYouBarButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7761 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14856 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14867 */;
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin" /* 14872 */;
import YouBarConstants from "YouBarConstants" /* 17545 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 18972 */;
import YouBarButtonDefault from "YouBarButton" /* 19061 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let obj2;
let tmp2;
const ConjureWorkingWandDefault = tmp2(14865);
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
  let obj = hasBadge(1509);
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
    const MagicWandIcon = tmp5(10984).MagicWandIcon;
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
