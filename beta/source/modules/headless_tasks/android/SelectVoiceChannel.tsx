// Module ID: 20930
// Function ID: 20931
// Name: SelectVoiceChannel
// Dependencies: [5035, 5396, 20923, 6020, 9053, 5748, 2]

// Module 20930 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5748 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6020 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9053 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20923 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5396 */;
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
