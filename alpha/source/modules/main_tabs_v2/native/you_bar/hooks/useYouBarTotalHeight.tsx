// Module ID: 12337
// Function ID: 12338
// Name: useYouBarTotalHeight
// Dependencies: [12338, 12339, 12340, 2]
// Exports: useYouBarTotalHeight

// Module 12337 (useYouBarTotalHeight)
import YouBarConstants from "YouBarConstants" /* 12338 */;
import useYouBarMargins from "useYouBarMargins" /* 12339 */;
import useConnectionBannerHeight from "useConnectionBannerHeight" /* 12340 */;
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
