// Module ID: 21548
// Function ID: 21549
// Name: ToggleSelfMute
// Dependencies: [5250, 21544, 13943, 13942, 2]

// Module 21548 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13942 */;
import useMuteStates from "useMuteStates" /* 13943 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21544 */;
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
