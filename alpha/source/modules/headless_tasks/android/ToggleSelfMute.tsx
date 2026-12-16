// Module ID: 21315
// Function ID: 21316
// Name: ToggleSelfMute
// Dependencies: [5162, 21311, 13538, 13537, 2]

// Module 21315 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13537 */;
import useMuteStates from "useMuteStates" /* 13538 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21311 */;
import ChannelStore from "ChannelStore" /* 5162 */;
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
