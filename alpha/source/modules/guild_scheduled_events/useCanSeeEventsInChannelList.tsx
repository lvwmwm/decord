// Module ID: 13460
// Function ID: 13461
// Name: useCanSeeEventsInChannelList
// Dependencies: [9361, 9222, 13461, 2]
// Exports: default

// Module 13460 (useCanSeeEventsInChannelList)
import useGuildScheduledEventsDefault from "useGuildScheduledEvents" /* 9222 */;
import useCanCreateAnEventDefault from "useCanCreateAnEvent" /* 9361 */;
import useIsHubForGuildDefault from "useIsHubForGuild" /* 13461 */;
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
