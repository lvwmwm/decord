// Module ID: 5854
// Function ID: 5855
// Name: enableScreens
// Dependencies: [5855, 5856, 5870, 5871, 5880, 5885, 5887, 5889, 5893, 5902, 5900, 5896, 5878, 5861, 5904]

// Module 5854 (enableScreens)
import TabsHost from "TabsHost" /* 5856 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5861 */;
import react_native from "react-native" /* 5870 */;
import InnerScreen from "InnerScreen" /* 5871 */;
import react_native2 from "react-native" /* 5878 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5880 */;
import SearchBarDefault from "SearchBar" /* 5885 */;
import ScreenContainerDefault from "ScreenContainer" /* 5887 */;
import ScreenStackDefault from "ScreenStack" /* 5889 */;
import _modDef5893 from "module_5893" /* 5893 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5896 */;
import ScreenFooterDefault from "ScreenFooter" /* 5900 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5902 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5904 */;
import react_native3 from "react-native" /* 5855 */;

const InnerScreenDefault = InnerScreen;

for (const key10015 in TabsHost) {
  exports[key10015] = TabsHost[key10015];
  continue;
}
const InnerScreen_export = InnerScreen.InnerScreen;
const ScreenStackHeaderSubview_export = ScreenStackHeaderSubview.ScreenStackHeaderSubview;

export const enableScreens = react_native.enableScreens;
export const enableFreeze = react_native.enableFreeze;
export const screensEnabled = react_native.screensEnabled;
export const freezeEnabled = react_native.freezeEnabled;
export const Screen = InnerScreenDefault;
export { InnerScreen_export as InnerScreen };
export const ScreenContext = InnerScreen.ScreenContext;
export const ScreenStackHeaderConfig = ScreenStackHeaderSubview.ScreenStackHeaderConfig;
export { ScreenStackHeaderSubview_export as ScreenStackHeaderSubview };
export const ScreenStackHeaderLeftView = ScreenStackHeaderSubview.ScreenStackHeaderLeftView;
export const ScreenStackHeaderCenterView = ScreenStackHeaderSubview.ScreenStackHeaderCenterView;
export const ScreenStackHeaderRightView = ScreenStackHeaderSubview.ScreenStackHeaderRightView;
export const ScreenStackHeaderBackButtonImage = ScreenStackHeaderSubview.ScreenStackHeaderBackButtonImage;
export const ScreenStackHeaderSearchBarView = ScreenStackHeaderSubview.ScreenStackHeaderSearchBarView;
export const SearchBar = SearchBarDefault;
export const ScreenContainer = ScreenContainerDefault;
export const ScreenStack = ScreenStackDefault;
export const ScreenStackItem = _modDef5893;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
