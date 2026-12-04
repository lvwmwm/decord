// Module ID: 5664
// Function ID: 5665
// Name: enableScreens
// Dependencies: [5665, 5666, 5680, 5681, 5690, 5695, 5697, 5699, 5703, 5712, 5710, 5706, 5688, 5671, 5714]

// Module 5664 (enableScreens)
import TabsHost from "TabsHost" /* 5666 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5671 */;
import react_native from "react-native" /* 5680 */;
import InnerScreen from "InnerScreen" /* 5681 */;
import react_native2 from "react-native" /* 5688 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5690 */;
import SearchBarDefault from "SearchBar" /* 5695 */;
import ScreenContainerDefault from "ScreenContainer" /* 5697 */;
import ScreenStackDefault from "ScreenStack" /* 5699 */;
import _modDef5703 from "module_5703" /* 5703 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5706 */;
import ScreenFooterDefault from "ScreenFooter" /* 5710 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5712 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5714 */;
import react_native3 from "react-native" /* 5665 */;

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
export const ScreenStackItem = _modDef5703;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
