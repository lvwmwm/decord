// Module ID: 21359
// Function ID: 21360
// Name: Disconnect
// Dependencies: [5167, 21360, 9394, 2]

// Module 21359 (Disconnect)
import CallsUtils from "CallsUtils" /* 9394 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21360 */;
import ChannelStore from "ChannelStore" /* 5167 */;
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
