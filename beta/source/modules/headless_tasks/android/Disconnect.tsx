// Module ID: 21151
// Function ID: 21152
// Name: Disconnect
// Dependencies: [5093, 21152, 9305, 2]

// Module 21151 (Disconnect)
import CallsUtils from "CallsUtils" /* 9305 */;
import HeadlessTaskUtilsDefault from "HeadlessTaskUtils" /* 21152 */;
import ChannelStore from "ChannelStore" /* 5093 */;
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
