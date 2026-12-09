// Module ID: 5638
// Function ID: 5639
// Name: enableScreens
// Dependencies: [5639, 5640, 5654, 5655, 5664, 5669, 5671, 5673, 5677, 5686, 5684, 5680, 5662, 5645, 5688]

// Module 5638 (enableScreens)
import TabsHost from "TabsHost" /* 5640 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5645 */;
import react_native from "react-native" /* 5654 */;
import InnerScreen from "InnerScreen" /* 5655 */;
import react_native2 from "react-native" /* 5662 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5664 */;
import SearchBarDefault from "SearchBar" /* 5669 */;
import ScreenContainerDefault from "ScreenContainer" /* 5671 */;
import ScreenStackDefault from "ScreenStack" /* 5673 */;
import _modDef5677 from "module_5677" /* 5677 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5680 */;
import ScreenFooterDefault from "ScreenFooter" /* 5684 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5686 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5688 */;
import react_native3 from "react-native" /* 5639 */;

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
export const ScreenStackItem = _modDef5677;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
