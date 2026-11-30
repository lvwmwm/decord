// Module ID: 20493
// Function ID: 20494
// Name: ToggleDeafen
// Dependencies: [4893, 20490, 10537, 10504, 2]

// Module 20493 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 10504 */;
import useDeafStates from "useDeafStates" /* 10537 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20490 */;
import ChannelStore from "ChannelStore" /* 4893 */;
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
