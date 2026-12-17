// Module ID: 19717
// Function ID: 19718
// Name: ConjureDebugGitSection
// Dependencies: [32, 19, 17, 21, 5315, 575, 6884, 10140, 14753, 19718, 9367, 19720, 10889, 19722, 12464, 11073, 7768, 8184, 7065, 18106, 18108, 19724, 19711, 1114, 4454, 5846, 5376, 5772, 5845, 6961, 5860, 11095, 2]
// Exports: ConjureDebugGitSection, ConjureDebugRestartAgent

// Module 19717 (ConjureDebugGitSection)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import AlertModal from "AlertModal" /* 5772 */;
import FolderIcon from "FolderIcon" /* 6884 */;
import CircleXIcon from "CircleXIcon" /* 7065 */;
import CircleCheckIcon from "CircleCheckIcon" /* 7768 */;
import WarningIcon from "WarningIcon" /* 8184 */;
import CalendarIcon from "CalendarIcon" /* 9367 */;
import PencilIcon from "PencilIcon" /* 10140 */;
import ServerIcon from "ServerIcon" /* 10889 */;
import FileIcon from "FileIcon" /* 11073 */;
import SpeedometerIcon from "SpeedometerIcon" /* 12464 */;
import CloudIcon from "CloudIcon" /* 14753 */;
import ArrowSmallUpIcon from "ArrowSmallUpIcon" /* 18106 */;
import ArrowSmallDownIcon from "ArrowSmallDownIcon" /* 18108 */;
import ConjureDebugPrimitives from "ConjureDebugPrimitives" /* 19711 */;
import ListNumberedIcon from "ListNumberedIcon" /* 19718 */;
import SaveIcon from "SaveIcon" /* 19720 */;
import CloudDownloadIcon from "CloudDownloadIcon" /* 19722 */;
import ConjureDebugGit from "ConjureDebugGit" /* 19724 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let hasOwnProperty;
let items;
let items1;
let items2;
let items3;
let items4;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let tmp2;
const Text_Text = tmp2(5846);
({ Pressable: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { controls: obj2, restartAgentRow: obj3, clearAlarm: { flexShrink: 1 }, disabled: { opacity: 0.5 } };
obj2 = { gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
let closure_9 = createStyles(obj);
let obj4 = { checkout: FolderIcon.FolderIcon, edit: PencilIcon.PencilIcon, remote: CloudIcon.CloudIcon, commits: ListNumberedIcon.ListNumberedIcon, calendar: CalendarIcon.CalendarIcon, save: SaveIcon.SaveIcon, objects: ServerIcon.ServerIcon, download: CloudDownloadIcon.CloudDownloadIcon, size: SpeedometerIcon.SpeedometerIcon, file: FileIcon.FileIcon };
let obj5 = { ok: items, warning: items1, error: items2, ahead: items3, behind: items4 };
items = [CircleCheckIcon.CircleCheckIcon, nativeDefault.colors.ICON_FEEDBACK_POSITIVE];
items1 = [WarningIcon.WarningIcon, nativeDefault.colors.ICON_FEEDBACK_WARNING];
items2 = [CircleXIcon.CircleXIcon, nativeDefault.colors.ICON_FEEDBACK_CRITICAL];
items3 = [ArrowSmallUpIcon.ArrowSmallUpIcon, nativeDefault.colors.ICON_MUTED];
items4 = [ArrowSmallDownIcon.ArrowSmallDownIcon, nativeDefault.colors.ICON_MUTED];
const result = size.fileFinishedImporting("modules/conjure/debug/native/ConjureDebugGitSection.tsx");

export function ConjureDebugGitSection(projectId) {
  let intl;
  let items;
  let tmp6Result;
  projectId = projectId.projectId;
  let tmp2 = require;
  let tmp = closure_9();
  let obj = ConjureDebugGit;
  const state = obj.useConjureDebugGitInfo(projectId).state;
  let obj2 = ConjureDebugGit;
  const gitInfoStatusResult = obj2.gitInfoStatus(state);
  let obj3 = { title: intl.string(_modDef4454.yMn68a), children: items };
  const DebugSection = ConjureDebugPrimitives.DebugSection;
  intl = intl2.intl;
  let tmp6 = metroImportDefault;
  obj4 = { style: tmp.controls, children: tmp6Result };
  tmp6Result = null;
  const tmp7 = metroRequire;
  const tmp5 = metroImportAll;
  if ("" !== gitInfoStatusResult.line) {
    let str = "text-muted";
    const Text = Text_Text.Text;
    if (gitInfoStatusResult.critical) {
      str = "text-feedback-critical";
    }
    obj5 = { variant: "body-xs/normal", accessibilityLiveRegion: "polite", color: str, children: gitInfoStatusResult.line };
    tmp6Result = tmp6(Text, obj5);
  }
  items = [tmp6(tmp7, obj4), ];
  let mapped = null;
  if (null != state.info) {
    let tmp2Result = ConjureDebugGit;
    const gitInfoRowsResult = tmp2Result.gitInfoRows(state.info);
    mapped = gitInfoRowsResult.map((item) => {
      let hint;
      let items;
      let label;
      let obj2;
      let state;
      let tmp7Result;
      let value;
      ({ label, state } = item);
      ({ value, hint } = item);
      const tmp = obj4[item.icon];
      const tmp2 = _slicedToArray;
      if (null != state) {
        items = obj5[state];
      } else {
        items = [null, undefined];
      }
      const tmp2Result = tmp2(items, 2);
      const first = tmp2Result[0];
      const obj = { label, value, hint, critical: "error" === state, icon: closure_1_7(tmp, obj2), state: tmp7Result };
      obj2 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
      const tmp6 = tmp2Result[1];
      const DebugStatRow = ConjureDebugPrimitives.DebugStatRow;
      tmp7Result = undefined;
      if (null != first) {
        const obj3 = { size: "xs", color: tmp6 };
        tmp7Result = tmp7(first, obj3);
      }
      return closure_1_7(DebugStatRow, obj, label);
    });
  }
  items[1] = mapped;
  return tmp5(DebugSection, obj3);
}
export function ConjureDebugRestartAgent(projectId) {
  let RetryIcon;
  let Stack;
  let _undefined;
  let accessibilityRole;
  let accessibilityState;
  let busy;
  let c1;
  let clearAlarm;
  let confirmCopy;
  let items1;
  let items2;
  let items3;
  let items4;
  let obj6;
  let obj9;
  let state;
  let tmp2Result;
  clearAlarm = undefined;
  importDefault = undefined;
  confirmCopy = undefined;
  projectId = projectId.projectId;
  const tmp = closure_9();
  let obj = clearAlarm(confirmCopy[21]);
  const conjureRestartAgent = obj.useConjureRestartAgent(projectId);
  ({ state, busy, clearAlarm } = conjureRestartAgent);
  ({ setClearAlarm: c1, confirmCopy } = conjureRestartAgent);
  const restart = conjureRestartAgent.restart;
  let obj2 = clearAlarm(confirmCopy[26]);
  const checkboxA11yNative = obj2.useCheckboxA11yNative({ checked: clearAlarm, disabled: busy });
  const items = [confirmCopy, restart];
  ({ accessibilityRole, accessibilityState } = checkboxA11yNative);
  const obj3 = { style: tmp.controls, children: items4 };
  obj4 = { style: tmp.restartAgentRow, children: items3 };
  obj5 = {
    accessibilityRole,
    accessibilityState,
    accessibilityLabel: clearAlarm(confirmCopy[21]).RESTART_AGENT_CLEAR_ALARM_LABEL,
    accessibilityHint: clearAlarm(confirmCopy[21]).RESTART_AGENT_CLEAR_ALARM_HINT,
    disabled: busy,
    style: items1,
    onPress() {
      return _undefined(!clearAlarm);
    },
    children: closure_8(Stack, obj6)
  };
  const callback = react.useCallback(() => {
    const obj = AlertModal;
    const obj2 = { key: "ConjureDebugRestartAgent", title: confirmCopy.title, content: confirmCopy.body, confirmText: confirmCopy.confirm, onConfirm: restart };
    obj.showConfirmModal(obj2);
  }, items);
  items1 = [tmp.clearAlarm, ];
  let disabled = null;
  const tmp10 = closure_5;
  if (busy) {
    disabled = tmp.disabled;
  }
  items1[1] = disabled;
  obj6 = { direction: "horizontal", spacing: 8, align: "center", children: items2 };
  Stack = tmp2(tmp3[28]).Stack;
  items2 = [closure_7(clearAlarm(confirmCopy[29]).FormCheckbox, { checked: clearAlarm }), ];
  const obj7 = { variant: "body-sm/medium", color: "text-default", children: clearAlarm(confirmCopy[21]).RESTART_AGENT_CLEAR_ALARM_LABEL };
  const Text = tmp2(tmp3[25]).Text;
  items2[1] = closure_7(Text, obj7);
  items3 = [closure_7(tmp10, obj5), ];
  const obj8 = { variant: "critical-secondary", size: "sm", icon: closure_7(RetryIcon, obj9), text: clearAlarm(confirmCopy[21]).RESTART_AGENT_LABEL, loading: busy, disabled: busy, onPress: callback };
  const Button = tmp2(tmp3[30]).Button;
  obj9 = { size: "xs", color: require("native").colors.TEXT_FEEDBACK_CRITICAL };
  RetryIcon = tmp2(tmp3[31]).RetryIcon;
  items3[1] = closure_7(Button, obj8);
  items4 = [closure_8(closure_6, obj4), ];
  let str = "text-muted";
  const Text2 = tmp2(tmp3[25]).Text;
  if ("failed" === state.phase) {
    str = "text-feedback-critical";
  }
  const obj10 = { variant: "body-xs/normal", accessibilityLiveRegion: "polite", color: str, children: tmp2Result.restartAgentStatusLine(state) };
  tmp2Result = clearAlarm(confirmCopy[21]);
  items4[1] = closure_7(Text2, obj10);
  return closure_8(closure_6, obj3);
}
