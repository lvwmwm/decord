// Module ID: 5600
// Function ID: 5601
// Name: enableScreens
// Dependencies: [5601, 5602, 5616, 5617, 5626, 5631, 5633, 5635, 5639, 5648, 5646, 5642, 5624, 5607, 5650]

// Module 5600 (enableScreens)
import TabsHost from "TabsHost" /* 5602 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5607 */;
import react_native from "react-native" /* 5616 */;
import InnerScreen from "InnerScreen" /* 5617 */;
import react_native2 from "react-native" /* 5624 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5626 */;
import SearchBarDefault from "SearchBar" /* 5631 */;
import ScreenContainerDefault from "ScreenContainer" /* 5633 */;
import ScreenStackDefault from "ScreenStack" /* 5635 */;
import _modDef5639 from "module_5639" /* 5639 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5642 */;
import ScreenFooterDefault from "ScreenFooter" /* 5646 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5648 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5650 */;
import react_native3 from "react-native" /* 5601 */;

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
export const ScreenStackItem = _modDef5639;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
