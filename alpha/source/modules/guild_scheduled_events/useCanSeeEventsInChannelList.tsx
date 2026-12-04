// Module ID: 13157
// Function ID: 13158
// Name: useCanSeeEventsInChannelList
// Dependencies: [9232, 9093, 13158, 2]
// Exports: default

// Module 13157 (useCanSeeEventsInChannelList)
import useGuildScheduledEventsDefault from "useGuildScheduledEvents" /* 9093 */;
import useCanCreateAnEventDefault from "useCanCreateAnEvent" /* 9232 */;
import useIsHubForGuildDefault from "useIsHubForGuild" /* 13158 */;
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
