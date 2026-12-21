// Module ID: 21375
// Function ID: 21376
// Name: Disconnect
// Dependencies: [5151, 21376, 9382, 2]

// Module 21375 (Disconnect)
import CallsUtils from "CallsUtils" /* 9382 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21376 */;
import ChannelStore from "ChannelStore" /* 5151 */;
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
