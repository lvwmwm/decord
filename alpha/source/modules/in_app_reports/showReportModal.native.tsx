// Module ID: 8495
// Function ID: 8496
// Name: showReportModal
// Dependencies: [5, 8493, 1071, 8494, 5785, 8496, 8497, 8498, 5973, 8499, 2128, 2]
// Exports: hideReportModal, showReportModal

// Module 8495 (showReportModal)
import Constants from "Constants" /* 1071 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import VoiceCallReportStore2 from "VoiceCallReportStore" /* 8493 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let voiceCallMediaSessionId;

let obj = function _showReportModal() {
  obj = _asyncToGenerator(async (reportType, arg1, afterSubmit) => {
    let closure_3;
    let closure_4;
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    const iter = (async (arg0, value, arg2) => {
      let alreadyReportedVoiceCallMenu;
      let c2;
      let isEligibleForFeedback;
      let location;
      if (1 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          return { value, done: true };
        } else {
          let c5 = 1;
          let tmp10;
          if (reportType.name === closure_132_0(closure_132_2[3]).ReportNames.VOICE_CALL) {
            tmp10 = closure_132_5(reportType.record.id);
          }
          voiceCallMediaSessionId = tmp10;
          const initialReportId = closure_132_4.getReportId(voiceCallMediaSessionId);
          const tmp16 = null != initialReportId && reportType.name === closure_132_0(closure_132_2[3]).ReportNames.VOICE_CALL;
          if (tmp16) {
            const obj6 = { report_type: reportType.name, report_id: initialReportId, channel_id: reportType.record.id, guild_id: reportType.record.guild_id, location };
            const obj3 = closure_132_1(closure_132_2[4]);
            obj3.trackWithMetadata(closure_132_6.IN_APP_REPORT_REPEAT_ATTEMPT, obj6);
          }
          if (null != initialReportId) {
            const obj7 = closure_132_0(closure_132_2[5]);
            alreadyReportedVoiceCallMenu = obj7.getAlreadyReportedVoiceCallMenu();
            const obj9 = { menu: alreadyReportedVoiceCallMenu, voiceCallMediaSessionId, initialReportId, reportType, afterSubmit, isEligibleForFeedback };
            const obj8 = closure_132_1(closure_132_2[8]);
            obj8.pushLazy(closure_132_0(closure_132_2[10])(closure_132_2[9], closure_132_2.paths), obj9, closure_132_7);
            c5 = 0;
          } else {
            const REPORT_TO_MOD = closure_132_0(closure_132_2[6]).ReportMenuTypeSets.REPORT_TO_MOD;
            const hasItem = REPORT_TO_MOD.has(reportType.name);
            const obj13 = closure_132_0(closure_132_2[7]);
            if (hasItem) {
              c6 = 4;
              c7 = 1;
              const obj10 = { value: obj13.getReportMenuForModeratorReport(reportType, closure_1), done: false };
              return obj10;
            } else {
              c6 = 3;
              c7 = 1;
              const obj11 = { value: obj13.getReportMenu(reportType, closure_1), done: false };
              return obj11;
            }
          }
        }
      } else if (2 === c6) {
        c5 = 0;
      } else if (3 === c6) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else {
          alreadyReportedVoiceCallMenu = value;
          if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            return { value, done: true };
          }
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else {
        alreadyReportedVoiceCallMenu = value;
        if (arg0 === 2) {
          c5 = 0;
          c7 = 3;
          return { value, done: true };
        }
      }
      await "JSON";
      ({ onSubmit: c2, isEligibleForFeedback } = closure_2);
      const tmp60 = closure_2;
      if (isEligibleForFeedback === undefined) {
        isEligibleForFeedback = true;
      }
      location = tmp60.location;
      return "formatToPlainString";
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
let closure_5 = VoiceCallReportStore2.getVoiceCallMediaSessionId;
const AnalyticEvents = Constants.AnalyticEvents;
const IN_APP_REPORT_MODAL_KEY = "IN_APP_REPORT_MODAL_KEY";
const result = size.fileFinishedImporting("modules/in_app_reports/showReportModal.native.tsx");

export function showReportModal() {
  return obj(...arguments);
}
export function hideReportModal() {
  obj = ModalActionCreatorsDefault;
  obj.popWithKey(IN_APP_REPORT_MODAL_KEY);
}
