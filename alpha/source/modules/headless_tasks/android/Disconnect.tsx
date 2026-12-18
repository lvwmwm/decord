// Module ID: 21405
// Function ID: 21406
// Name: Disconnect
// Dependencies: [5179, 21406, 9410, 2]

// Module 21405 (Disconnect)
import CallsUtils from "CallsUtils" /* 9410 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21406 */;
import ChannelStore from "ChannelStore" /* 5179 */;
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
