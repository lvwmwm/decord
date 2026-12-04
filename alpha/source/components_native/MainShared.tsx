// Module ID: 19900
// Function ID: 19901
// Name: MainShared
// Dependencies: [19, 5067, 5428, 21, 504, 9901, 5394, 11461, 19901, 1381, 5731, 1113, 19903, 16115, 2, 19904, 19905, 19906, 19907, 19915, 19919, 19973]
// Exports: PictureInPictureGlobalContainer, useAppKeyCommands, useScreenReaderEnabled

// Module 19900 (MainShared)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5394 */;
import KeyCommands from "KeyCommands" /* 5731 */;
import usePipVideoOrStream from "usePipVideoOrStream" /* 9901 */;
import VoicePanelUtils from "VoicePanelUtils" /* 11461 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16115 */;
import PictureInPictureGlobalDefault from "PictureInPictureGlobal" /* 19901 */;
import BurstReactionAnimationContainerDefault from "BurstReactionAnimationContainer" /* 19904 */;
import NativeMenuPresenterDefault from "NativeMenuPresenter" /* 19905 */;
import components_ActionSheetPresenterDefault from "components/ActionSheetPresenter" /* 19906 */;
import AlertsDefault from "Alerts" /* 19907 */;
import SoundPlayerDefault from "SoundPlayer" /* 19915 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 19919 */;
import AppToastContainerDefault from "AppToastContainer" /* 19973 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5067 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5428 */;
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
