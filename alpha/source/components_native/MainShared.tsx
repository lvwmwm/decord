// Module ID: 19728
// Function ID: 19729
// Name: MainShared
// Dependencies: [19, 5038, 5399, 21, 504, 9880, 5365, 11558, 19729, 1381, 5706, 1113, 19731, 16256, 2, 19732, 19733, 19734, 19735, 19743, 19747, 19806]
// Exports: PictureInPictureGlobalContainer, useAppKeyCommands, useScreenReaderEnabled

// Module 19728 (MainShared)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5365 */;
import KeyCommands from "KeyCommands" /* 5706 */;
import usePipVideoOrStream from "usePipVideoOrStream" /* 9880 */;
import VoicePanelUtils from "VoicePanelUtils" /* 11558 */;
import AccessibilityManagerDefault from "AccessibilityManager" /* 16256 */;
import PictureInPictureGlobalDefault from "PictureInPictureGlobal" /* 19729 */;
import BurstReactionAnimationContainerDefault from "BurstReactionAnimationContainer" /* 19732 */;
import NativeMenuPresenterDefault from "NativeMenuPresenter" /* 19733 */;
import components_ActionSheetPresenterDefault from "components/ActionSheetPresenter" /* 19734 */;
import AlertsDefault from "Alerts" /* 19735 */;
import SoundPlayerDefault from "SoundPlayer" /* 19743 */;
import MainViewTooltipActionSheetsV2Default from "MainViewTooltipActionSheetsV2" /* 19747 */;
import AppToastContainerDefault from "AppToastContainer" /* 19806 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5038 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5399 */;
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
