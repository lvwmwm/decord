// Module ID: 14755
// Function ID: 14756
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5315, 575, 14756, 1509, 14762, 10981, 14765, 14763, 1114, 4454, 14767, 2]

// Module 14755 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1509 */;
import _modDef4454 from "module_4454" /* 4454 */;
import MagicWandIcon from "MagicWandIcon" /* 10981 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14756 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14762 */;
import getIconSize from "getIconSize" /* 14763 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14765 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14767 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let obj2;
const jsx = Fragment.jsx;
let obj = { dot: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_4 = createStyles.createStyles(obj);
const memoResult = react.memo(function ConjureYouScreenButton() {
  let accessibilityLabel;
  let hasBadge;
  let working;
  const tmp = closure_4();
  ({ working, hasBadge, accessibilityLabel } = useConjureWandStatusDefault());
  useConjureWandStatusDefault();
  const obj = Link;
  const isFocused = obj.useIsFocused();
  YouScreenNavIconDefault;
  let tmp7Result;
  if (working) {
    const obj3 = { size: getIconSize.ICON_SIZE.md, paused: !isFocused };
    const tmp2Result = ConjureWorkingWandDefault;
    tmp7Result = tmp7(tmp2Result, obj3);
  }
  const intl = tmp5(1114).intl;
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4454.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
