// Module ID: 19188
// Function ID: 19189
// Name: ConjureYouBarButton
// Dependencies: [19, 17670, 21, 5398, 575, 15021, 1510, 19100, 7861, 15032, 15037, 19189, 15030, 11143, 2]

// Module 19188 (ConjureYouBarButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 15021 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 15032 */;
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin" /* 15037 */;
import YouBarConstants from "YouBarConstants" /* 17670 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 19100 */;
import YouBarButtonDefault from "YouBarButton" /* 19189 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let obj2;
let tmp2;
const ConjureWorkingWandDefault = tmp2(15030);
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
    const MagicWandIcon = tmp5(11143).MagicWandIcon;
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
