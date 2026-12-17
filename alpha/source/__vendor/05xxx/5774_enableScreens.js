// Module ID: 5774
// Function ID: 5775
// Name: enableScreens
// Dependencies: [5775, 5776, 5790, 5791, 5800, 5805, 5807, 5809, 5813, 5822, 5820, 5816, 5798, 5781, 5824]

// Module 5774 (enableScreens)
import TabsHost from "TabsHost" /* 5776 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5781 */;
import react_native from "react-native" /* 5790 */;
import InnerScreen from "InnerScreen" /* 5791 */;
import react_native2 from "react-native" /* 5798 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5800 */;
import SearchBarDefault from "SearchBar" /* 5805 */;
import ScreenContainerDefault from "ScreenContainer" /* 5807 */;
import ScreenStackDefault from "ScreenStack" /* 5809 */;
import _modDef5813 from "module_5813" /* 5813 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5816 */;
import ScreenFooterDefault from "ScreenFooter" /* 5820 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5822 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5824 */;
import react_native3 from "react-native" /* 5775 */;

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
export const ScreenStackItem = _modDef5813;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
