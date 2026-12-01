// Module ID: 19393
// Function ID: 19394
// Name: AppComponents
// Dependencies: [21, 18643, 1380, 5220, 18388, 19283, 5235, 19302, 10595, 15472, 6053, 19394, 5054, 19402, 19412, 19421, 19448, 19462, 19630, 2]

// Module 19393 (AppComponents)
import AccessibilityAnnouncerLiveRegion from "AccessibilityAnnouncerLiveRegion" /* 5054 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5220 */;
import PortalKeyboard from "PortalKeyboard" /* 5235 */;
import AlertModal from "AlertModal" /* 6053 */;
import NotificationsDefault from "Notifications" /* 10595 */;
import ContextMenuContainer from "ContextMenuContainer" /* 15472 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 18643 */;
import MainShared from "MainShared" /* 19283 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 19302 */;
import FramePoolDefault from "FramePool" /* 19394 */;
import ExternalPipViewDefault from "ExternalPipView" /* 19402 */;
import ConjureAppPictureInPicturesDefault from "ConjureAppPictureInPictures" /* 19412 */;
import ActivityPanelContainerDefault from "ActivityPanelContainer" /* 19421 */;
import FramePanelContainerDefault from "FramePanelContainer" /* 19448 */;
import VoicePanelContainerDefault from "VoicePanelContainer" /* 19462 */;
import MediaPlaybackPanelContainerDefault from "MediaPlaybackPanelContainer" /* 19630 */;
import Fragment_mod from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1380 */;
import AppFreezer_mod from "AppFreezer" /* 18388 */;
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
