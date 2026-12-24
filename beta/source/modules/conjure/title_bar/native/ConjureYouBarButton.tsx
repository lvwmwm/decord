// Module ID: 19186
// Function ID: 19187
// Name: ConjureYouBarButton
// Dependencies: [19, 17668, 21, 5396, 575, 15019, 1510, 19098, 7859, 15030, 15035, 19187, 15028, 11141, 2]

// Module 19186 (ConjureYouBarButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7859 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 15019 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 15030 */;
import confirmConjureYouBarPinDefault from "confirmConjureYouBarPin" /* 15035 */;
import YouBarConstants from "YouBarConstants" /* 17668 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 19098 */;
import YouBarButtonDefault from "YouBarButton" /* 19187 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let obj2;
let tmp2;
const ConjureWorkingWandDefault = tmp2(15028);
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
    const MagicWandIcon = tmp5(11141).MagicWandIcon;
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
