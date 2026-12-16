// Module ID: 5759
// Function ID: 5760
// Name: enableScreens
// Dependencies: [5760, 5761, 5775, 5776, 5785, 5790, 5792, 5794, 5798, 5807, 5805, 5801, 5783, 5766, 5809]

// Module 5759 (enableScreens)
import TabsHost from "TabsHost" /* 5761 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5766 */;
import react_native from "react-native" /* 5775 */;
import InnerScreen from "InnerScreen" /* 5776 */;
import react_native2 from "react-native" /* 5783 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5785 */;
import SearchBarDefault from "SearchBar" /* 5790 */;
import ScreenContainerDefault from "ScreenContainer" /* 5792 */;
import ScreenStackDefault from "ScreenStack" /* 5794 */;
import _modDef5798 from "module_5798" /* 5798 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5801 */;
import ScreenFooterDefault from "ScreenFooter" /* 5805 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5807 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5809 */;
import react_native3 from "react-native" /* 5760 */;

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
export const ScreenStackItem = _modDef5798;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
