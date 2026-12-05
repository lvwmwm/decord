// Module ID: 21122
// Function ID: 21123
// Name: ToggleDeafen
// Dependencies: [5067, 21119, 14313, 13237, 2]

// Module 21122 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13237 */;
import useDeafStates from "useDeafStates" /* 14313 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21119 */;
import ChannelStore from "ChannelStore" /* 5067 */;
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
