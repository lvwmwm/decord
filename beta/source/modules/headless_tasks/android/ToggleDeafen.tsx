// Module ID: 21155
// Function ID: 21156
// Name: ToggleDeafen
// Dependencies: [5093, 21152, 14536, 13456, 2]

// Module 21155 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13456 */;
import useDeafStates from "useDeafStates" /* 14536 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21152 */;
import ChannelStore from "ChannelStore" /* 5093 */;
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
