// Module ID: 20293
// Function ID: 20294
// Name: AppComponents
// Dependencies: [21, 19490, 1382, 5472, 19230, 20175, 5927, 20194, 11032, 15788, 5781, 20294, 5337, 20302, 20312, 20321, 20348, 20357, 20527, 2]

// Module 20293 (AppComponents)
import AccessibilityAnnouncerLiveRegion from "AccessibilityAnnouncerLiveRegion" /* 5337 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5472 */;
import AlertModal from "AlertModal" /* 5781 */;
import PortalKeyboard from "PortalKeyboard" /* 5927 */;
import NotificationsDefault from "Notifications" /* 11032 */;
import ContextMenuContainer from "ContextMenuContainer" /* 15788 */;
import PortalKeyboardRenderer from "PortalKeyboardRenderer" /* 19490 */;
import MainShared from "MainShared" /* 20175 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 20194 */;
import FramePoolDefault from "FramePool" /* 20294 */;
import ExternalPipViewDefault from "ExternalPipView" /* 20302 */;
import ConjureAppPictureInPicturesDefault from "ConjureAppPictureInPictures" /* 20312 */;
import ActivityPanelContainerDefault from "ActivityPanelContainer" /* 20321 */;
import FramePanelContainerDefault from "FramePanelContainer" /* 20348 */;
import VoicePanelContainerDefault from "VoicePanelContainer" /* 20357 */;
import MediaPlaybackPanelContainerDefault from "MediaPlaybackPanelContainer" /* 20527 */;
import Fragment_mod from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1382 */;
import AppFreezer_mod from "AppFreezer" /* 19230 */;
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
