// Module ID: 21409
// Function ID: 21410
// Name: ToggleDeafen
// Dependencies: [5179, 21406, 14690, 13628, 2]

// Module 21409 (ToggleDeafen)
import VoiceActionUtils from "VoiceActionUtils" /* 13628 */;
import useDeafStates from "useDeafStates" /* 14690 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21406 */;
import ChannelStore from "ChannelStore" /* 5179 */;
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
