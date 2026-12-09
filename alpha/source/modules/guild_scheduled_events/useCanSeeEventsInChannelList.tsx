// Module ID: 13295
// Function ID: 13296
// Name: useCanSeeEventsInChannelList
// Dependencies: [9230, 9091, 13296, 2]
// Exports: default

// Module 13295 (useCanSeeEventsInChannelList)
import useGuildScheduledEventsDefault from "useGuildScheduledEvents" /* 9091 */;
import useCanCreateAnEventDefault from "useCanCreateAnEvent" /* 9230 */;
import useIsHubForGuildDefault from "useIsHubForGuild" /* 13296 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_scheduled_events/useCanSeeEventsInChannelList.tsx");

export default function useCanSeeEventsInChannelList(arg0) {
  let tmp = useCanCreateAnEventDefault(arg0);
  const arr = useGuildScheduledEventsDefault(arg0);
  let tmp3 = !useIsHubForGuildDefault(arg0);
  useIsHubForGuildDefault(arg0);
  if (tmp3) {
    if (!tmp) {
      tmp = arr.length > 0;
    }
    tmp3 = tmp;
  }
  return tmp3;
};
