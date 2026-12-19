// Module ID: 5755
// Function ID: 5756
// Name: enableScreens
// Dependencies: [5756, 5757, 5771, 5772, 5781, 5786, 5788, 5790, 5794, 5803, 5801, 5797, 5779, 5762, 5805]

// Module 5755 (enableScreens)
import TabsHost from "TabsHost" /* 5757 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5762 */;
import react_native from "react-native" /* 5771 */;
import InnerScreen from "InnerScreen" /* 5772 */;
import react_native2 from "react-native" /* 5779 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5781 */;
import SearchBarDefault from "SearchBar" /* 5786 */;
import ScreenContainerDefault from "ScreenContainer" /* 5788 */;
import ScreenStackDefault from "ScreenStack" /* 5790 */;
import _modDef5794 from "module_5794" /* 5794 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5797 */;
import ScreenFooterDefault from "ScreenFooter" /* 5801 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5803 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5805 */;
import react_native3 from "react-native" /* 5756 */;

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
export const ScreenStackItem = _modDef5794;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
