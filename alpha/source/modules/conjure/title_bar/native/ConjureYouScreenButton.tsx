// Module ID: 14716
// Function ID: 14717
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5310, 575, 14717, 1508, 14723, 10971, 14726, 14724, 1114, 4451, 14728, 2]

// Module 14716 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1508 */;
import _modDef4451 from "module_4451" /* 4451 */;
import MagicWandIcon from "MagicWandIcon" /* 10971 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14717 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14723 */;
import getIconSize from "getIconSize" /* 14724 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14726 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14728 */;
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
