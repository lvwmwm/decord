// Module ID: 21372
// Function ID: 21373
// Name: ToggleSelfMute
// Dependencies: [5151, 21368, 13700, 13699, 2]

// Module 21372 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13699 */;
import useMuteStates from "useMuteStates" /* 13700 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21368 */;
import ChannelStore from "ChannelStore" /* 5151 */;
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
