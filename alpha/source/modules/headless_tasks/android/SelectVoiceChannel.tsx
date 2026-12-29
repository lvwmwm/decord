// Module ID: 21551
// Function ID: 21552
// Name: SelectVoiceChannel
// Dependencies: [5250, 5595, 21544, 6240, 9326, 5966, 2]

// Module 21551 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5966 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6240 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9326 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21544 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5595 */;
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
