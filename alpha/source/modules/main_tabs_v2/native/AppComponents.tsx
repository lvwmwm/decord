// Module ID: 20380
// Function ID: 20381
// Name: AppComponents
// Dependencies: [21, 19572, 1383, 5543, 19415, 20262, 5997, 20281, 11359, 15970, 5851, 20381, 5408, 20389, 20399, 20408, 20435, 20444, 20614, 2]

// Module 20380 (AppComponents)
import AccessibilityAnnouncerLiveRegion from "AccessibilityAnnouncerLiveRegion" /* 5408 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import AlertModal from "AlertModal" /* 5851 */;
import PortalKeyboard from "PortalKeyboard" /* 5997 */;
import NotificationsDefault from "Notifications" /* 11359 */;
import ContextMenuContainer from "ContextMenuContainer" /* 15970 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 19572 */;
import MainShared from "MainShared" /* 20262 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 20281 */;
import FramePoolDefault from "FramePool" /* 20381 */;
import ExternalPipViewDefault from "ExternalPipView" /* 20389 */;
import ConjureAppPictureInPicturesDefault from "ConjureAppPictureInPictures" /* 20399 */;
import ActivityPanelContainerDefault from "ActivityPanelContainer" /* 20408 */;
import FramePanelContainerDefault from "FramePanelContainer" /* 20435 */;
import VoicePanelContainerDefault from "VoicePanelContainer" /* 20444 */;
import MediaPlaybackPanelContainerDefault from "MediaPlaybackPanelContainer" /* 20614 */;
import Fragment_mod from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1383 */;
import AppFreezer_mod from "AppFreezer" /* 19415 */;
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
