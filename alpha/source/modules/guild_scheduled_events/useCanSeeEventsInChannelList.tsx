// Module ID: 13970
// Function ID: 13971
// Name: useCanSeeEventsInChannelList
// Dependencies: [9477, 9338, 13971, 2]
// Exports: default

// Module 13970 (useCanSeeEventsInChannelList)
import useGuildScheduledEventsDefault from "useGuildScheduledEvents" /* 9338 */;
import useCanCreateAnEventDefault from "useCanCreateAnEvent" /* 9477 */;
import useIsHubForGuildDefault from "useIsHubForGuild" /* 13971 */;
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
