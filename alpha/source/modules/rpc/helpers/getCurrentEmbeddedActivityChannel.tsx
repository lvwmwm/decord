// Module ID: 16416
// Function ID: 16417
// Name: getCurrentEmbeddedActivityChannel
// Dependencies: [5092, 5093, 2]
// Exports: default

// Module 16416 (getCurrentEmbeddedActivityChannel)
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5092 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getCurrentEmbeddedActivityChannel.tsx");

export default function getCurrentEmbeddedActivityChannel() {
  return ChannelStore.getChannel(EmbeddedActivitiesStore.getConnectedActivityChannelId());
};
