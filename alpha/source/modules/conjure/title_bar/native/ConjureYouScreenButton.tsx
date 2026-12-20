// Module ID: 14856
// Function ID: 14857
// Name: ConjureYouScreenButton
// Dependencies: [19, 21, 5299, 575, 14857, 1509, 14863, 10984, 14866, 14864, 1114, 4434, 14868, 2]

// Module 14856 (ConjureYouScreenButton)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1509 */;
import _modDef4434 from "module_4434" /* 4434 */;
import MagicWandIcon from "MagicWandIcon" /* 10984 */;
import useConjureWandStatusDefault from "useConjureWandStatus" /* 14857 */;
import YouScreenNavIconDefault from "YouScreenNavIcon" /* 14863 */;
import getIconSize from "getIconSize" /* 14864 */;
import ConjureWorkingWandDefault from "ConjureWorkingWand" /* 14866 */;
import openConjureProjectsSheetDefault from "openConjureProjectsSheet" /* 14868 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5299 */;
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
  return <tmp8 IconComponent={MagicWandIcon.MagicWandIcon} icon={tmp7Result} accessibilityLabel={accessibilityLabel} label={intl.string(_modDef4434.uk6jhJ)} onPress={openConjureProjectsSheetDefault} showRedDot={hasBadge} dotStyle={tmp.dot} />;
});
const result = size.fileFinishedImporting("modules/conjure/title_bar/native/ConjureYouScreenButton.tsx");

export default memoResult;
