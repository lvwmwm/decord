// Module ID: 9345
// Function ID: 9346
// Name: useEventException
// Dependencies: [6037, 504, 2]
// Exports: default, getEventException

// Module 9345 (useEventException)
import GuildScheduledEventStore from "GuildScheduledEventStore" /* 6037 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const f99090 = (event_exception_id) => event_exception_id.event_exception_id === constants;
const result = size.fileFinishedImporting("modules/guild_scheduled_events/useEventException.tsx");

export default function useEventException(arg0, arg1) {
  let closure_0;
  _require = arg1;
  const items = [GuildScheduledEventStore];
  const obj = require("get initialized");
  const stateFromStoresArray = obj.useStateFromStoresArray(items, () => {
    const guildScheduledEvent = GuildScheduledEventStore.getGuildScheduledEvent(closure_0);
    let prop;
    if (guildScheduledEvent != null) {
      prop = guildScheduledEvent.guild_scheduled_event_exceptions;
    }
    if (prop == null) {
      prop = [];
    }
    return prop;
  });
  _require = arg0;
  let found;
  if (stateFromStoresArray != null) {
    found = stateFromStoresArray.find(f99090);
  }
  return found;
};
export function getEventException(recurrenceId, eventId) {
  let constants;
  const guildScheduledEvent = GuildScheduledEventStore.getGuildScheduledEvent(eventId);
  let prop;
  if (guildScheduledEvent != null) {
    prop = guildScheduledEvent.guild_scheduled_event_exceptions;
  }
  if (prop == null) {
    prop = [];
  }
  let closure_0 = recurrenceId;
  let found;
  if (prop != null) {
    found = prop.find(f99090);
  }
  return found;
}
