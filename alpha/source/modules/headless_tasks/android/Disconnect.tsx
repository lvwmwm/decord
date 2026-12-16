// Module ID: 21310
// Function ID: 21311
// Name: Disconnect
// Dependencies: [5162, 21311, 9382, 2]

// Module 21310 (Disconnect)
import CallsUtils from "CallsUtils" /* 9382 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21311 */;
import ChannelStore from "ChannelStore" /* 5162 */;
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
