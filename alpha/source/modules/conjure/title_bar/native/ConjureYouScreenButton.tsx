// Module ID: 14334
// Function ID: 14335
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5154, 575, 14335, 1505, 14341, 10645, 14344, 14342, 1112, 4356, 14346, 2]

// Module 14334 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1505 */;
import _modDef4356 from "module_4356" /* 4356 */;
import MagicWandIcon from "MagicWandIcon" /* 10645 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14335 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14341 */;
import getIconSize from "getIconSize" /* 14342 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14344 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14346 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5154 */;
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
  const intl = tmp5(1112).intl;
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4356.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
