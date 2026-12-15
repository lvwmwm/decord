// Module ID: 14628
// Function ID: 14629
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5244, 575, 14629, 1507, 14635, 10892, 14638, 14636, 1113, 4381, 14640, 2]

// Module 14628 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1507 */;
import _modDef4381 from "module_4381" /* 4381 */;
import MagicWandIcon from "MagicWandIcon" /* 10892 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14629 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14635 */;
import getIconSize from "getIconSize" /* 14636 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14638 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14640 */;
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
