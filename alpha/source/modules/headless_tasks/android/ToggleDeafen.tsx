// Module ID: 21010
// Function ID: 21011
// Name: ToggleDeafen
// Dependencies: [5053, 21007, 14453, 13374, 2]

// Module 21010 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13374 */;
import useDeafStates from "useDeafStates" /* 14453 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21007 */;
import ChannelStore from "ChannelStore" /* 5053 */;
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
