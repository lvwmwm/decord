// Module ID: 21364
// Function ID: 21365
// Name: ToggleSelfMute
// Dependencies: [5167, 21360, 13606, 13605, 2]

// Module 21364 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13605 */;
import useMuteStates from "useMuteStates" /* 13606 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21360 */;
import ChannelStore from "ChannelStore" /* 5167 */;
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
