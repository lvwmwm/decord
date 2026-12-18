// Module ID: 5783
// Function ID: 5784
// Name: enableScreens
// Dependencies: [5784, 5785, 5799, 5800, 5809, 5814, 5816, 5818, 5822, 5831, 5829, 5825, 5807, 5790, 5833]

// Module 5783 (enableScreens)
import TabsHost from "TabsHost" /* 5785 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5790 */;
import react_native from "react-native" /* 5799 */;
import InnerScreen from "InnerScreen" /* 5800 */;
import react_native2 from "react-native" /* 5807 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5809 */;
import SearchBarDefault from "SearchBar" /* 5814 */;
import ScreenContainerDefault from "ScreenContainer" /* 5816 */;
import ScreenStackDefault from "ScreenStack" /* 5818 */;
import _modDef5822 from "module_5822" /* 5822 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5825 */;
import ScreenFooterDefault from "ScreenFooter" /* 5829 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5831 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5833 */;
import react_native3 from "react-native" /* 5784 */;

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
export const ScreenStackItem = _modDef5822;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
