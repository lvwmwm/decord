// Module ID: 19264
// Function ID: 19265
// Name: useGuardedVoiceJoin
// Dependencies: [19, 5250, 21, 19265, 12116, 504, 12143, 6068, 6096, 8179, 19266, 6239, 5847, 19267, 19270, 19271, 15513, 2]
// Exports: default

// Module 19264 (useGuardedVoiceJoin)
import Fragment from "Fragment" /* 21 */;
import useAlertStore from "useAlertStore" /* 5847 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6239 */;
import StageChannelModalActionCreators from "StageChannelModalActionCreators" /* 8179 */;
import VoicePanelSpoilerAlert from "VoicePanelSpoilerAlert" /* 15513 */;
import CallTransferActionCreators from "CallTransferActionCreators" /* 19266 */;
import VoicePanelNoJoinPermissionsAlert from "VoicePanelNoJoinPermissionsAlert" /* 19267 */;
import VoicePanelMaxCapacityAlert from "VoicePanelMaxCapacityAlert" /* 19270 */;
import VoicePanelNsfwAlert from "VoicePanelNsfwAlert" /* 19271 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const VoicePanelSpoilerAlertDefault = VoicePanelSpoilerAlert;
const VoicePanelNoJoinPermissionsAlertDefault = VoicePanelNoJoinPermissionsAlert;
const VoicePanelMaxCapacityAlertDefault = VoicePanelMaxCapacityAlert;
const VoicePanelNsfwAlertDefault = VoicePanelNsfwAlert;
let _require, importDefault;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/voice_panel/native/hooks/useGuardedVoiceJoin.tsx");

export default function useGuardedVoiceJoin(channelId, arg1) {
  let canConnect;
  let closure_1;
  let guildId;
  let stateFromStores;
  _require = channelId;
  importDefault = arg1;
  let tmp2 = require("useCanConnect")(channelId);
  canConnect = tmp2.canConnect;
  let isAtMaxCapacity = tmp2.isAtMaxCapacity;
  const obj = guildId;
  guildId = guildId.useContext(require("VoicePanelStateContext")).guildId;
  let tmp3 = _require;
  let obj2 = require("get initialized");
  const items = [stateFromStores];
  const items1 = [channelId];
  stateFromStores = obj2.useStateFromStores(items, () => ChannelStore.getChannel(channelId), items1);
  let obj4 = require("CallTransferDockedCall");
  const isHeldElsewhere = obj4.useIsHeldElsewhere(channelId);
  if (isAtMaxCapacity) {
    let isGuildStageVoiceResult;
    if (stateFromStores != null) {
      isGuildStageVoiceResult = stateFromStores.isGuildStageVoice();
    }
    isAtMaxCapacity = !isGuildStageVoiceResult;
  }
  const tmp3Result = tmp3(canConnect[7]);
  let isChannelContentGated = tmp3Result.useIsChannelContentGated(stateFromStores);
  if (isChannelContentGated) {
    isChannelContentGated = null != guildId;
  }
  const tmp3Result2 = tmp3(canConnect[8]);
  let isChannelSpoilerGated = tmp3Result2.useIsChannelSpoilerGated(stateFromStores);
  if (isChannelSpoilerGated) {
    isChannelSpoilerGated = null != guildId;
  }
  const items2 = [stateFromStores, channelId, isHeldElsewhere, arg1];
  const onConnect = obj.useCallback(() => {
    let isGuildStageVoiceResult;
    if (stateFromStores != null) {
      isGuildStageVoiceResult = obj.isGuildStageVoice();
    }
    if (isGuildStageVoiceResult) {
      const obj4 = StageChannelModalActionCreators;
      obj4.connectAndOpen(stateFromStores);
    } else {
      const tmp2 = isHeldElsewhere;
      if (tmp2) {
        const obj2 = CallTransferActionCreators;
        const result = obj2.carryOverOtherDeviceCallState(channelId);
        if (closure_1 != null) {
          closure_1();
        }
      }
      const obj3 = SelectedChannelActionCreatorsDefault;
      const voiceChannel = obj3.selectVoiceChannel(channelId);
    }
  }, items2);
  const items3 = [canConnect, isAtMaxCapacity, channelId, isChannelContentGated, isChannelSpoilerGated, guildId, onConnect];
  return obj.useCallback(() => {
    if (canConnect) {
      const tmp2 = isAtMaxCapacity;
      if (!tmp2) {
        const tmp3 = isChannelContentGated;
        if (!tmp3) {
          const tmp4 = isChannelSpoilerGated;
          if (!tmp4) {
            onConnect();
          }
        }
      }
    }
    if (canConnect) {
      const tmp16 = isAtMaxCapacity;
      if (tmp16) {
        const openAlert4 = useAlertStore.openAlert;
        useAlertStore;
        openAlert4(VoicePanelMaxCapacityAlert.VOICE_PANEL_MAX_CAPACITY_KEY, jsx(VoicePanelMaxCapacityAlertDefault, { channelId }));
      } else {
        const tmp17 = isChannelContentGated;
        if (tmp17) {
          const openAlert3 = useAlertStore.openAlert;
          useAlertStore;
          openAlert3(VoicePanelNsfwAlert.VOICE_PANEL_NSFW_KEY, jsx(VoicePanelNsfwAlertDefault, { guildId, onConnect }));
        } else {
          const tmp18 = isChannelSpoilerGated;
          if (tmp18) {
            const openAlert2 = useAlertStore.openAlert;
            useAlertStore;
            openAlert2(VoicePanelSpoilerAlert.VOICE_PANEL_SPOILER_KEY, jsx(VoicePanelSpoilerAlertDefault, { channelId, onConnect }));
          }
        }
      }
    } else {
      const openAlert = useAlertStore.openAlert;
      useAlertStore;
      openAlert(VoicePanelNoJoinPermissionsAlert.VOICE_PANEL_NO_JOIN_PERMS_KEY, jsx(VoicePanelNoJoinPermissionsAlertDefault, {}));
    }
  }, items3);
};
