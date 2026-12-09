// Module ID: 20939
// Function ID: 20940
// Name: SelectVoiceChannel
// Dependencies: [5037, 5398, 20932, 6022, 9055, 5750, 2]

// Module 20939 (SelectVoiceChannel)
import transitionToChannel from "transitionToChannel" /* 5750 */;
import SelectedChannelActionCreatorsDefault from "SelectedChannelActionCreators" /* 6022 */;
import PrivateChannelCallUtils from "PrivateChannelCallUtils" /* 9055 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20932 */;
import ChannelStore from "ChannelStore" /* 5037 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5398 */;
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
