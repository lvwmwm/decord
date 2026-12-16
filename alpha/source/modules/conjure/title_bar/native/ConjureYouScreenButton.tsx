// Module ID: 14714
// Function ID: 14715
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5310, 575, 14715, 1508, 14721, 10969, 14724, 14722, 1114, 4451, 14726, 2]

// Module 14714 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1508 */;
import _modDef4451 from "module_4451" /* 4451 */;
import MagicWandIcon from "MagicWandIcon" /* 10969 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14715 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14721 */;
import getIconSize from "getIconSize" /* 14722 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14724 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14726 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5310 */;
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
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4451.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
