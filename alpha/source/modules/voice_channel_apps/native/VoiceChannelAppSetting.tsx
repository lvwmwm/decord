// Module ID: 20159
// Function ID: 20160
// Name: VoiceChannelAppSetting
// Dependencies: [19, 21, 20160, 9409, 5581, 1114, 4597, 2]
// Exports: default

// Module 20159 (VoiceChannelAppSetting)
import Fragment from "Fragment" /* 21 */;
import _modDef4597 from "module_4597" /* 4597 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import AppChannelApplicationSelectorDefault from "AppChannelApplicationSelector" /* 9409 */;
import useVoiceChannelApp from "useVoiceChannelApp" /* 20160 */;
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
    tmp3 = <tmp6 surface={EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL} label={intl.string(_modDef4597.AdT7SZ)} description={intl2.string(_modDef4597["wKSjL/"])} guildId={guildId} channelId={null} selectedApplicationId={null} onChange={onChange} />;
  }
  return tmp3;
};
