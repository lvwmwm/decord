// Module ID: 5687
// Function ID: 5688
// Name: enableScreens
// Dependencies: [5688, 5689, 5703, 5704, 5713, 5718, 5720, 5722, 5726, 5735, 5733, 5729, 5711, 5694, 5737]

// Module 5687 (enableScreens)
import TabsHost from "TabsHost" /* 5689 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5694 */;
import react_native from "react-native" /* 5703 */;
import InnerScreen from "InnerScreen" /* 5704 */;
import react_native2 from "react-native" /* 5711 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5713 */;
import SearchBarDefault from "SearchBar" /* 5718 */;
import ScreenContainerDefault from "ScreenContainer" /* 5720 */;
import ScreenStackDefault from "ScreenStack" /* 5722 */;
import _modDef5726 from "module_5726" /* 5726 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5729 */;
import ScreenFooterDefault from "ScreenFooter" /* 5733 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5735 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5737 */;
import react_native3 from "react-native" /* 5688 */;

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
export const ScreenStackItem = _modDef5726;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
