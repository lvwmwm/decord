// Module ID: 15127
// Function ID: 15128
// Name: ChannelCallHeaderButtons
// Dependencies: [19, 2140, 21, 504, 15018, 1114, 15128, 5753, 10124, 10125, 15129, 5970, 2]
// Exports: CameraButton, GridButton

// Module 15127 (ChannelCallHeaderButtons)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import AudioActionCreatorsDefault from "AudioActionCreators" /* 5753 */;
import ChannelRTCActionCreatorsDefault from "ChannelRTCActionCreators" /* 5970 */;
import useIsPrivateAudioOnlyCallDefault from "useIsPrivateAudioOnlyCall" /* 10124 */;
import useSelectedParticipantDefault from "useSelectedParticipant" /* 10125 */;
import ChannelCallNavigatorIconDefault from "ChannelCallNavigatorIcon" /* 15018 */;
import AssetRegistryDefault from "AssetRegistry" /* 15128 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 15129 */;
import react from "react" /* 19 */;
import MediaEngineStore from "MediaEngineStore" /* 2140 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/video_calls/native/components/ChannelCallHeaderButtons.tsx");

export function CameraButton() {
  let obj = get_initialized;
  const items = [MediaEngineStore];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const obj = { isVideoEnabled: MediaEngineStore.isVideoEnabled(), videoDeviceId: MediaEngineStore.getVideoDeviceId(), videoDevices: MediaEngineStore.getVideoDevices() };
    return obj;
  });
  ({ videoDeviceId: require, videoDevices: importDefault } = stateFromStoresObject);
  let tmp4 = null;
  if (stateFromStoresObject.isVideoEnabled) {
    ChannelCallNavigatorIconDefault;
    const intl = tmp(1114).intl;
    tmp4 = <tmp7 accessibilityLabel={intl.string(intl2.t["t9eQ/g"])} source={AssetRegistryDefault} onPress={function handleCamera() {
      const keys = Object.keys(importDefault);
      const found = keys.find((item) => item !== closure_1_0);
      if (null != found) {
        const obj = AudioActionCreatorsDefault;
        obj.setVideoDevice(found);
      }
    }} disableBackground />;
  }
  return tmp4;
}
export function GridButton(channel) {
  channel = channel.channel;
  let tmp4 = null;
  const tmp3 = useIsPrivateAudioOnlyCallDefault(channel);
  if (null != useSelectedParticipantDefault(channel)) {
    tmp4 = null;
    if (!tmp3) {
      ChannelCallNavigatorIconDefault;
      const intl = channel(1114).intl;
      tmp4 = <tmpResult accessibilityLabel={intl.string(channel(1114).t.HK4JIu)} source={AssetRegistryDefault2} onPress={function onPress() {
        const obj = ChannelRTCActionCreatorsDefault;
        return obj.selectParticipant(channel.id, null);
      }} disableBackground />;
    }
  }
  return tmp4;
}
