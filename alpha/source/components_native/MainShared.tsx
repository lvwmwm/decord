// Module ID: 20259
// Function ID: 20260
// Name: MainShared
// Dependencies: [19, 5248, 5592, 21, 504, 10140, 5541, 12070, 20260, 1383, 5918, 1114, 20262, 16816, 2, 20263, 20264, 20265, 20266, 20274, 20278, 20340]
// Exports: PictureInPictureGlobalContainer, useAppKeyCommands, useScreenReaderEnabled

// Module 20259 (MainShared)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5541 */;
import KeyCommands from "KeyCommands" /* 5918 */;
import usePipVideoOrStream from "usePipVideoOrStream" /* 10140 */;
import VoicePanelUtils from "VoicePanelUtils" /* 12070 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16816 */;
import PictureInPictureGlobalDefault from "PictureInPictureGlobal" /* 20260 */;
import BurstReactionAnimationContainerDefault from "BurstReactionAnimationContainer" /* 20263 */;
import NativeMenuPresenterDefault from "NativeMenuPresenter" /* 20264 */;
import components_ActionSheetPresenterDefault from "components/ActionSheetPresenter" /* 20265 */;
import AlertsDefault from "Alerts" /* 20266 */;
import SoundPlayerDefault from "SoundPlayer" /* 20274 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 20278 */;
import AppToastContainerDefault from "AppToastContainer" /* 20340 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5592 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("components_native/MainShared.tsx");

export const BurstReactionAnimationContainer = BurstReactionAnimationContainerDefault;
export const MenuContainer = NativeMenuPresenterDefault;
export const ActionSheetContainer = components_ActionSheetPresenterDefault;
export const Alerts = AlertsDefault;
export const SoundPlayer = SoundPlayerDefault;
export const MainViewTooltipActionSheetsV2 = MainViewTooltipActionSheetsV2Default;
export const ToastContainer = AppToastContainerDefault;
export function PictureInPictureGlobalContainer() {
  let channel;
  let channelId;
  const items = [ChannelStore, RTCConnectionStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => channel.getChannel(channelId.getChannelId()));
  const obj2 = usePipVideoOrStream;
  const hasPipParticipant = obj2.useHasPipParticipant({ isActivityViewFocused: false });
  const obj3 = NavigationRouteUtils;
  const isModalOpen = obj3.useIsModalOpen();
  VoicePanelUtils;
  let tmp7 = null;
  if (null != stateFromStores) {
    tmp7 = null;
    if (hasPipParticipant) {
      tmp7 = null;
      if (!isModalOpen) {
        tmp7 = null;
        if (!tmp6) {
          tmp7 = jsx(PictureInPictureGlobalDefault, { channel: stateFromStores });
        }
      }
    }
  }
  return tmp7;
}
export function useAppKeyCommands() {
  const memo = react.useMemo(() => {
    let intl;
    const obj = PlatformUtils;
    const isAndroidResult = obj.isAndroid();
    const KeyModifierFlags = KeyCommands.KeyModifierFlags;
    const obj2 = {
      input: "k",
      modifierFlags: isAndroidResult ? KeyModifierFlags.keyModifierControl : KeyModifierFlags.keyModifierCommand,
      eventName: "keyCommandShowQuickSwitcher",
      discoverabilityTitle: intl.string(intl2.t.yYsRlD),
      onKeyCommand() {
        closure_1_1(closure_1_2[12])();
        return true;
      }
    };
    intl = tmp(tmp2[11]).intl;
    const items = [obj2];
    return items;
  }, []);
  let obj = KeyCommands;
  const keyCommands = obj.useKeyCommands(memo);
}
export function useScreenReaderEnabled() {
  const effect = react.useEffect(() => {
    const obj = AccessibilityManagerDefault;
    const result = obj.checkScreenreaderEnabled();
  }, []);
}
