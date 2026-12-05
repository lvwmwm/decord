// Module ID: 21118
// Function ID: 21119
// Name: Disconnect
// Dependencies: [5067, 21119, 9256, 2]

// Module 21118 (Disconnect)
import CallsUtils from "CallsUtils" /* 9256 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21119 */;
import ChannelStore from "ChannelStore" /* 5067 */;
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
