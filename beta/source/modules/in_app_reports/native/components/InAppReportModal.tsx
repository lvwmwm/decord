// Module ID: 8330
// Function ID: 8331
// Name: InAppReportModal
// Dependencies: [5, 32, 19, 8324, 8331, 21, 7919, 7920, 1113, 8332, 5771, 8411, 8329, 8326, 7369, 2]
// Exports: default

// Module 8330 (InAppReportModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import Navigator2 from "Navigator" /* 7369 */;
import VoiceCallReportStore from "VoiceCallReportStore" /* 8324 */;
import showReportModal from "showReportModal" /* 8326 */;
import in_app_reports_ReportUtils from "in_app_reports/ReportUtils" /* 8329 */;
import InAppReportsConstants from "InAppReportsConstants" /* 8331 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8411 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c3, c4, closure_3, dependencyMap, length, nodeMap;

const markVoiceCallReported = VoiceCallReportStore.markVoiceCallReported;
const IN_APP_REPORTS_NODE = InAppReportsConstants.IN_APP_REPORTS_NODE;
let jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportModal.tsx");

export default function InAppReportModal(isEligibleForFeedback) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let c12;
  let c13;
  let c14;
  let c15;
  let c16;
  let c17;
  let c6;
  let c7;
  let c8;
  let c9;
  let initialReportId;
  let initialStack;
  let menu;
  let name;
  let screens;
  const f129433 = (fn) => fn();
  ({ reportType: require, menu } = isEligibleForFeedback);
  ({ afterSubmit: dependencyMap, voiceCallMediaSessionId: _asyncToGenerator, initialReportId } = isEligibleForFeedback);
  isEligibleForFeedback = isEligibleForFeedback.isEligibleForFeedback;
  c6 = undefined;
  c7 = undefined;
  jsx = undefined;
  c9 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  c16 = undefined;
  c17 = undefined;
  function addOnCloseCallback(arg0) {
    let closure_0 = arg0;
    _undefined3((arg0) => {
      const items = [];
      items[HermesBuiltin.arraySpread(items, arg0, 0)] = closure_0;
      return items;
    });
  }
  function closeModal() {
    if (null == initialReportId) {
      const obj = in_app_reports_ReportUtils;
      const result = obj.trackCloseReportModalAnalytics(require, c14, first, _asyncToGenerator);
    }
    const obj2 = showReportModal;
    obj2.hideReportModal();
    const item = _undefined2.forEach(f129433);
    const tmp11 = isEligibleForFeedback;
    if (tmp11) {
      const obj3 = in_app_reports_ReportUtils;
      const result1 = obj3.showInAppReportsFeedbackModal(require, first);
    }
  }
  ({ nodes: c6, root_node_id: c7, success_node_id: c8, fail_node_id: c9 } = menu);
  let tmp = initialReportId(isEligibleForFeedback.useState(initialReportId), 2);
  const first = tmp[0];
  let closure_11 = tmp[1];
  let tmp3 = initialReportId(isEligibleForFeedback.useState(undefined), 2);
  [c12, c13] = tmp3;
  let tmp4 = initialReportId(isEligibleForFeedback.useState([]), 2);
  [c14, c15] = tmp4;
  [c16, c17] = initialReportId(isEligibleForFeedback.useState([]), 2);
  const tmp5 = initialReportId(isEligibleForFeedback.useState([]), 2);
  const tmp7 = menu(5771)(() => {
    const obj = FamilyCenterUtils;
    const orFetchLinkedUsers = obj.getOrFetchLinkedUsers();
  });
  let items = [closeModal, first];
  const memo = isEligibleForFeedback.useMemo(() => {
    let items;
    let obj6;
    let obj7;
    let tmp;
    let obj = function _onSubmit() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let closure_0;
        let obj2;
        length = arg0;
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "JSON", done: "JSON" };
          }
        } else {
          try {
            let closure_2;
            let body;
            let report_id;
            let nodeRef;
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                closure_2 = tmp;
                body = undefined;
                report_id = undefined;
                nodeRef = undefined;
                const tmp41 = length;
                const tmp42 = length;
                c3 = 1;
                c4 = 1;
                const obj5 = { value: obj2.submitReport(body, tmp42, tmp41), done: false };
                obj2 = closure_2_0(closure_2_2[12]);
                return obj5;
              }
            } else if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              body = value;
              report_id = undefined;
              if (body != null) {
                body = body.body;
                if (body != null) {
                  report_id = body.report_id;
                }
              }
              if (null != report_id) {
                closure_1_11(report_id);
                _undefined(c3, report_id);
              }
              nodeRef = length[length.length - 1];
              closure_1_13(closure_1_6[nodeRef.nodeRef].report_type);
              if (null != closure_2) {
                closure_1_18(closure_2);
              }
            }
            c4 = 3;
            return { value: "JSON", done: "JSON" };
          } catch (tmp31) {
            c4 = 3;
            throw tmp31;
          }
        }
      });
      return obj(...arguments);
    };
    if (null == _undefined[name]) {
      const tmp3 = initialReportId;
      if (null == initialReportId) {
        const tmp4 = require;
        obj = in_app_reports_ReportUtils;
        const result = obj.trackCloseReportModalAnalytics(obj, c14, first, closure_3);
      }
      let obj2 = showReportModal;
      obj2.hideReportModal();
      const item = _undefined2.forEach(f129433);
      const tmp17 = isEligibleForFeedback;
      if (tmp17) {
        let obj3 = in_app_reports_ReportUtils;
        const result1 = obj3.showInAppReportsFeedbackModal(obj, first);
      }
      return {};
    } else {
      let obj4 = { initialStack: items, screens: obj7 };
      let obj5 = { name, params: obj6 };
      items = [obj5];
      require = tmp;
      let closure_1 = obj;
      dependencyMap = c12;
      closure_3 = c8;
      let closure_4 = c9;
      let closure_5 = first;
      let closure_6 = closeModal;
      let closure_7 = addOnCloseCallback;
      function onSubmit(arg0) {
        return nodeMap(...arguments);
      }
      function onNavigate(arg0) {
        let closure_0 = arg0;
        closure_1_15((arg0) => {
          const items = [];
          items[HermesBuiltin.arraySpread(items, arg0, 0)] = closure_0;
          return items;
        });
      }
      obj7 = {};
      obj6 = { node: _undefined[name], history: [] };
      const obj8 = {
        headerRight() {
            let intl;
            obj = { source: menu(closure_2_2[7]), onPress, accessibilityLabel: intl.string(obj(closure_2_2[8]).t.cpT0Cq) };
            const HeaderActionButton = obj(closure_2_2[6]).HeaderActionButton;
            intl = obj(closure_2_2[8]).intl;
            return closure_2_8(HeaderActionButton, obj);
          },
        headerTitle() {
            return null;
          },
        fullscreen: true,
        render(arg0) {
            let history;
            nodeMap = arg0;
            obj = {
              nodeMap,
              reportType,
              reportSubType,
              successNodeId,
              failNodeId,
              onSubmit(arg0) {
                const items = [];
                items[HermesBuiltin.arraySpread(items, history.history, 0)] = arg0;
                return onSubmit(items);
              },
              closeModal,
              addOnCloseCallback,
              reportId,
              onNavigate
            };
            const tmp = reportType(reportSubType[9]);
            const merged = Object.assign(arg0);
            return onSubmit(tmp, obj);
          }
      };
      obj7[name] = obj8;
      return obj4;
    }
  }, items);
  ({ initialStack, screens } = memo);
  let tmp9 = null;
  if (null != initialStack) {
    tmp9 = null;
    if (null != screens) {
      let tmp11 = require;
      const Navigator = Navigator2.Navigator;
      let intl = intl2.intl;
      tmp9 = <Navigator screens={screens} initialRouteStack={initialStack} headerBackTitle={intl.string(intl2.t["13/7kX"])} />;
    }
  }
  return tmp9;
};
