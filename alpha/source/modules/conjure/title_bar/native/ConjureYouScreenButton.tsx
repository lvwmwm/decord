// Module ID: 14623
// Function ID: 14624
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5244, 575, 14624, 1507, 14630, 10888, 14633, 14631, 1113, 4381, 14635, 2]

// Module 14623 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1507 */;
import _modDef4381 from "module_4381" /* 4381 */;
import MagicWandIcon from "MagicWandIcon" /* 10888 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14624 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14630 */;
import getIconSize from "getIconSize" /* 14631 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14633 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14635 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5244 */;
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
  const intl = tmp5(1113).intl;
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4381.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
