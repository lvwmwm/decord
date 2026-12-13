// Module ID: 20038
// Function ID: 20039
// Name: AppComponents
// Dependencies: [21, 19259, 1381, 5415, 19001, 19916, 5833, 19935, 10915, 15536, 5688, 20039, 5254, 20047, 20057, 20066, 20093, 20102, 20271, 2]

// Module 20038 (AppComponents)
import AccessibilityAnnouncerLiveRegion from "AccessibilityAnnouncerLiveRegion" /* 5254 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import AlertModal from "AlertModal" /* 5688 */;
import PortalKeyboard from "PortalKeyboard" /* 5833 */;
import NotificationsDefault from "Notifications" /* 10915 */;
import ContextMenuContainer from "ContextMenuContainer" /* 15536 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 19259 */;
import MainShared from "MainShared" /* 19916 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 19935 */;
import FramePoolDefault from "FramePool" /* 20039 */;
import ExternalPipViewDefault from "ExternalPipView" /* 20047 */;
import ConjureAppPictureInPicturesDefault from "ConjureAppPictureInPictures" /* 20057 */;
import ActivityPanelContainerDefault from "ActivityPanelContainer" /* 20066 */;
import FramePanelContainerDefault from "FramePanelContainer" /* 20093 */;
import VoicePanelContainerDefault from "VoicePanelContainer" /* 20102 */;
import MediaPlaybackPanelContainerDefault from "MediaPlaybackPanelContainer" /* 20271 */;
import Fragment_mod from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1381 */;
import AppFreezer_mod from "AppFreezer" /* 19001 */;
import size from "module_2" /* 2 */;

let Fragment;
let jsx;
let jsxs;
Fragment = Fragment_mod;
({ jsx, jsxs, Fragment } = Fragment);
let closure_2 = jsx(PortalKeyboardRenderer.PortalKeyboardRenderer, {});
let PlatformUtils = PlatformUtils_mod;
PlatformUtils.isIOS() ? (() => {
  let tmp = null;
  const obj = NavigationRouteUtils;
  if (!obj.useIsModalOpen()) {
    tmp = closure_2;
  }
  return tmp;
}) : (() => closure_2);
let AppFreezer = AppFreezer_mod;
const items = [jsx(MainShared.PictureInPictureGlobalContainer, {}), jsx(MainShared.BurstReactionAnimationContainer, {}), jsx(MainShared.MenuContainer, {}), jsx(PortalKeyboard.PortalKeyboardHost, {}), <tmp3 />, jsx(MainShared.ActionSheetContainer, { appEntryKey: "main" }), jsx(MainShared.Alerts, {}), jsx(MainShared.SoundPlayer, {}), jsx(MainViewTooltipActionSheetsV2Default, {}), jsx(NotificationsDefault, {}), jsx(ContextMenuContainer.ContextMenuContainer, {}), jsx(AlertModal.AlertModalContainer, {}), jsx(MainShared.ToastContainer, {})];
const items1 = [, ];
const jsxsResult = <AppFreezer lockKeys={["external-pip"]}>{items}</AppFreezer>;
items1[0] = jsx(FramePoolDefault, {});
PlatformUtils = PlatformUtils_mod;
let jsxResult = null;
if (PlatformUtils.isAndroid()) {
  jsxResult = jsx(AccessibilityAnnouncerLiveRegion.AccessibilityAnnouncerLiveRegion, {});
}
items1[1] = jsxResult;
const jsxsResult1 = <>{items1}</>;
const jsxResult1 = jsx(ExternalPipViewDefault, {});
AppFreezer = AppFreezer_mod;
const items2 = [jsx(ConjureAppPictureInPicturesDefault, {}), jsx(ActivityPanelContainerDefault, {}), jsx(FramePanelContainerDefault, {}), jsx(VoicePanelContainerDefault, {}), jsx(MediaPlaybackPanelContainerDefault, {})];
const jsxsResult2 = <AppFreezer lockKeys={["external-pip"]}>{items2}</AppFreezer>;
const result = size.fileFinishedImporting("modules/main_tabs_v2/native/AppComponents.tsx");

export const APP_EXTRA_COMPONENTS = jsxsResult;
export const APP_EXTRA_COMPONENTS_NEVER_FREEZE = jsxsResult1;
export const APP_EXTRA_COMPONENTS_EXTERNAL_PIP = jsxResult1;
export const APP_EXTRA_COMPONENTS_VOICE_AND_VIDEO = jsxsResult2;
