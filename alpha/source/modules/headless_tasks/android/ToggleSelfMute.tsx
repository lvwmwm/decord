// Module ID: 20951
// Function ID: 20952
// Name: ToggleSelfMute
// Dependencies: [5038, 20947, 13351, 13350, 2]

// Module 20951 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13350 */;
import useMuteStates from "useMuteStates" /* 13351 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20947 */;
import ChannelStore from "ChannelStore" /* 5038 */;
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
