// Module ID: 21091
// Function ID: 21092
// Name: ToggleSelfMute
// Dependencies: [5091, 21087, 13435, 13434, 2]

// Module 21091 (ToggleSelfMute)
import VoiceActionUtils from "VoiceActionUtils" /* 13434 */;
import useMuteStates from "useMuteStates" /* 13435 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21087 */;
import ChannelStore from "ChannelStore" /* 5091 */;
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
