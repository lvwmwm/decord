// Module ID: 20950
// Function ID: 20951
// Name: ToggleDeafen
// Dependencies: [5038, 20947, 14429, 13350, 2]

// Module 20950 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13350 */;
import useDeafStates from "useDeafStates" /* 14429 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20947 */;
import ChannelStore from "ChannelStore" /* 5038 */;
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
