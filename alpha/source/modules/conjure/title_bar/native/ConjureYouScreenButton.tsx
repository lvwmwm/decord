// Module ID: 14606
// Function ID: 14607
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5242, 575, 14607, 1507, 14613, 10875, 14616, 14614, 1113, 4381, 14618, 2]

// Module 14606 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1507 */;
import _modDef4381 from "module_4381" /* 4381 */;
import MagicWandIcon from "MagicWandIcon" /* 10875 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14607 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14613 */;
import getIconSize from "getIconSize" /* 14614 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14616 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14618 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5242 */;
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
