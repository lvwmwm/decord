// Module ID: 21047
// Function ID: 21048
// Name: SelectVoiceChannel
// Dependencies: [5003, 5364, 21040, 5982, 9016, 5712, 2]

// Module 21047 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5712 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 5982 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9016 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21040 */;
import ChannelStore from "ChannelStore" /* 5003 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5364 */;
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
