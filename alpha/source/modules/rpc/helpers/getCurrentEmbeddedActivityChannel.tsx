// Module ID: 16301
// Function ID: 16302
// Name: getCurrentEmbeddedActivityChannel
// Dependencies: [5037, 5038, 2]
// Exports: default

// Module 16301 (getCurrentEmbeddedActivityChannel)
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5037 */;
import ChannelStore from "ChannelStore" /* 5038 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getCurrentEmbeddedActivityChannel.tsx");

export default function getCurrentEmbeddedActivityChannel() {
  return ChannelStore.getChannel(EmbeddedActivitiesStore.getConnectedActivityChannelId());
};
