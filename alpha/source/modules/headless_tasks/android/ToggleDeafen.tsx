// Module ID: 21157
// Function ID: 21158
// Name: ToggleDeafen
// Dependencies: [5093, 21154, 14536, 13456, 2]

// Module 21157 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13456 */;
import useDeafStates from "useDeafStates" /* 14536 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21154 */;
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
