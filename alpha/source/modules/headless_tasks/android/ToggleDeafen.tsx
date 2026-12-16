// Module ID: 21314
// Function ID: 21315
// Name: ToggleDeafen
// Dependencies: [5162, 21311, 14622, 13537, 2]

// Module 21314 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13537 */;
import useDeafStates from "useDeafStates" /* 14622 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21311 */;
import ChannelStore from "ChannelStore" /* 5162 */;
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
