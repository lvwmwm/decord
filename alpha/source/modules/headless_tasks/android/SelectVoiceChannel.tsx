// Module ID: 21413
// Function ID: 21414
// Name: SelectVoiceChannel
// Dependencies: [5179, 5523, 21406, 6169, 9234, 5895, 2]

// Module 21413 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5895 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6169 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9234 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21406 */;
import ChannelStore from "ChannelStore" /* 5179 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5523 */;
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
