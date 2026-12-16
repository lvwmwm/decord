// Module ID: 15033
// Function ID: 15034
// Name: maybeOpenSpoilerGateForVoiceChannel
// Dependencies: [5037, 21, 5881, 5632, 15034, 2]
// Exports: maybeOpenSpoilerGateForVoiceChannel

// Module 15033 (maybeOpenSpoilerGateForVoiceChannel)
import Fragment from "Fragment" /* 21 */;
import useAlertStore from "useAlertStore" /* 5632 */;
import SpoilerChannelUtils from "SpoilerChannelUtils" /* 5881 */;
import VoicePanelSpoilerAlert from "VoicePanelSpoilerAlert" /* 15034 */;
import ChannelStore from "ChannelStore" /* 5037 */;
import size from "module_2" /* 2 */;

const VoicePanelSpoilerAlertDefault = VoicePanelSpoilerAlert;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/spoiler_channels/maybeOpenSpoilerGateForVoiceChannel.native.tsx");

export function maybeOpenSpoilerGateForVoiceChannel(id) {
  const channel = ChannelStore.getChannel(id);
  let tmp2 = null == channel;
  if (!tmp2) {
    const obj = SpoilerChannelUtils;
    tmp2 = !obj.shouldShowSpoilerGateForChannelId(id);
  }
  let flag = !tmp2;
  if (flag) {
    const openAlert = useAlertStore.openAlert;
    useAlertStore;
    openAlert(VoicePanelSpoilerAlert.VOICE_PANEL_SPOILER_KEY, jsx(VoicePanelSpoilerAlertDefault, { channelId: channel.id }));
    flag = true;
  }
  return flag;
}
