// Module ID: 14598
// Function ID: 14599
// Name: useShouldPinCollectiblesEditPreview
// Dependencies: [1498, 1632, 6845, 2]
// Exports: useShouldPinCollectiblesEditPreview

// Module 14598 (useShouldPinCollectiblesEditPreview)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1498 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1632 */;
import NavigatorConstants from "NavigatorConstants" /* 6845 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/native/hooks/useShouldPinCollectiblesEditPreview.tsx");

export function useShouldPinCollectiblesEditPreview() {
  let bottom;
  let top;
  const height = useWindowDimensionsDefault().height;
  ({ top, bottom } = useSafeAreaInsetsDefault());
  useSafeAreaInsetsDefault();
  return height - NavigatorConstants.NAV_BAR_HEIGHT_MULTILINE - top - bottom >= 618;
}
