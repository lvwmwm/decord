// Module ID: 15889
// Function ID: 15890
// Name: getCurrentEmbeddedActivityChannel
// Dependencies: [4892, 4893, 2]
// Exports: default

// Module 15889 (getCurrentEmbeddedActivityChannel)
import EmbeddedActivitiesStore from "EmbeddedActivitiesStore" /* 4892 */;
import ChannelStore from "ChannelStore" /* 4893 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/getCurrentEmbeddedActivityChannel.tsx");

export default function getCurrentEmbeddedActivityChannel() {
  return ChannelStore.getChannel(EmbeddedActivitiesStore.getConnectedActivityChannelId());
};
