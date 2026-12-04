// Module ID: 21116
// Function ID: 21117
// Name: ToggleSelfMute
// Dependencies: [5067, 21112, 13237, 13236, 2]

// Module 21116 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13236 */;
import useMuteStates from "useMuteStates" /* 13237 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21112 */;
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
