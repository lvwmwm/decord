// Module ID: 21375
// Function ID: 21376
// Name: SelectVoiceChannel
// Dependencies: [5151, 5495, 21368, 6141, 9206, 5867, 2]

// Module 21375 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5867 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6141 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9206 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21368 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5495 */;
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
