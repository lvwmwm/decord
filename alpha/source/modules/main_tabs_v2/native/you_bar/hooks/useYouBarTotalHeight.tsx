// Module ID: 12326
// Function ID: 12327
// Name: useYouBarTotalHeight
// Dependencies: [12327, 12328, 12329, 2]
// Exports: useYouBarTotalHeight

// Module 12326 (useYouBarTotalHeight)
import YouBarConstants from "YouBarConstants" /* 12327 */;
import useYouBarMargins from "useYouBarMargins" /* 12328 */;
import useConnectionBannerHeight from "useConnectionBannerHeight" /* 12329 */;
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
