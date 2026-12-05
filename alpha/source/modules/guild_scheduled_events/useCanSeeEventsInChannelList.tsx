// Module ID: 13217
// Function ID: 13218
// Name: useCanSeeEventsInChannelList
// Dependencies: [9205, 9066, 13218, 2]
// Exports: default

// Module 13217 (useCanSeeEventsInChannelList)
import useGuildScheduledEventsDefault from "useGuildScheduledEvents" /* 9066 */;
import useCanCreateAnEventDefault from "useCanCreateAnEvent" /* 9205 */;
import useIsHubForGuildDefault from "useIsHubForGuild" /* 13218 */;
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
