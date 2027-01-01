// Module ID: 15205
// Function ID: 15206
// Name: ConjureYouScreenButton
// Dependencies: [19, 17, 21, 5398, 575, 15206, 1510, 15209, 15210, 11172, 15213, 15211, 1114, 4499, 15215, 2]

// Module 15205 (ConjureYouScreenButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1510 */;
import _modDef4499 from "module_4499" /* 4499 */;
import MagicWandIcon from "MagicWandIcon" /* 11172 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 15206 */;
import useConjureCopyTooltipDefault from "useConjureCopyTooltip" /* 15209 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 15210 */;
import getIconSize from "getIconSize" /* 15211 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 15213 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 15215 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let obj2;
const View = react_native.View;
const jsx = Fragment.jsx;
let obj = { dot: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_6 = createStyles.createStyles(obj);
const memoResult = react.memo(function ConjureYouScreenButton() {
  let accessibilityLabel;
  let hasBadge;
  let intl;
  let tmp9Result;
  let working;
  const tmp = closure_6();
  ({ working, hasBadge, accessibilityLabel } = useConjureWandStatusDefault());
  useConjureWandStatusDefault();
  const obj = Link;
  const isFocused = obj.useIsFocused();
  const ref = react.useRef(null);
  useConjureCopyTooltipDefault(ref, { focused: isFocused, position: "top" });
  ({ IconComponent: MagicWandIcon.MagicWandIcon, icon: tmp9Result, accessibilityLabel, label: intl.string(_modDef4499.uk6jhJ), onPress: openConjureProjectsSheetDefault, showRedDot: hasBadge, dotStyle: tmp.dot });
  YouScreenNavIconDefault;
  tmp9Result = undefined;
  if (working) {
    const obj4 = { size: getIconSize.ICON_SIZE.md, paused: !isFocused };
    const tmp2Result = ConjureWorkingWandDefault;
    tmp9Result = tmp9(tmp2Result, obj4);
  }
  intl = tmp5(1114).intl;
  return <tmp10 ref={ref} collapsable={false}>{null}</tmp10>;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
