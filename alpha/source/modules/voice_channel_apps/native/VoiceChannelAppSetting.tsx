// Module ID: 20142
// Function ID: 20143
// Name: VoiceChannelAppSetting
// Dependencies: [19, 21, 20143, 9404, 5579, 1114, 4595, 2]
// Exports: default

// Module 20142 (VoiceChannelAppSetting)
import Fragment from "Fragment" /* 21 */;
import _modDef4595 from "module_4595" /* 4595 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import AppChannelApplicationSelectorDefault from "AppChannelApplicationSelector" /* 9404 */;
import useVoiceChannelApp from "useVoiceChannelApp" /* 20143 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/voice_channel_apps/native/VoiceChannelAppSetting.tsx");

export default function VoiceChannelAppSetting(channel) {
  let guildId;
  let onChange;
  channel = channel.channel;
  ({ guildId, onChange } = channel);
  let tmp3 = null;
  const obj = useVoiceChannelApp;
  if (obj.useCanConfigureVoiceChannelApp(channel)) {
    AppChannelApplicationSelectorDefault;
    const intl = tmp(1114).intl;
    const intl2 = tmp(1114).intl;
    ({ id: obj2.channelId, application_id: obj2.selectedApplicationId } = channel);
    tmp3 = <tmp6 surface={EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL} label={intl.string(_modDef4595.AdT7SZ)} description={intl2.string(_modDef4595["wKSjL/"])} guildId={guildId} channelId={null} selectedApplicationId={null} onChange={onChange} />;
  }
  return tmp3;
};
