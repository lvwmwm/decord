// Module ID: 20880
// Function ID: 20881
// Name: Disconnect
// Dependencies: [5035, 20881, 9228, 2]

// Module 20880 (Disconnect)
import CallsUtils from "CallsUtils" /* 9228 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 20881 */;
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
