// Module ID: 15477
// Function ID: 15478
// Name: useShouldPinCollectiblesEditPreview
// Dependencies: [1503, 1637, 7109, 2]
// Exports: useShouldPinCollectiblesEditPreview

// Module 15477 (useShouldPinCollectiblesEditPreview)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1637 */;
import NavigatorConstants from "NavigatorConstants" /* 7109 */;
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
