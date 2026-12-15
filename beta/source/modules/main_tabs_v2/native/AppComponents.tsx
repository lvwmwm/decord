// Module ID: 20049
// Function ID: 20050
// Name: AppComponents
// Dependencies: [21, 19264, 1381, 5415, 19007, 19927, 5833, 19946, 10922, 15539, 5688, 20050, 5254, 20058, 20068, 20077, 20104, 20113, 20282, 2]

// Module 20049 (AppComponents)
import AccessibilityAnnouncerLiveRegion from "AccessibilityAnnouncerLiveRegion" /* 5254 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import AlertModal from "AlertModal" /* 5688 */;
import PortalKeyboard from "PortalKeyboard" /* 5833 */;
import NotificationsDefault from "Notifications" /* 10922 */;
import ContextMenuContainer from "ContextMenuContainer" /* 15539 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 19264 */;
import MainShared from "MainShared" /* 19927 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 19946 */;
import FramePoolDefault from "FramePool" /* 20050 */;
import ExternalPipViewDefault from "ExternalPipView" /* 20058 */;
import ConjureAppPictureInPicturesDefault from "ConjureAppPictureInPictures" /* 20068 */;
import ActivityPanelContainerDefault from "ActivityPanelContainer" /* 20077 */;
import FramePanelContainerDefault from "FramePanelContainer" /* 20104 */;
import VoicePanelContainerDefault from "VoicePanelContainer" /* 20113 */;
import MediaPlaybackPanelContainerDefault from "MediaPlaybackPanelContainer" /* 20282 */;
import Fragment_mod from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1381 */;
import AppFreezer_mod from "AppFreezer" /* 19007 */;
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
