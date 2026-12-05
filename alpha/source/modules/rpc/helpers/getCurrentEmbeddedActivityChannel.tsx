// Module ID: 16232
// Function ID: 16233
// Name: getCurrentEmbeddedActivityChannel
// Dependencies: [5034, 5035, 2]
// Exports: default

// Module 16232 (getCurrentEmbeddedActivityChannel)
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5034 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getCurrentEmbeddedActivityChannel.tsx");

export default function getCurrentEmbeddedActivityChannel() {
  return ChannelStore.getChannel(EmbeddedActivitiesStore.getConnectedActivityChannelId());
};
