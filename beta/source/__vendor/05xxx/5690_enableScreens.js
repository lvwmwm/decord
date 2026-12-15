// Module ID: 5690
// Function ID: 5691
// Name: enableScreens
// Dependencies: [5691, 5692, 5706, 5707, 5716, 5721, 5723, 5725, 5729, 5738, 5736, 5732, 5714, 5697, 5740]

// Module 5690 (enableScreens)
import TabsHost from "TabsHost" /* 5692 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5697 */;
import react_native from "react-native" /* 5706 */;
import InnerScreen from "InnerScreen" /* 5707 */;
import react_native2 from "react-native" /* 5714 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5716 */;
import SearchBarDefault from "SearchBar" /* 5721 */;
import ScreenContainerDefault from "ScreenContainer" /* 5723 */;
import ScreenStackDefault from "ScreenStack" /* 5725 */;
import _modDef5729 from "module_5729" /* 5729 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5732 */;
import ScreenFooterDefault from "ScreenFooter" /* 5736 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5738 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5740 */;
import react_native3 from "react-native" /* 5691 */;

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
export const ScreenStackItem = _modDef5729;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
