// Module ID: 15466
// Function ID: 15467
// Name: PtcAnalytics
// Dependencies: [502, 5767, 1071, 5772, 1258, 2]
// Exports: ptcContext, trackPtcAction

// Module 15466 (PtcAnalytics)
import Constants from "Constants" /* 1071 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import StreamKeyUtils from "StreamKeyUtils" /* 5772 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import StreamRTCConnectionStore from "StreamRTCConnectionStore" /* 5767 */;
import size from "module_2" /* 2 */;

const AnalyticEvents = Constants.AnalyticEvents;
const result = size.fileFinishedImporting("modules/pass_the_controller/PtcAnalytics.tsx");

export function ptcContext(_streamKey, guest, sessionId) {
  let StringResult;
  let guildId;
  let id;
  let mediaSessionId;
  let rTCConnectionId;
  const obj = StreamKeyUtils;
  const decodeStreamKeyResult = obj.decodeStreamKey(_streamKey);
  const rTCConnection = StreamRTCConnectionStore.getRTCConnection(_streamKey);
  const obj2 = { participant_type: guest, host_user_id: decodeStreamKeyResult.ownerId, guest_user_id: id, guild_id: guildId, channel_id: decodeStreamKeyResult.channelId, ptc_session_id: StringResult, media_session_id: mediaSessionId, rtc_connection_id: rTCConnectionId };
  id = null;
  if ("guest" === guest) {
    id = AuthenticationStore.getId();
  }
  guildId = decodeStreamKeyResult.guildId;
  if (guildId == null) {
    guildId = null;
  }
  StringResult = null;
  if (null != sessionId) {
    const _String = String;
    StringResult = String(sessionId);
  }
  mediaSessionId = undefined;
  if (rTCConnection != null) {
    mediaSessionId = rTCConnection.getMediaSessionId();
  }
  if (mediaSessionId == null) {
    mediaSessionId = null;
  }
  rTCConnectionId = undefined;
  if (rTCConnection != null) {
    rTCConnectionId = rTCConnection.getRTCConnectionId();
  }
  if (rTCConnectionId == null) {
    rTCConnectionId = null;
  }
  return obj2;
}
export function trackPtcAction(analytics, grab_resolved, arg2) {
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  const obj2 = { action: grab_resolved };
  const track = AnalyticsUtilsDefault.track;
  const PASS_THE_CONTROLLER_ACTION = AnalyticEvents.PASS_THE_CONTROLLER_ACTION;
  AnalyticsUtilsDefault;
  const merged = Object.assign(analytics);
  const merged1 = Object.assign(obj);
  track(PASS_THE_CONTROLLER_ACTION, obj2);
}
