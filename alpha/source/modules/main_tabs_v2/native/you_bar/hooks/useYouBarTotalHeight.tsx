// Module ID: 12206
// Function ID: 12207
// Name: useYouBarTotalHeight
// Dependencies: [12207, 12208, 12209, 2]
// Exports: useYouBarTotalHeight

// Module 12206 (useYouBarTotalHeight)
import YouBarConstants from "YouBarConstants" /* 12207 */;
import useYouBarMargins from "useYouBarMargins" /* 12208 */;
import useConnectionBannerHeight from "useConnectionBannerHeight" /* 12209 */;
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
