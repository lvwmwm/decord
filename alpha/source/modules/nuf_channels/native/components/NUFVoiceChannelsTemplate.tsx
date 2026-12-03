// Module ID: 9026
// Function ID: 9027
// Name: NUFVoiceChannelsTemplate
// Dependencies: [19, 21, 9027, 1112, 9028, 9019, 2022, 5982, 2]
// Exports: default

// Module 9026 (NUFVoiceChannelsTemplate)
import Fragment from "Fragment" /* 21 */;
import KeyboardManagerUtilsAll from "KeyboardManagerUtils" /* 2022 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 5982 */;
import NUFChannelsManagerDefault from "NUFChannelsManager" /* 9019 */;
import NUFTemplateDefault from "NUFTemplate" /* 9027 */;
import AssetRegistryDefault from "AssetRegistry" /* 9028 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/nuf_channels/native/components/NUFVoiceChannelsTemplate.tsx");

export default function NUFVoiceChannelsTemplate(channel) {
  channel = channel.channel;
  NUFTemplateDefault;
  const intl = channel(1112).intl;
  const intl2 = channel(1112).intl;
  const intl3 = channel(1112).intl;
  return <tmp title={intl.string(channel(1112).t.w5HAll)} description={intl2.string(channel(1112).t.Ww4hhq)} imageSrc={AssetRegistryDefault} CTALabel={intl3.string(channel(1112).t.eIi3Om)} onCTAPress={function onCTAPress() {
    const obj = NUFChannelsManagerDefault;
    const result = obj.handleVoiceChannelsOnboard();
    const obj2 = KeyboardManagerUtilsAll;
    const result1 = obj2.dismissGlobalKeyboard();
    const obj3 = SelectedChannelActionCreatorsDefault;
    const voiceChannel = obj3.selectVoiceChannel(channel.id);
  }} />;
};
