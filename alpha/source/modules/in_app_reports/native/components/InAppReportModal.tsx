// Module ID: 8402
// Function ID: 8403
// Name: InAppReportModal
// Dependencies: [5, 32, 19, 8403, 21, 7991, 7992, 1114, 8404, 5840, 8486, 8401, 8397, 8398, 7439, 2]
// Exports: default

// Module 8402 (InAppReportModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1114 */;
import Navigator2 from "Navigator" /* 7439 */;
import showReportModal from "showReportModal" /* 8397 */;
import in_app_reports_ReportUtils from "in_app_reports/ReportUtils" /* 8401 */;
import InAppReportsConstants from "InAppReportsConstants" /* 8403 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8486 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let body, closure_2, dependencyMap, nodeMap, nodeRef;

const IN_APP_REPORTS_NODE = InAppReportsConstants.IN_APP_REPORTS_NODE;
let jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportModal.tsx");

export default function InAppReportModal(isEligibleForFeedback) {
  let _undefined;
  let _undefined2;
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
  const f130101 = (fn) => fn();
  ({ reportType: require, menu } = isEligibleForFeedback);
  ({ afterSubmit: dependencyMap, voiceCallSession: _asyncToGenerator, initialReportId } = isEligibleForFeedback);
  isEligibleForFeedback = isEligibleForFeedback.isEligibleForFeedback;
  c6 = undefined;
  jsx = undefined;
  c8 = undefined;
  c9 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  c16 = undefined;
  c17 = undefined;
  function addOnCloseCallback(arg0) {
    let closure_0 = arg0;
    _undefined2((arg0) => {
      const items = [];
      items[HermesBuiltin.arraySpread(items, arg0, 0)] = closure_0;
      return items;
    });
  }
  function closeModal() {
    if (null == initialReportId) {
      const obj = in_app_reports_ReportUtils;
      const result = obj.trackCloseReportModalAnalytics(require, c14, first);
    }
    const obj2 = showReportModal;
    obj2.hideReportModal();
    const item = _undefined.forEach(f130101);
    const tmp9 = isEligibleForFeedback;
    if (tmp9) {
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
  const tmp7 = menu(5840)(() => {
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
      obj = _asyncToGenerator(async (arg0) => {
        const length = arg0;
        let c3 = 0;
        let c4 = 0;
        return (async (arg0, value) => {
          let obj3;
          if (c4 === 2) {
            c4 = 3;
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
              let report_id;
              c4 = 2;
              if (0 === c3) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c4 = 3;
                  return { value, done: true };
                } else {
                  closure_2 = tmp;
                  body = undefined;
                  report_id = undefined;
                  nodeRef = undefined;
                  c3 = 1;
                  c4 = 1;
                  const obj5 = { value: obj3.submitReport(body, length, length), done: false };
                  obj3 = closure_2_0(closure_2_2[11]);
                  return obj5;
                }
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                return { value, done: true };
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
                  obj = closure_2_0(closure_2_2[13]);
                  const result = obj.markVoiceCallReported(c3, report_id);
                }
                nodeRef = length[length.length - 1];
                closure_1_13(closure_1_6[nodeRef.nodeRef].report_type);
                if (null != closure_2) {
                  closure_1_18(closure_2);
                }
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } catch (tmp32) {
              c4 = 3;
              throw tmp32;
            }
          }
        })();
      });
      return obj(...arguments);
    };
    if (null == name[c7]) {
      const tmp3 = initialReportId;
      if (null == initialReportId) {
        const tmp4 = require;
        obj = in_app_reports_ReportUtils;
        let result = obj.trackCloseReportModalAnalytics(obj, c14, first);
      }
      const obj2 = showReportModal;
      obj2.hideReportModal();
      const item = _undefined.forEach(f130101);
      const tmp15 = isEligibleForFeedback;
      if (tmp15) {
        let obj3 = in_app_reports_ReportUtils;
        const result1 = obj3.showInAppReportsFeedbackModal(obj, first);
      }
      return {};
    } else {
      const obj4 = { initialStack: items, screens: obj7 };
      let obj5 = { name, params: obj6 };
      obj6 = { node: tmp2, history: [] };
      items = [obj5];
      require = tmp;
      let closure_1 = obj;
      dependencyMap = c12;
      let closure_3 = c8;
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
      const obj8 = {
        headerRight() {
            let intl;
            obj = { source: menu(closure_2_2[6]), onPress, accessibilityLabel: intl.string(obj(closure_2_2[7]).t.cpT0Cq) };
            const HeaderActionButton = obj(closure_2_2[5]).HeaderActionButton;
            intl = obj(closure_2_2[7]).intl;
            return closure_2_7(HeaderActionButton, obj);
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
            const tmp = reportType(reportSubType[8]);
            const merged = Object.assign(arg0);
            return addOnCloseCallback(tmp, obj);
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
      const Navigator = Navigator2.Navigator;
      let intl = intl2.intl;
      tmp9 = <Navigator screens={screens} initialRouteStack={initialStack} headerBackTitle={intl.string(intl2.t["13/7kX"])} />;
    }
  }
  return tmp9;
};
