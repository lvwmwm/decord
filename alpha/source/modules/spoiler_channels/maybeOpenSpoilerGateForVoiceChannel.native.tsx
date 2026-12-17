// Module ID: 15283
// Function ID: 15284
// Name: maybeOpenSpoilerGateForVoiceChannel
// Dependencies: [5167, 21, 6017, 5768, 15284, 2]
// Exports: maybeOpenSpoilerGateForVoiceChannel

// Module 15283 (maybeOpenSpoilerGateForVoiceChannel)
import Fragment from "Fragment" /* 21 */;
import useAlertStore from "useAlertStore" /* 5768 */;
import SpoilerChannelUtils from "SpoilerChannelUtils" /* 6017 */;
import VoicePanelSpoilerAlert from "VoicePanelSpoilerAlert" /* 15284 */;
import ChannelStore from "ChannelStore" /* 5167 */;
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
