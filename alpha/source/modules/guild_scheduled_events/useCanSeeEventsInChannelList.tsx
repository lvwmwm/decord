// Module ID: 13785
// Function ID: 13786
// Name: useCanSeeEventsInChannelList
// Dependencies: [9475, 9336, 13786, 2]
// Exports: default

// Module 13785 (useCanSeeEventsInChannelList)
import useGuildScheduledEventsDefault from "useGuildScheduledEvents" /* 9336 */;
import useCanCreateAnEventDefault from "useCanCreateAnEvent" /* 9475 */;
import useIsHubForGuildDefault from "useIsHubForGuild" /* 13786 */;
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
