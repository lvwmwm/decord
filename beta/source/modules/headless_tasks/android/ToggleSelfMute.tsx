// Module ID: 20936
// Function ID: 20937
// Name: ToggleSelfMute
// Dependencies: [5037, 20932, 13343, 13342, 2]

// Module 20936 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13342 */;
import useMuteStates from "useMuteStates" /* 13343 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20932 */;
import ChannelStore from "ChannelStore" /* 5037 */;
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
