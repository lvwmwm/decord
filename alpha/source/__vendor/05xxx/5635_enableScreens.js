// Module ID: 5635
// Function ID: 5636
// Name: enableScreens
// Dependencies: [5636, 5637, 5651, 5652, 5661, 5666, 5668, 5670, 5674, 5683, 5681, 5677, 5659, 5642, 5685]

// Module 5635 (enableScreens)
import TabsHost from "TabsHost" /* 5637 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5642 */;
import react_native from "react-native" /* 5651 */;
import InnerScreen from "InnerScreen" /* 5652 */;
import react_native2 from "react-native" /* 5659 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5661 */;
import SearchBarDefault from "SearchBar" /* 5666 */;
import ScreenContainerDefault from "ScreenContainer" /* 5668 */;
import ScreenStackDefault from "ScreenStack" /* 5670 */;
import _modDef5674 from "module_5674" /* 5674 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5677 */;
import ScreenFooterDefault from "ScreenFooter" /* 5681 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5683 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5685 */;
import react_native3 from "react-native" /* 5636 */;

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
export const ScreenStackItem = _modDef5674;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
