// Module ID: 20954
// Function ID: 20955
// Name: SelectVoiceChannel
// Dependencies: [5038, 5399, 20947, 6023, 9061, 5751, 2]

// Module 20954 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5751 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6023 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9061 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20947 */;
import ChannelStore from "ChannelStore" /* 5038 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5399 */;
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
