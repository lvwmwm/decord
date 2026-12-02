// Module ID: 6112
// Function ID: 6113
// Name: enableScreens
// Dependencies: [6113, 6114, 6128, 6129, 6138, 6143, 6145, 6147, 6151, 6160, 6158, 6154, 6136, 6119, 6162]

// Module 6112 (enableScreens)
import TabsHost from "TabsHost" /* 6114 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 6119 */;
import react_native from "react-native" /* 6128 */;
import InnerScreen from "InnerScreen" /* 6129 */;
import react_native2 from "react-native" /* 6136 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 6138 */;
import SearchBarDefault from "SearchBar" /* 6143 */;
import ScreenContainerDefault from "ScreenContainer" /* 6145 */;
import ScreenStackDefault from "ScreenStack" /* 6147 */;
import _modDef6151 from "module_6151" /* 6151 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 6154 */;
import ScreenFooterDefault from "ScreenFooter" /* 6158 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 6160 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 6162 */;
import react_native3 from "react-native" /* 6113 */;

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
export const ScreenStackItem = _modDef6151;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
