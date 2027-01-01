// Module ID: 21586
// Function ID: 21587
// Name: ToggleDeafen
// Dependencies: [5250, 21583, 15113, 14062, 2]

// Module 21586 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 14062 */;
import useDeafStates from "useDeafStates" /* 15113 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21583 */;
import ChannelStore from "ChannelStore" /* 5250 */;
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
