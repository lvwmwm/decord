// Module ID: 20175
// Function ID: 20176
// Name: MainShared
// Dependencies: [19, 5179, 5523, 21, 504, 10054, 5472, 11759, 20176, 1382, 5850, 1114, 20178, 16628, 2, 20179, 20180, 20181, 20182, 20190, 20194, 20256]
// Exports: PictureInPictureGlobalContainer, useAppKeyCommands, useScreenReaderEnabled

// Module 20175 (MainShared)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5472 */;
import KeyCommands from "KeyCommands" /* 5850 */;
import usePipVideoOrStream from "usePipVideoOrStream" /* 10054 */;
import VoicePanelUtils from "VoicePanelUtils" /* 11759 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16628 */;
import PictureInPictureGlobalDefault from "PictureInPictureGlobal" /* 20176 */;
import BurstReactionAnimationContainerDefault from "BurstReactionAnimationContainer" /* 20179 */;
import NativeMenuPresenterDefault from "NativeMenuPresenter" /* 20180 */;
import components_ActionSheetPresenterDefault from "components/ActionSheetPresenter" /* 20181 */;
import AlertsDefault from "Alerts" /* 20182 */;
import SoundPlayerDefault from "SoundPlayer" /* 20190 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 20194 */;
import AppToastContainerDefault from "AppToastContainer" /* 20256 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5179 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5523 */;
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
