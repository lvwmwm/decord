// Module ID: 21115
// Function ID: 21116
// Name: ToggleDeafen
// Dependencies: [5067, 21112, 14312, 13236, 2]

// Module 21115 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13236 */;
import useDeafStates from "useDeafStates" /* 14312 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21112 */;
import ChannelStore from "ChannelStore" /* 5067 */;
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
