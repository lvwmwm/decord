// Module ID: 20083
// Function ID: 20084
// Name: useSearchHostSurface
// Dependencies: [20021, 1510, 5917, 575, 2]
// Exports: useSearchHostSurfaceColor

// Module 20083 (useSearchHostSurface)
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1510 */;
import useToken2 from "useToken" /* 5917 */;
import SearchNavigatorConstants from "SearchNavigatorConstants" /* 20021 */;
import size from "module_2" /* 2 */;

const SearchNavigatorScreens = SearchNavigatorConstants.SearchNavigatorScreens;
const result = size.fileFinishedImporting("modules/intelligence_layer/search/native/useSearchHostSurface.tsx");

export function useSearchHostSurfaceColor() {
  let MOBILE_ACTIONSHEET_BACKGROUND;
  const obj = Link;
  const route = obj.useRoute();
  const useToken = useToken2.useToken;
  useToken2;
  if (route.name === SearchNavigatorScreens.SEARCH_TABS) {
    MOBILE_ACTIONSHEET_BACKGROUND = nativeDefault.colors.BACKGROUND_BASE_LOW;
  } else {
    MOBILE_ACTIONSHEET_BACKGROUND = nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND;
  }
  return useToken(MOBILE_ACTIONSHEET_BACKGROUND);
}
