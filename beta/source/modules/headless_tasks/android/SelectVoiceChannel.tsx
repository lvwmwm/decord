// Module ID: 20556
// Function ID: 20557
// Name: SelectVoiceChannel
// Dependencies: [4950, 5909, 20549, 6855, 8508, 6184, 2]

// Module 20556 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 6184 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6855 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 8508 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20549 */;
import ChannelStore from "ChannelStore" /* 4950 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5909 */;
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
