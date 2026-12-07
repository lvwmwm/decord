// Module ID: 20933
// Function ID: 20934
// Name: Disconnect
// Dependencies: [5035, 20934, 9229, 2]

// Module 20933 (Disconnect)
import CallsUtils from "CallsUtils" /* 9229 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20934 */;
import ChannelStore from "ChannelStore" /* 5035 */;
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
