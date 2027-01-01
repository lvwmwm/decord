// Module ID: 9336
// Function ID: 9337
// Name: NUFVoiceChannelsTemplate
// Dependencies: [19, 21, 9337, 1114, 9338, 9329, 2027, 6240, 2]
// Exports: default

// Module 9336 (NUFVoiceChannelsTemplate)
import Fragment from "Fragment" /* 21 */;
import KeyboardManagerUtilsAll from "KeyboardManagerUtils" /* 2027 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6240 */;
import NUFChannelsManagerDefault from "NUFChannelsManager" /* 9329 */;
import NUFTemplateDefault from "NUFTemplate" /* 9337 */;
import AssetRegistryDefault from "AssetRegistry" /* 9338 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/nuf_channels/native/components/NUFVoiceChannelsTemplate.tsx");

export default function NUFVoiceChannelsTemplate(channel) {
  channel = channel.channel;
  NUFTemplateDefault;
  const intl = channel(1114).intl;
  const intl2 = channel(1114).intl;
  const intl3 = channel(1114).intl;
  return <tmp title={intl.string(channel(1114).t.w5HAll)} description={intl2.string(channel(1114).t.Ww4hhq)} imageSrc={AssetRegistryDefault} CTALabel={intl3.string(channel(1114).t.eIi3Om)} onCTAPress={function onCTAPress() {
    const obj = NUFChannelsManagerDefault;
    const result = obj.handleVoiceChannelsOnboard();
    const obj2 = KeyboardManagerUtilsAll;
    const result1 = obj2.dismissGlobalKeyboard();
    const obj3 = SelectedChannelActionCreatorsDefault;
    const voiceChannel = obj3.selectVoiceChannel(channel.id);
  }} />;
};
