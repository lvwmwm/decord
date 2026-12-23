// Module ID: 21501
// Function ID: 21502
// Name: ToggleSelfMute
// Dependencies: [5248, 21497, 13863, 13862, 2]

// Module 21501 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13862 */;
import useMuteStates from "useMuteStates" /* 13863 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21497 */;
import ChannelStore from "ChannelStore" /* 5248 */;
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
