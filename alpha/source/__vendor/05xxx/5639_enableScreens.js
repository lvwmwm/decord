// Module ID: 5639
// Function ID: 5640
// Name: enableScreens
// Dependencies: [5640, 5641, 5655, 5656, 5665, 5670, 5672, 5674, 5678, 5687, 5685, 5681, 5663, 5646, 5689]

// Module 5639 (enableScreens)
import TabsHost from "TabsHost" /* 5641 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5646 */;
import react_native from "react-native" /* 5655 */;
import InnerScreen from "InnerScreen" /* 5656 */;
import react_native2 from "react-native" /* 5663 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5665 */;
import SearchBarDefault from "SearchBar" /* 5670 */;
import ScreenContainerDefault from "ScreenContainer" /* 5672 */;
import ScreenStackDefault from "ScreenStack" /* 5674 */;
import _modDef5678 from "module_5678" /* 5678 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5681 */;
import ScreenFooterDefault from "ScreenFooter" /* 5685 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5687 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5689 */;
import react_native3 from "react-native" /* 5640 */;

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
export const ScreenStackItem = _modDef5678;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
