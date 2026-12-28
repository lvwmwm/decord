// Module ID: 20401
// Function ID: 20402
// Name: AppComponents
// Dependencies: [21, 19605, 1383, 5543, 19437, 20283, 5997, 20302, 11363, 15989, 5851, 20402, 5408, 20410, 20420, 20429, 20456, 20465, 20636, 2]

// Module 20401 (AppComponents)
import AccessibilityAnnouncerLiveRegion from "AccessibilityAnnouncerLiveRegion" /* 5408 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import AlertModal from "AlertModal" /* 5851 */;
import PortalKeyboard from "PortalKeyboard" /* 5997 */;
import NotificationsDefault from "Notifications" /* 11363 */;
import ContextMenuContainer from "ContextMenuContainer" /* 15989 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 19605 */;
import MainShared from "MainShared" /* 20283 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 20302 */;
import FramePoolDefault from "FramePool" /* 20402 */;
import ExternalPipViewDefault from "ExternalPipView" /* 20410 */;
import ConjureAppPictureInPicturesDefault from "ConjureAppPictureInPictures" /* 20420 */;
import ActivityPanelContainerDefault from "ActivityPanelContainer" /* 20429 */;
import FramePanelContainerDefault from "FramePanelContainer" /* 20456 */;
import VoicePanelContainerDefault from "VoicePanelContainer" /* 20465 */;
import MediaPlaybackPanelContainerDefault from "MediaPlaybackPanelContainer" /* 20636 */;
import Fragment_mod from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1383 */;
import AppFreezer_mod from "AppFreezer" /* 19437 */;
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
