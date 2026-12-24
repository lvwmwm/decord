// Module ID: 21517
// Function ID: 21518
// Name: ToggleDeafen
// Dependencies: [5250, 21514, 14934, 13872, 2]

// Module 21517 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13872 */;
import useDeafStates from "useDeafStates" /* 14934 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21514 */;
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
