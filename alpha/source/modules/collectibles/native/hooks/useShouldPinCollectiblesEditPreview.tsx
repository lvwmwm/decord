// Module ID: 15021
// Function ID: 15022
// Name: useShouldPinCollectiblesEditPreview
// Dependencies: [1502, 1636, 7028, 2]
// Exports: useShouldPinCollectiblesEditPreview

// Module 15021 (useShouldPinCollectiblesEditPreview)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import NavigatorConstants from "NavigatorConstants" /* 7028 */;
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
