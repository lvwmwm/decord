// Module ID: 21496
// Function ID: 21497
// Name: Disconnect
// Dependencies: [5248, 21497, 9496, 2]

// Module 21496 (Disconnect)
import CallsUtils from "CallsUtils" /* 9496 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21497 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/headless_tasks/android/Disconnect.tsx");

export default (channelId) => {
  channelId = channelId.channelId;
  const promise = new Promise((arg0) => {
    let closure_0 = arg0;
    let obj = HeadlessTaskUtilsDefault;
    obj.awaitStorage(() => {
      const channel = ChannelStore.getChannel(channelId);
      if (null != channel) {
        const obj = CallsUtils;
        obj.handleDisconnect(channel);
      }
      closure_0(true);
    });
  });
  return promise;
};
