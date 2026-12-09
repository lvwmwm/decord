// Module ID: 20935
// Function ID: 20936
// Name: ToggleDeafen
// Dependencies: [5037, 20932, 14423, 13342, 2]

// Module 20935 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13342 */;
import useDeafStates from "useDeafStates" /* 14423 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20932 */;
import ChannelStore from "ChannelStore" /* 5037 */;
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
