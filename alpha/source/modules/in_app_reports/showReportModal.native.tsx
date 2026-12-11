// Module ID: 8319
// Function ID: 8320
// Name: showReportModal
// Dependencies: [5, 1071, 8318, 8320, 5621, 8321, 8322, 8323, 5809, 8324, 2125, 2]
// Exports: hideReportModal, showReportModal

// Module 8319 (showReportModal)
import Constants from "Constants" /* 1071 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let closure_3, closure_4;

let obj = function _showReportModal() {
  obj = _asyncToGenerator(async (reportType, arg1, afterSubmit) => {
    let closure_1 = arg1;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    const iter = (async (arg0, value, arg2) => {
      let c2;
      let isEligibleForFeedback;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let location;
          let voiceCallReportSession;
          let reportId;
          let alreadyReportedVoiceCallMenu;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              closure_3 = tmp4;
              afterSubmit = undefined;
              isEligibleForFeedback = undefined;
              location = undefined;
              ({ onSubmit: c2, isEligibleForFeedback } = closure_2);
              const tmp60 = closure_2;
              if (isEligibleForFeedback === undefined) {
                isEligibleForFeedback = true;
              }
              location = tmp60.location;
              voiceCallReportSession = undefined;
              reportId = undefined;
              alreadyReportedVoiceCallMenu = undefined;
              c6 = 1;
              c7 = 1;
              return { value: "format", done: null };
            }
          } else {
            if (1 === c6) {
              if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 3;
                return { value, done: true };
              } else {
                c5 = 1;
                voiceCallReportSession = undefined;
                if (reportType.name === closure_132_0(closure_132_2[2]).ReportNames.VOICE_CALL) {
                  const obj3 = closure_132_0(closure_132_2[3]);
                  voiceCallReportSession = obj3.getVoiceCallReportSession(reportType.record.id);
                }
                reportId = undefined;
                if (voiceCallReportSession != null) {
                  reportId = voiceCallReportSession.reportId;
                }
                const tmp16 = null != reportId && reportType.name === closure_132_0(closure_132_2[2]).ReportNames.VOICE_CALL;
                if (tmp16) {
                  const obj7 = { report_type: reportType.name, report_id: reportId, channel_id: reportType.record.id, guild_id: reportType.record.guild_id, location };
                  const obj4 = closure_132_1(closure_132_2[4]);
                  obj4.trackWithMetadata(closure_132_4.IN_APP_REPORT_REPEAT_ATTEMPT, obj7);
                }
                if (null != reportId) {
                  const obj8 = closure_132_0(closure_132_2[5]);
                  alreadyReportedVoiceCallMenu = obj8.getAlreadyReportedVoiceCallMenu();
                  const obj10 = { menu: alreadyReportedVoiceCallMenu, voiceCallSession: voiceCallReportSession, initialReportId: reportId, reportType, afterSubmit, isEligibleForFeedback };
                  const obj9 = closure_132_1(closure_132_2[8]);
                  obj9.pushLazy(closure_132_0(closure_132_2[10])(closure_132_2[9], closure_132_2.paths), obj10, closure_132_5);
                  c5 = 0;
                } else {
                  const REPORT_TO_MOD = closure_132_0(closure_132_2[6]).ReportMenuTypeSets.REPORT_TO_MOD;
                  const hasItem = REPORT_TO_MOD.has(reportType.name);
                  const obj14 = closure_132_0(closure_132_2[7]);
                  if (hasItem) {
                    c6 = 4;
                    c7 = 1;
                    const obj11 = { value: obj14.getReportMenuForModeratorReport(reportType, closure_1), done: false };
                    return obj11;
                  } else {
                    c6 = 3;
                    c7 = 1;
                    const obj12 = { value: obj14.getReportMenu(reportType, closure_1), done: false };
                    return obj12;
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
            c7 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp61) {
          if (0 === c5) {
            c7 = 3;
            throw tmp61;
          } else {
            c6 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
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
