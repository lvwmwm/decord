// Module ID: 20887
// Function ID: 20888
// Name: ToggleSelfMute
// Dependencies: [5035, 20883, 13297, 13296, 2]

// Module 20887 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13296 */;
import useMuteStates from "useMuteStates" /* 13297 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20883 */;
import ChannelStore from "ChannelStore" /* 5035 */;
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
