// Module ID: 14275
// Function ID: 14276
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5044, 575, 14276, 1503, 14282, 11497, 14285, 14283, 1112, 4246, 14287, 2]

// Module 14275 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1503 */;
import _modDef4246 from "module_4246" /* 4246 */;
import MagicWandIcon from "MagicWandIcon" /* 11497 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14276 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14282 */;
import getIconSize from "getIconSize" /* 14283 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14285 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14287 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5044 */;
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
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4246.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
