// Module ID: 8421
// Function ID: 8422
// Name: VoiceCallReportStore
// Dependencies: [5523, 572, 504, 2]
// Exports: getVoiceCallMediaSessionId, markVoiceCallReported

// Module 8421 (VoiceCallReportStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5523 */;
import size from "module_2" /* 2 */;

function isFresh(reportedAt) {
  return Date.now() - reportedAt.reportedAt < 86400000;
}
const _false = { reports: {} };
const PersistedStore = get_initializedDefault.PersistedStore;
class VoiceCallReportStore extends PersistedStore {
  initialize(reports) {
    this.waitFor(RTCConnectionStore);
    reports = undefined;
    if (reports != null) {
      reports = reports.reports;
    }
    if (null != reports) {
      closure_3.reports = reports.reports;
    }
  }
  getState() {
    return closure_3;
  }
  getReportId(arg0) {
    let tmp;
    if (null != arg0) {
      tmp = closure_3.reports[arg0];
    }
    let reportId;
    if (null != tmp) {
      const _Date = Date;
      if (Date.now() - tmp.reportedAt < 86400000) {
        reportId = tmp.reportId;
      }
    }
    return reportId;
  }
}
const prototype = VoiceCallReportStore.prototype;
VoiceCallReportStore.displayName = "VoiceCallReportStore";
VoiceCallReportStore.persistKey = "VoiceCallReportStore";
let obj = {
  VOICE_CALL_REPORT_SUCCESS: function handleReportSuccess(arg0) {
    let mediaSessionId;
    let reportId;
    ({ mediaSessionId, reportId } = arg0);
    const entries = Object.entries(closure_3.reports);
    closure_3.reports = fromEntries(entries.filter((item) => {
      let tmp;
      [, tmp] = item;
      return isFresh(tmp);
    }));
    closure_3.reports[mediaSessionId] = { reportId, reportedAt: Date.now() };
    ({ reportId, reportedAt: Date.now() });
  },
  LOGOUT: function handleLogout() {
    closure_3.reports = {};
  }
};
const voiceCallReportStore = new VoiceCallReportStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/in_app_reports/VoiceCallReportStore.tsx");

export default voiceCallReportStore;
export function getVoiceCallMediaSessionId(arg0) {
  let tmp;
  const obj = RTCConnectionStore;
  if (RTCConnectionStore.getChannelId() === arg0) {
    const mediaSessionId = obj.getMediaSessionId();
    tmp = mediaSessionId;
  }
  return tmp;
}
export function markVoiceCallReported(mediaSessionId, reportId) {
  if (null != mediaSessionId) {
    const obj2 = { type: "VOICE_CALL_REPORT_SUCCESS", mediaSessionId, reportId };
    const obj = DispatcherDefault;
    obj.dispatch(obj2);
  }
}
