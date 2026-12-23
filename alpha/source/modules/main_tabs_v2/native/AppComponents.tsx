// Module ID: 20377
// Function ID: 20378
// Name: AppComponents
// Dependencies: [21, 19570, 1383, 5541, 19413, 20259, 5995, 20278, 11357, 15968, 5849, 20378, 5406, 20386, 20396, 20405, 20432, 20441, 20611, 2]

// Module 20377 (AppComponents)
import AccessibilityAnnouncerLiveRegion from "AccessibilityAnnouncerLiveRegion" /* 5406 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import AlertModal from "AlertModal" /* 5849 */;
import PortalKeyboard from "PortalKeyboard" /* 5995 */;
import NotificationsDefault from "Notifications" /* 11357 */;
import ContextMenuContainer from "ContextMenuContainer" /* 15968 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 19570 */;
import MainShared from "MainShared" /* 20259 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 20278 */;
import FramePoolDefault from "FramePool" /* 20378 */;
import ExternalPipViewDefault from "ExternalPipView" /* 20386 */;
import ConjureAppPictureInPicturesDefault from "ConjureAppPictureInPictures" /* 20396 */;
import ActivityPanelContainerDefault from "ActivityPanelContainer" /* 20405 */;
import FramePanelContainerDefault from "FramePanelContainer" /* 20432 */;
import VoicePanelContainerDefault from "VoicePanelContainer" /* 20441 */;
import MediaPlaybackPanelContainerDefault from "MediaPlaybackPanelContainer" /* 20611 */;
import Fragment_mod from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1383 */;
import AppFreezer_mod from "AppFreezer" /* 19413 */;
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
