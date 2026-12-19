// Module ID: 15121
// Function ID: 15122
// Name: useShouldPinCollectiblesEditPreview
// Dependencies: [1502, 1636, 7010, 2]
// Exports: useShouldPinCollectiblesEditPreview

// Module 15121 (useShouldPinCollectiblesEditPreview)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import NavigatorConstants from "NavigatorConstants" /* 7010 */;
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
