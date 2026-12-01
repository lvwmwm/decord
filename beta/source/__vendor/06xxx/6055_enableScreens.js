// Module ID: 6055
// Function ID: 6056
// Name: enableScreens
// Dependencies: [6056, 6057, 6071, 6072, 6081, 6086, 6088, 6090, 6094, 6103, 6101, 6097, 6079, 6062, 6105]

// Module 6055 (enableScreens)
import TabsHost from "TabsHost" /* 6057 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 6062 */;
import react_native from "react-native" /* 6071 */;
import InnerScreen from "InnerScreen" /* 6072 */;
import react_native2 from "react-native" /* 6079 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 6081 */;
import SearchBarDefault from "SearchBar" /* 6086 */;
import ScreenContainerDefault from "ScreenContainer" /* 6088 */;
import ScreenStackDefault from "ScreenStack" /* 6090 */;
import _modDef6094 from "module_6094" /* 6094 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 6097 */;
import ScreenFooterDefault from "ScreenFooter" /* 6101 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 6103 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 6105 */;
import react_native3 from "react-native" /* 6056 */;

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
export const ScreenStackItem = _modDef6094;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
