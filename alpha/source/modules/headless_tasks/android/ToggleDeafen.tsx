// Module ID: 21058
// Function ID: 21059
// Name: ToggleDeafen
// Dependencies: [5087, 21055, 14497, 13417, 2]

// Module 21058 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13417 */;
import useDeafStates from "useDeafStates" /* 14497 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21055 */;
import ChannelStore from "ChannelStore" /* 5087 */;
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
