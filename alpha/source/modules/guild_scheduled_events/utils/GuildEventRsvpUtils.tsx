// Module ID: 9242
// Function ID: 9243
// Name: GuildEventRsvpUtils
// Dependencies: [502, 5941, 5167, 1114, 6753, 5059, 9229, 9228, 9225, 2]
// Exports: getExistingRsvp, getResponseOptions, handleRsvp

// Module 9242 (GuildEventRsvpUtils)
import intl3 from "intl" /* 1114 */;
import _modDef5059 from "module_5059" /* 5059 */;
import CopyRefreshV3Split from "CopyRefreshV3Split" /* 6753 */;
import ScheduleUtils from "ScheduleUtils" /* 9225 */;
import useEventSchedule from "useEventSchedule" /* 9228 */;
import useEventException from "useEventException" /* 9229 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildScheduledEventStore from "GuildScheduledEventStore" /* 5941 */;
import GuildScheduledEventsConstants from "GuildScheduledEventsConstants" /* 5167 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
({ GuildScheduledEventUserResponses: hasOwnProperty, GuildScheduledEventStatusDone: metroRequire } = GuildScheduledEventsConstants);
const ResponseOptions = { SERIES: 0, [0]: "SERIES", RECURRENCE: 1, [1]: "RECURRENCE" };
const result = size.fileFinishedImporting("modules/guild_scheduled_events/utils/GuildEventRsvpUtils.tsx");

export function getExistingRsvp(id, c1) {
  return GuildScheduledEventStore.getRsvp(id, c1, AuthenticationStore.getId());
}
export { ResponseOptions };
export function getResponseOptions() {
  let obj;
  let pickCopyRefreshV3Split;
  let pickCopyRefreshV3Split2;
  let string;
  let string2;
  obj = { name: string(pickCopyRefreshV3Split(intl3.t.uoorxi, _modDef5059.kTCAOR)), value: obj.SERIES };
  const intl = intl3.intl;
  string = intl.string;
  pickCopyRefreshV3Split = CopyRefreshV3Split.pickCopyRefreshV3Split;
  CopyRefreshV3Split;
  const items = [obj, ];
  const obj2 = { name: string2(pickCopyRefreshV3Split2(intl3.t.lwZCFT, _modDef5059.hMtFpI)), value: obj.RECURRENCE };
  const intl2 = intl3.intl;
  string2 = intl2.string;
  pickCopyRefreshV3Split2 = CopyRefreshV3Split.pickCopyRefreshV3Split;
  CopyRefreshV3Split;
  items[1] = obj2;
  return items;
}
export function handleRsvp(openRsvpPicker) {
  let eventId;
  let guildId;
  let onRsvp;
  let recurrenceId;
  let updateRsvp;
  ({ eventId, recurrenceId, guildId, updateRsvp, onRsvp } = openRsvpPicker);
  openRsvpPicker = openRsvpPicker.openRsvpPicker;
  const guildScheduledEvent = GuildScheduledEventStore.getGuildScheduledEvent(eventId);
  const obj = GuildScheduledEventStore;
  if (null != guildScheduledEvent) {
    let tmp11;
    const obj3 = useEventException;
    const eventException = obj3.getEventException(recurrenceId, eventId);
    let scheduled_start_time;
    const obj4 = useEventSchedule;
    const startTime = obj4.getEventSchedule(guildScheduledEvent, recurrenceId).startTime;
    if (guildScheduledEvent != null) {
      scheduled_start_time = guildScheduledEvent.scheduled_start_time;
    }
    let recurrenceStatus = null;
    if (null != scheduled_start_time) {
      let scheduled_start_time1;
      const getRecurrenceStatus = ScheduleUtils.getRecurrenceStatus;
      const _Date = Date;
      ScheduleUtils;
      if (guildScheduledEvent != null) {
        scheduled_start_time1 = guildScheduledEvent.scheduled_start_time;
      }
      const self = this;
      const self2 = this;
      const _Date1 = new _Date(scheduled_start_time1);
      recurrenceStatus = getRecurrenceStatus(eventException, startTime, _Date1);
    }
    if (null == recurrenceStatus) {
      if (recurrenceId == null) {
        const tmp32Result2 = ScheduleUtils;
        recurrenceId = tmp32Result2.getNextRecurrenceIdInEvent(guildScheduledEvent);
      }
      tmp11 = recurrenceId;
    } else {
      tmp11 = null;
    }
    const rsvp = obj.getRsvp(guildScheduledEvent.id, undefined, AuthenticationStore.getId());
    const id = guildScheduledEvent.id;
    if (null == tmp11) {
      let INTERESTED;
      if (null != rsvp) {
        INTERESTED = hasOwnProperty.UNINTERESTED;
      } else {
        INTERESTED = hasOwnProperty.INTERESTED;
      }
      updateRsvp(eventId, null, guildId, INTERESTED);
      if (onRsvp != null) {
        onRsvp();
      }
    } else if (null != tmp14) {
      let UNINTERESTED;
      if (null != rsvp) {
        UNINTERESTED = hasOwnProperty.INTERESTED;
      } else {
        UNINTERESTED = hasOwnProperty.UNINTERESTED;
      }
      updateRsvp(eventId, tmp11, guildId, UNINTERESTED);
      if (onRsvp != null) {
        onRsvp();
      }
    } else {
      openRsvpPicker(guildScheduledEvent, tmp11);
    }
  }
}
