// Module ID: 20494
// Function ID: 20495
// Name: ToggleSelfMute
// Dependencies: [4893, 20490, 10407, 10504, 2]

// Module 20494 (ToggleSelfMute)
import useMuteStates from "useMuteStates" /* 10407 */;
import VoiceActionUtils from "VoiceActionUtils" /* 10504 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20490 */;
import ChannelStore from "ChannelStore" /* 4893 */;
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
