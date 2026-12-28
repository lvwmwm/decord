// Module ID: 21521
// Function ID: 21522
// Name: Disconnect
// Dependencies: [5250, 21522, 9502, 2]

// Module 21521 (Disconnect)
import CallsUtils from "CallsUtils" /* 9502 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21522 */;
import ChannelStore from "ChannelStore" /* 5250 */;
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
