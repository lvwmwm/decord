// Module ID: 19449
// Function ID: 19450
// Name: AppComponents
// Dependencies: [21, 18699, 1380, 5277, 18444, 19339, 5292, 19358, 10652, 15529, 6110, 19450, 5111, 19458, 19468, 19477, 19504, 19518, 19686, 2]

// Module 19449 (AppComponents)
import AccessibilityAnnouncerLiveRegion from "AccessibilityAnnouncerLiveRegion" /* 5111 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5277 */;
import PortalKeyboard from "PortalKeyboard" /* 5292 */;
import AlertModal from "AlertModal" /* 6110 */;
import NotificationsDefault from "Notifications" /* 10652 */;
import ContextMenuContainer from "ContextMenuContainer" /* 15529 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 18699 */;
import MainShared from "MainShared" /* 19339 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 19358 */;
import FramePoolDefault from "FramePool" /* 19450 */;
import ExternalPipViewDefault from "ExternalPipView" /* 19458 */;
import ConjureAppPictureInPicturesDefault from "ConjureAppPictureInPictures" /* 19468 */;
import ActivityPanelContainerDefault from "ActivityPanelContainer" /* 19477 */;
import FramePanelContainerDefault from "FramePanelContainer" /* 19504 */;
import VoicePanelContainerDefault from "VoicePanelContainer" /* 19518 */;
import MediaPlaybackPanelContainerDefault from "MediaPlaybackPanelContainer" /* 19686 */;
import Fragment_mod from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1380 */;
import AppFreezer_mod from "AppFreezer" /* 18444 */;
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
