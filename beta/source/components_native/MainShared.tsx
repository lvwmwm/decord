// Module ID: 19339
// Function ID: 19340
// Name: MainShared
// Dependencies: [19, 4950, 5909, 21, 504, 10086, 5277, 10330, 19340, 1380, 6169, 1112, 19342, 15903, 2, 19343, 19344, 19345, 19346, 19354, 19358, 19412]
// Exports: PictureInPictureGlobalContainer, useAppKeyCommands, useScreenReaderEnabled

// Module 19339 (MainShared)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1112 */;
import PlatformUtils from "PlatformUtils" /* 1380 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5277 */;
import KeyCommands from "KeyCommands" /* 6169 */;
import usePipVideoOrStream from "usePipVideoOrStream" /* 10086 */;
import VoicePanelUtils from "VoicePanelUtils" /* 10330 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 15903 */;
import PictureInPictureGlobalDefault from "PictureInPictureGlobal" /* 19340 */;
import BurstReactionAnimationContainerDefault from "BurstReactionAnimationContainer" /* 19343 */;
import NativeMenuPresenterDefault from "NativeMenuPresenter" /* 19344 */;
import components_ActionSheetPresenterDefault from "components/ActionSheetPresenter" /* 19345 */;
import AlertsDefault from "Alerts" /* 19346 */;
import SoundPlayerDefault from "SoundPlayer" /* 19354 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 19358 */;
import AppToastContainerDefault from "AppToastContainer" /* 19412 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 4950 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5909 */;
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
