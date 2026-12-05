// Module ID: 21123
// Function ID: 21124
// Name: ToggleSelfMute
// Dependencies: [5067, 21119, 13238, 13237, 2]

// Module 21123 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13237 */;
import useMuteStates from "useMuteStates" /* 13238 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21119 */;
import ChannelStore from "ChannelStore" /* 5067 */;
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
