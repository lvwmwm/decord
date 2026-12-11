// Module ID: 21086
// Function ID: 21087
// Name: Disconnect
// Dependencies: [5091, 21087, 9300, 2]

// Module 21086 (Disconnect)
import CallsUtils from "CallsUtils" /* 9300 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21087 */;
import ChannelStore from "ChannelStore" /* 5091 */;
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
