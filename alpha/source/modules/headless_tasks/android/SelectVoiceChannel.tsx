// Module ID: 21094
// Function ID: 21095
// Name: SelectVoiceChannel
// Dependencies: [5091, 5451, 21087, 6074, 9124, 5802, 2]

// Module 21094 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5802 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6074 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9124 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21087 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5451 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/headless_tasks/android/SelectVoiceChannel.tsx");

export default (arg0) => {
  ({ channelId: require, connectToVoice: importDefault } = arg0);
  const promise = new Promise((arg0) => {
    let closure_0 = arg0;
    let obj = HeadlessTaskUtilsDefault;
    obj.awaitStorage(() => {
      const tmp = importDefault;
      if (tmp) {
        const obj = SelectedChannelActionCreatorsDefault;
        const voiceChannel = obj.selectVoiceChannel(require);
      }
      if (RTCConnectionStore.getChannelId() === require) {
        const channel = ChannelStore.getChannel(tmp6);
        if (null != channel) {
          const obj3 = PrivateChannelCallUtils;
          const result = obj3.navigateToVoiceChannel(channel);
        }
      } else {
        const obj2 = transitionToChannel;
        obj2.transitionToChannel(require);
      }
      closure_0(true);
    });
  });
  return promise;
};
