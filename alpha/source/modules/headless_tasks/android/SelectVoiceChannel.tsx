// Module ID: 20890
// Function ID: 20891
// Name: SelectVoiceChannel
// Dependencies: [5035, 5396, 20883, 6019, 9052, 5747, 2]

// Module 20890 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5747 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6019 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9052 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20883 */;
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
