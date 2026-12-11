// Module ID: 8320
// Function ID: 8321
// Name: VoiceCallReportSession
// Dependencies: [5145, 2]
// Exports: getVoiceCallReportSession, markVoiceCallReported

// Module 8320 (VoiceCallReportSession)
import SelectedChannelStore_mod from "SelectedChannelStore" /* 5145 */;
import size from "module_2" /* 2 */;

let obj;
let SelectedChannelStore = SelectedChannelStore_mod;
SelectedChannelStore.addChangeListener(function updateSession() {
  const voiceChannelId = SelectedChannelStore.getVoiceChannelId();
  let channelId;
  if (obj != null) {
    channelId = obj.channelId;
  }
  if (voiceChannelId !== channelId) {
    let tmp3;
    if (null != voiceChannelId) {
      obj = { channelId: voiceChannelId };
      tmp3 = obj;
    }
    obj = tmp3;
  }
});
SelectedChannelStore = SelectedChannelStore.getVoiceChannelId();
let channelId;
if (obj != null) {
  channelId = obj.channelId;
}
if (SelectedChannelStore !== channelId) {
  let tmp5;
  if (null != SelectedChannelStore) {
    obj = { channelId: SelectedChannelStore };
    tmp5 = obj;
  }
  obj = tmp5;
}
const result = size.fileFinishedImporting("modules/in_app_reports/VoiceCallReportSession.tsx");

export function getVoiceCallReportSession(id) {
  let channelId;
  if (obj != null) {
    channelId = obj.channelId;
  }
  let tmp2;
  if (channelId === id) {
    tmp2 = obj;
  }
  return tmp2;
}
export function markVoiceCallReported(c3, report_id) {
  const tmp = null != c3 && c3 === obj;
  if (tmp) {
    c3.reportId = report_id;
  }
}
