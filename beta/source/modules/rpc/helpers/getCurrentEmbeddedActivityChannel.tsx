// Module ID: 16862
// Function ID: 16863
// Name: getCurrentEmbeddedActivityChannel
// Dependencies: [5247, 5248, 2]
// Exports: default

// Module 16862 (getCurrentEmbeddedActivityChannel)
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 5247 */;
import ChannelStore from "ChannelStore" /* 5248 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getCurrentEmbeddedActivityChannel.tsx");

export default function getCurrentEmbeddedActivityChannel() {
  return ChannelStore.getChannel(EmbeddedActivitiesStore.getConnectedActivityChannelId());
};
