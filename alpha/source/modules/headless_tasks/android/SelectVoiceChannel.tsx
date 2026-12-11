// Module ID: 21062
// Function ID: 21063
// Name: SelectVoiceChannel
// Dependencies: [5087, 5447, 21055, 6071, 9113, 5799, 2]

// Module 21062 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5799 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6071 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9113 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21055 */;
import ChannelStore from "ChannelStore" /* 5087 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5447 */;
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
