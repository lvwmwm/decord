// Module ID: 21504
// Function ID: 21505
// Name: SelectVoiceChannel
// Dependencies: [5248, 5592, 21497, 6237, 9320, 5963, 2]

// Module 21504 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5963 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6237 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9320 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21497 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5592 */;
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
