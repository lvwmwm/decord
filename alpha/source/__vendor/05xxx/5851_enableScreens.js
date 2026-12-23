// Module ID: 5851
// Function ID: 5852
// Name: enableScreens
// Dependencies: [5852, 5853, 5867, 5868, 5877, 5882, 5884, 5886, 5890, 5899, 5897, 5893, 5875, 5858, 5901]

// Module 5851 (enableScreens)
import TabsHost from "TabsHost" /* 5853 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5858 */;
import react_native from "react-native" /* 5867 */;
import InnerScreen from "InnerScreen" /* 5868 */;
import react_native2 from "react-native" /* 5875 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5877 */;
import SearchBarDefault from "SearchBar" /* 5882 */;
import ScreenContainerDefault from "ScreenContainer" /* 5884 */;
import ScreenStackDefault from "ScreenStack" /* 5886 */;
import _modDef5890 from "module_5890" /* 5890 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5893 */;
import ScreenFooterDefault from "ScreenFooter" /* 5897 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5899 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5901 */;
import react_native3 from "react-native" /* 5852 */;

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
export const ScreenStackItem = _modDef5890;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
