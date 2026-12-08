// Module ID: 14520
// Function ID: 14521
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5189, 575, 14521, 1506, 14527, 10809, 14530, 14528, 1113, 4340, 14532, 2]

// Module 14520 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1506 */;
import _modDef4340 from "module_4340" /* 4340 */;
import MagicWandIcon from "MagicWandIcon" /* 10809 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14521 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14527 */;
import getIconSize from "getIconSize" /* 14528 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14530 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14532 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5189 */;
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
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4340.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
