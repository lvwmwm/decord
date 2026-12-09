// Module ID: 5653
// Function ID: 5654
// Name: enableScreens
// Dependencies: [5654, 5655, 5669, 5670, 5679, 5684, 5686, 5688, 5692, 5701, 5699, 5695, 5677, 5660, 5703]

// Module 5653 (enableScreens)
import TabsHost from "TabsHost" /* 5655 */;
import get_synchronousScreenUpdatesEnabled from "get synchronousScreenUpdatesEnabled" /* 5660 */;
import react_native from "react-native" /* 5669 */;
import InnerScreen from "InnerScreen" /* 5670 */;
import react_native2 from "react-native" /* 5677 */;
import ScreenStackHeaderSubview from "ScreenStackHeaderSubview" /* 5679 */;
import SearchBarDefault from "SearchBar" /* 5684 */;
import ScreenContainerDefault from "ScreenContainer" /* 5686 */;
import ScreenStackDefault from "ScreenStack" /* 5688 */;
import _modDef5692 from "module_5692" /* 5692 */;
import ScreenContentWrapperDefault from "ScreenContentWrapper" /* 5695 */;
import ScreenFooterDefault from "ScreenFooter" /* 5699 */;
import FullWindowOverlayDefault from "FullWindowOverlay" /* 5701 */;
import useTransitionProgressDefault from "useTransitionProgress" /* 5703 */;
import react_native3 from "react-native" /* 5654 */;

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
export const ScreenStackItem = _modDef5692;
export const FullWindowOverlay = FullWindowOverlayDefault;
export const ScreenFooter = ScreenFooterDefault;
export const ScreenContentWrapper = ScreenContentWrapperDefault;
export const isSearchBarAvailableForCurrentPlatform = react_native2.isSearchBarAvailableForCurrentPlatform;
export const executeNativeBackPress = react_native2.executeNativeBackPress;
export const compatibilityFlags = get_synchronousScreenUpdatesEnabled.compatibilityFlags;
export const featureFlags = get_synchronousScreenUpdatesEnabled.featureFlags;
export const useTransitionProgress = useTransitionProgressDefault;
