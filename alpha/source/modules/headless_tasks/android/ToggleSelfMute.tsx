// Module ID: 21320
// Function ID: 21321
// Name: ToggleSelfMute
// Dependencies: [5162, 21316, 13540, 13539, 2]

// Module 21320 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13539 */;
import useMuteStates from "useMuteStates" /* 13540 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21316 */;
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
