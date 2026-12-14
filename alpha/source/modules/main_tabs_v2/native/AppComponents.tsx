// Module ID: 20051
// Function ID: 20052
// Name: AppComponents
// Dependencies: [21, 19266, 1381, 5415, 19007, 19929, 5833, 19948, 10922, 15539, 5688, 20052, 5254, 20060, 20070, 20079, 20106, 20115, 20284, 2]

// Module 20051 (AppComponents)
import AccessibilityAnnouncerLiveRegion from "AccessibilityAnnouncerLiveRegion" /* 5254 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5415 */;
import AlertModal from "AlertModal" /* 5688 */;
import PortalKeyboard from "PortalKeyboard" /* 5833 */;
import NotificationsDefault from "Notifications" /* 10922 */;
import ContextMenuContainer from "ContextMenuContainer" /* 15539 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 19266 */;
import MainShared from "MainShared" /* 19929 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 19948 */;
import FramePoolDefault from "FramePool" /* 20052 */;
import ExternalPipViewDefault from "ExternalPipView" /* 20060 */;
import ConjureAppPictureInPicturesDefault from "ConjureAppPictureInPictures" /* 20070 */;
import ActivityPanelContainerDefault from "ActivityPanelContainer" /* 20079 */;
import FramePanelContainerDefault from "FramePanelContainer" /* 20106 */;
import VoicePanelContainerDefault from "VoicePanelContainer" /* 20115 */;
import MediaPlaybackPanelContainerDefault from "MediaPlaybackPanelContainer" /* 20284 */;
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
