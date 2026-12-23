// Module ID: 17673
// Function ID: 17674
// Name: useYouBarTotalHeight
// Dependencies: [17670, 17669, 17674, 2]
// Exports: useYouBarTotalHeight

// Module 17673 (useYouBarTotalHeight)
import useYouBarMargins from "useYouBarMargins" /* 17669 */;
import YouBarConstants from "YouBarConstants" /* 17670 */;
import useConnectionBannerHeight from "useConnectionBannerHeight" /* 17674 */;
import size from "module_2" /* 2 */;

const YOU_BAR_HEIGHT = YouBarConstants.YOU_BAR_HEIGHT;
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/you_bar/hooks/useYouBarTotalHeight.tsx");

export function useYouBarTotalHeight(arg0) {
  let num = arg0;
  if (arg0 === undefined) {
    num = 0;
  }
  const obj = useYouBarMargins;
  const youBarBottomMargin = obj.useYouBarBottomMargin();
  const obj2 = useConnectionBannerHeight;
  return youBarBottomMargin + YOU_BAR_HEIGHT + obj2.useConnectionBannerHeight() + num;
}
