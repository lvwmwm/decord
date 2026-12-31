// Module ID: 21581
// Function ID: 21582
// Name: ToggleSelfMute
// Dependencies: [5250, 21577, 14050, 14049, 2]

// Module 21581 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 14049 */;
import useMuteStates from "useMuteStates" /* 14050 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21577 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/headless_tasks/android/ToggleSelfMute.tsx");

export default (channelId) => {
  channelId = channelId.channelId;
  const promise = new Promise((arg0) => {
    let closure_0 = arg0;
    let obj = HeadlessTaskUtilsDefault;
    obj.awaitStorage(() => {
      const channel = ChannelStore.getChannel(channelId);
      const obj = useMuteStates;
      const muteStates = obj.getMuteStates({ channel });
      const obj2 = VoiceActionUtils;
      obj2.createMuteHandler(muteStates).onPress();
      closure_0(true);
    });
  });
  return promise;
};
