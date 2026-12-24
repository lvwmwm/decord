// Module ID: 15030
// Function ID: 15031
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5398, 575, 15031, 1510, 15037, 11146, 15040, 15038, 1114, 4499, 15042, 2]

// Module 15030 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1510 */;
import _modDef4499 from "module_4499" /* 4499 */;
import MagicWandIcon from "MagicWandIcon" /* 11146 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 15031 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 15037 */;
import getIconSize from "getIconSize" /* 15038 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 15040 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 15042 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5398 */;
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
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4499.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
