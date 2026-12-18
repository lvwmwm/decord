// Module ID: 18734
// Function ID: 18735
// Name: useActiveEventOrStageInstanceChannel
// Dependencies: [5179, 9248, 18733, 2]
// Exports: useActiveEventOrStageInstanceChannel

// Module 18734 (useActiveEventOrStageInstanceChannel)
import useGuildScheduledEvents from "useGuildScheduledEvents" /* 9248 */;
import useLiveStageChannelsDefault from "useLiveStageChannels" /* 18733 */;
import ChannelStore from "ChannelStore" /* 5179 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_scheduled_events/useActiveEventOrStageInstanceChannel.tsx");

export function useActiveEventOrStageInstanceChannel(id) {
  const obj = useGuildScheduledEvents;
  let firstActiveEventChannel = obj.useFirstActiveEventChannel(id);
  const first = useLiveStageChannelsDefault(id)[0];
  const getChannel = ChannelStore.getChannel;
  if (first != null) {
    id = first.id;
  }
  if (firstActiveEventChannel == null) {
    firstActiveEventChannel = getChannel(id);
  }
  return firstActiveEventChannel;
}
