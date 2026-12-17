// Module ID: 21367
// Function ID: 21368
// Name: SelectVoiceChannel
// Dependencies: [5167, 5521, 21360, 6159, 9218, 5886, 2]

// Module 21367 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5886 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6159 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9218 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21360 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5521 */;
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
