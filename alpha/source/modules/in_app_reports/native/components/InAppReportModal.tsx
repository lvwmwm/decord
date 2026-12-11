// Module ID: 8324
// Function ID: 8325
// Name: InAppReportModal
// Dependencies: [5, 32, 19, 8325, 21, 7914, 7915, 1113, 8326, 5771, 8405, 8323, 8319, 8320, 7368, 2]
// Exports: default

// Module 8324 (InAppReportModal)
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import Navigator2 from "Navigator" /* 7368 */;
import showReportModal from "showReportModal" /* 8319 */;
import in_app_reports_ReportUtils from "in_app_reports/ReportUtils" /* 8323 */;
import InAppReportsConstants from "InAppReportsConstants" /* 8325 */;
import FamilyCenterUtils from "FamilyCenterUtils" /* 8405 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let body, closure_2, closure_4, dependencyMap, nodeMap, nodeRef;

let react = react_mod;
const IN_APP_REPORTS_NODE = InAppReportsConstants.IN_APP_REPORTS_NODE;
let jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportModal.tsx");

export default function InAppReportModal(initialReportId) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let c11;
  let c12;
  let c13;
  let c14;
  let c15;
  let c16;
  let c5;
  let c6;
  let c7;
  let c8;
  let closure_10;
  let first;
  let initialStack;
  let menu;
  let name;
  let screens;
  const f128944 = (fn) => fn();
  ({ reportType: require, menu } = initialReportId);
  ({ afterSubmit: dependencyMap, voiceCallSession: _asyncToGenerator, isEligibleForFeedback: _slicedToArray } = initialReportId);
  react = undefined;
  c6 = undefined;
  jsx = undefined;
  c8 = undefined;
  first = undefined;
  closure_10 = undefined;
  c11 = undefined;
  c12 = undefined;
  c13 = undefined;
  c14 = undefined;
  c15 = undefined;
  c16 = undefined;
  function addOnCloseCallback(arg0) {
    let closure_0 = arg0;
    _undefined3((arg0) => {
      const items = [];
      items[HermesBuiltin.arraySpread(items, arg0, 0)] = closure_0;
      return items;
    });
  }
  function closeModal() {
    const obj = in_app_reports_ReportUtils;
    const result = obj.trackCloseReportModalAnalytics(require, c13, first);
    const obj2 = showReportModal;
    obj2.hideReportModal();
    const item = _undefined2.forEach(f128944);
    const tmp3 = require;
    const tmp4 = first;
    const tmp8 = _slicedToArray;
    if (tmp8) {
      const tmpResult = in_app_reports_ReportUtils;
      const result1 = tmpResult.showInAppReportsFeedbackModal(tmp3, tmp4);
    }
  }
  ({ nodes: c5, root_node_id: c6, success_node_id: c7, fail_node_id: c8 } = menu);
  [first, closure_10] = react.useState(initialReportId.initialReportId);
  let tmp3 = _slicedToArray(react.useState(undefined), 2);
  [c11, c12] = tmp3;
  let tmp4 = _slicedToArray(react.useState([]), 2);
  [c13, c14] = tmp4;
  let tmp5 = _slicedToArray(react.useState([]), 2);
  [c15, c16] = tmp5;
  let tmp7 = menu(5771)(() => {
    const obj = FamilyCenterUtils;
    const orFetchLinkedUsers = obj.getOrFetchLinkedUsers();
  });
  let items = [closeModal, first];
  const memo = react.useMemo(() => {
    let items;
    let obj5;
    let obj6;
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
                  closure_2 = tmp4;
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
                  closure_1_10(report_id);
                  obj = closure_2_0(closure_2_2[13]);
                  const result = obj.markVoiceCallReported(c3, report_id);
                }
                nodeRef = length[length.length - 1];
                closure_1_12(closure_1_5[nodeRef.nodeRef].report_type);
                if (null != closure_2) {
                  closure_1_17(closure_2);
                }
                c4 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } catch (tmp36) {
              c4 = 3;
              throw tmp36;
            }
          }
        })();
      });
      return obj(...arguments);
    };
    if (null == _undefined[name]) {
      const tmp3 = require;
      const tmp4 = dependencyMap;
      obj = in_app_reports_ReportUtils;
      let result = obj.trackCloseReportModalAnalytics(obj, c13, first);
      const obj2 = showReportModal;
      obj2.hideReportModal();
      const item = _undefined2.forEach(f128944);
      const tmp12 = closure_4;
      const tmp5 = obj;
      const tmp7 = first;
      if (tmp12) {
        const tmp3Result = tmp3(tmp4[11]);
        const result1 = tmp3Result.showInAppReportsFeedbackModal(tmp5, tmp7);
      }
      return {};
    } else {
      let obj3 = { initialStack: items, screens: obj6 };
      const obj4 = { name, params: obj5 };
      obj5 = { node: tmp2, history: [] };
      items = [obj4];
      require = tmp;
      let closure_1 = obj;
      dependencyMap = c11;
      let closure_3 = c7;
      closure_4 = c8;
      let closure_5 = first;
      let closure_6 = closeModal;
      let closure_7 = addOnCloseCallback;
      function onSubmit(arg0) {
        return nodeMap(...arguments);
      }
      function onNavigate(arg0) {
        let closure_0 = arg0;
        closure_1_14((arg0) => {
          const items = [];
          items[HermesBuiltin.arraySpread(items, arg0, 0)] = closure_0;
          return items;
        });
      }
      obj6 = {};
      const obj7 = {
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
      obj6[name] = obj7;
      return obj3;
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
