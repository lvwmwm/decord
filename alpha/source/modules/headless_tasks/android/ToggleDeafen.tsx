// Module ID: 20886
// Function ID: 20887
// Name: ToggleDeafen
// Dependencies: [5035, 20883, 14377, 13296, 2]

// Module 20886 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13296 */;
import useDeafStates from "useDeafStates" /* 14377 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20883 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/headless_tasks/android/ToggleDeafen.tsx");

export default (channelId) => {
  channelId = channelId.channelId;
  const promise = new Promise((arg0) => {
    let closure_0 = arg0;
    let obj = HeadlessTaskUtilsDefault;
    obj.awaitStorage(() => {
      const channel = ChannelStore.getChannel(channelId);
      const obj = useDeafStates;
      const deafStates = obj.getDeafStates(channel);
      const obj2 = VoiceActionUtils;
      obj2.createDeafHandler(deafStates).onPress();
      closure_0(true);
    });
  });
  return promise;
};
