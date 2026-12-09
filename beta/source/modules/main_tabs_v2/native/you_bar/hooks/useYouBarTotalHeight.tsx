// Module ID: 17120
// Function ID: 17121
// Name: useYouBarTotalHeight
// Dependencies: [17117, 17116, 17121, 2]
// Exports: useYouBarTotalHeight

// Module 17120 (useYouBarTotalHeight)
import useYouBarMargins from "useYouBarMargins" /* 17116 */;
import YouBarConstants from "YouBarConstants" /* 17117 */;
import useConnectionBannerHeight from "useConnectionBannerHeight" /* 17121 */;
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
