// Module ID: 21158
// Function ID: 21159
// Name: ToggleSelfMute
// Dependencies: [5093, 21154, 13457, 13456, 2]

// Module 21158 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13456 */;
import useMuteStates from "useMuteStates" /* 13457 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21154 */;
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
