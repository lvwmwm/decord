// Module ID: 21044
// Function ID: 21045
// Name: ToggleSelfMute
// Dependencies: [5003, 21040, 13170, 13169, 2]

// Module 21044 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13169 */;
import useMuteStates from "useMuteStates" /* 13170 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21040 */;
import ChannelStore from "ChannelStore" /* 5003 */;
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
