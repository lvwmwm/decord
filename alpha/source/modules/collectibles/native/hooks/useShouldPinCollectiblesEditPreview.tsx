// Module ID: 14852
// Function ID: 14853
// Name: useShouldPinCollectiblesEditPreview
// Dependencies: [1500, 1634, 6937, 2]
// Exports: useShouldPinCollectiblesEditPreview

// Module 14852 (useShouldPinCollectiblesEditPreview)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1500 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1634 */;
import NavigatorConstants from "NavigatorConstants" /* 6937 */;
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
