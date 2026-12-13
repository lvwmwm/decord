// Module ID: 16417
// Function ID: 16418
// Name: getCurrentEmbeddedActivityChannel
// Dependencies: [5092, 5093, 2]
// Exports: default

// Module 16417 (getCurrentEmbeddedActivityChannel)
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5092 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getCurrentEmbeddedActivityChannel.tsx");

export default function getCurrentEmbeddedActivityChannel() {
  return ChannelStore.getChannel(EmbeddedActivitiesStore.getConnectedActivityChannelId());
};
