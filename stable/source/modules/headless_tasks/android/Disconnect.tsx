// Module ID: 20548
// Function ID: 20549
// Name: Disconnect
// Dependencies: [4950, 20549, 8695, 2]

// Module 20548 (Disconnect)
import CallsUtils from "CallsUtils" /* 8695 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20549 */;
import ChannelStore from "ChannelStore" /* 4950 */;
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
