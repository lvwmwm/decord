// Module ID: 5636
// Function ID: 5637
// Name: enableScreens
// Dependencies: [5637, 5638, 5652, 5653, 5662, 5667, 5669, 5671, 5675, 5684, 5682, 5678, 5660, 5643, 5686]

// Module 5636 (enableScreens)
import TabsHost from "TabsHost" /* 5638 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5643 */;
import react_native from "react-native" /* 5652 */;
import InnerScreen from "InnerScreen" /* 5653 */;
import react_native2 from "react-native" /* 5660 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5662 */;
import SearchBarDefault from "SearchBar" /* 5667 */;
import ScreenContainerDefault from "ScreenContainer" /* 5669 */;
import ScreenStackDefault from "ScreenStack" /* 5671 */;
import _modDef5675 from "module_5675" /* 5675 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5678 */;
import ScreenFooterDefault from "ScreenFooter" /* 5682 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5684 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5686 */;
import react_native3 from "react-native" /* 5637 */;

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
export const ScreenStackItem = _modDef5675;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
