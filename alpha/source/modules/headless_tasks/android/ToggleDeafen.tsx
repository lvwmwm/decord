// Module ID: 21371
// Function ID: 21372
// Name: ToggleDeafen
// Dependencies: [5151, 21368, 14759, 13699, 2]

// Module 21371 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13699 */;
import useDeafStates from "useDeafStates" /* 14759 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21368 */;
import ChannelStore from "ChannelStore" /* 5151 */;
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
