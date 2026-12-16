// Module ID: 21318
// Function ID: 21319
// Name: SelectVoiceChannel
// Dependencies: [5162, 5515, 21311, 6144, 9206, 5871, 2]

// Module 21318 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5871 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6144 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9206 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21311 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5515 */;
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
