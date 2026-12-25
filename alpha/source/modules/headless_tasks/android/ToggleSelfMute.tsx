// Module ID: 21519
// Function ID: 21520
// Name: ToggleSelfMute
// Dependencies: [5250, 21515, 13873, 13872, 2]

// Module 21519 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13872 */;
import useMuteStates from "useMuteStates" /* 13873 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21515 */;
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
