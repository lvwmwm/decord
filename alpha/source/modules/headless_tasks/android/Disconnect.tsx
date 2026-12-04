// Module ID: 21111
// Function ID: 21112
// Name: Disconnect
// Dependencies: [5067, 21112, 9255, 2]

// Module 21111 (Disconnect)
import CallsUtils from "CallsUtils" /* 9255 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21112 */;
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
