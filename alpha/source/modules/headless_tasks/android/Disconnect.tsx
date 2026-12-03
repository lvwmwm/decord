// Module ID: 21039
// Function ID: 21040
// Name: Disconnect
// Dependencies: [5003, 21040, 9192, 2]

// Module 21039 (Disconnect)
import CallsUtils from "CallsUtils" /* 9192 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21040 */;
import ChannelStore from "ChannelStore" /* 5003 */;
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
