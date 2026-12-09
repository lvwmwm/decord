// Module ID: 21006
// Function ID: 21007
// Name: Disconnect
// Dependencies: [5053, 21007, 9253, 2]

// Module 21006 (Disconnect)
import CallsUtils from "CallsUtils" /* 9253 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21007 */;
import ChannelStore from "ChannelStore" /* 5053 */;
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
