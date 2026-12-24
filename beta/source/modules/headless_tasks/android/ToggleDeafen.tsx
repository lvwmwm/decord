// Module ID: 21500
// Function ID: 21501
// Name: ToggleDeafen
// Dependencies: [5248, 21497, 14922, 13862, 2]

// Module 21500 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13862 */;
import useDeafStates from "useDeafStates" /* 14922 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21497 */;
import ChannelStore from "ChannelStore" /* 5248 */;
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
