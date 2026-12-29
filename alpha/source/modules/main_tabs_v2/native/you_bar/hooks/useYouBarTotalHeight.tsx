// Module ID: 12188
// Function ID: 12189
// Name: useYouBarTotalHeight
// Dependencies: [12189, 12190, 12191, 2]
// Exports: useYouBarTotalHeight

// Module 12188 (useYouBarTotalHeight)
import YouBarConstants from "YouBarConstants" /* 12189 */;
import useYouBarMargins from "useYouBarMargins" /* 12190 */;
import useConnectionBannerHeight from "useConnectionBannerHeight" /* 12191 */;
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
