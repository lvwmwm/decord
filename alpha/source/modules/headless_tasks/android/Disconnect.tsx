// Module ID: 21054
// Function ID: 21055
// Name: Disconnect
// Dependencies: [5087, 21055, 9289, 2]

// Module 21054 (Disconnect)
import CallsUtils from "CallsUtils" /* 9289 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21055 */;
import ChannelStore from "ChannelStore" /* 5087 */;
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
