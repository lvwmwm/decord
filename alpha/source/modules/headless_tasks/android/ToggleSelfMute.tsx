// Module ID: 21145
// Function ID: 21146
// Name: ToggleSelfMute
// Dependencies: [5093, 21141, 13451, 13450, 2]

// Module 21145 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13450 */;
import useMuteStates from "useMuteStates" /* 13451 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21141 */;
import ChannelStore from "ChannelStore" /* 5093 */;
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
