// Module ID: 16550
// Function ID: 16551
// Name: getCurrentEmbeddedActivityChannel
// Dependencies: [5166, 5167, 2]
// Exports: default

// Module 16550 (getCurrentEmbeddedActivityChannel)
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5166 */;
import ChannelStore from "ChannelStore" /* 5167 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getCurrentEmbeddedActivityChannel.tsx");

export default function getCurrentEmbeddedActivityChannel() {
  return ChannelStore.getChannel(EmbeddedActivitiesStore.getConnectedActivityChannelId());
};
