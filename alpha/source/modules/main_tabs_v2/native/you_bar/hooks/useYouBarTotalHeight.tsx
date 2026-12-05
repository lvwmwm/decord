// Module ID: 17070
// Function ID: 17071
// Name: useYouBarTotalHeight
// Dependencies: [17067, 17066, 17071, 2]
// Exports: useYouBarTotalHeight

// Module 17070 (useYouBarTotalHeight)
import useYouBarMargins from "useYouBarMargins" /* 17066 */;
import YouBarConstants from "YouBarConstants" /* 17067 */;
import useConnectionBannerHeight from "useConnectionBannerHeight" /* 17071 */;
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
