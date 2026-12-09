// Module ID: 20927
// Function ID: 20928
// Name: ToggleSelfMute
// Dependencies: [5035, 20923, 13341, 13340, 2]

// Module 20927 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13340 */;
import useMuteStates from "useMuteStates" /* 13341 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20923 */;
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
