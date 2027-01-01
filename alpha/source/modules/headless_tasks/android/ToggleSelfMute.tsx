// Module ID: 21587
// Function ID: 21588
// Name: ToggleSelfMute
// Dependencies: [5250, 21583, 14063, 14062, 2]

// Module 21587 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 14062 */;
import useMuteStates from "useMuteStates" /* 14063 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21583 */;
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
