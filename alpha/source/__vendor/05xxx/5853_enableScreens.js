// Module ID: 5853
// Function ID: 5854
// Name: enableScreens
// Dependencies: [5854, 5855, 5869, 5870, 5879, 5884, 5886, 5888, 5892, 5901, 5899, 5895, 5877, 5860, 5903]

// Module 5853 (enableScreens)
import TabsHost from "TabsHost" /* 5855 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5860 */;
import react_native from "react-native" /* 5869 */;
import InnerScreen from "InnerScreen" /* 5870 */;
import react_native2 from "react-native" /* 5877 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5879 */;
import SearchBarDefault from "SearchBar" /* 5884 */;
import ScreenContainerDefault from "ScreenContainer" /* 5886 */;
import ScreenStackDefault from "ScreenStack" /* 5888 */;
import _modDef5892 from "module_5892" /* 5892 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5895 */;
import ScreenFooterDefault from "ScreenFooter" /* 5899 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5901 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5903 */;
import react_native3 from "react-native" /* 5854 */;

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
export const ScreenStackItem = _modDef5892;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
