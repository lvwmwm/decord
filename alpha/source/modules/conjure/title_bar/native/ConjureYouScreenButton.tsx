// Module ID: 14589
// Function ID: 14590
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5238, 575, 14590, 1507, 14596, 10864, 14599, 14597, 1113, 4379, 14601, 2]

// Module 14589 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1507 */;
import _modDef4379 from "module_4379" /* 4379 */;
import MagicWandIcon from "MagicWandIcon" /* 10864 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14590 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14596 */;
import getIconSize from "getIconSize" /* 14597 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14599 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14601 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5238 */;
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
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4379.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
