// Module ID: 8259
// Function ID: 8260
// Name: AlreadyReportedVoiceCallMenu
// Dependencies: [1113, 2]
// Exports: getAlreadyReportedVoiceCallMenu

// Module 8259 (AlreadyReportedVoiceCallMenu)
import intl4 from "intl" /* 1113 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/in_app_reports/native/AlreadyReportedVoiceCallMenu.tsx");

export function getAlreadyReportedVoiceCallMenu() {
  let intl;
  let intl2;
  let intl3;
  let items;
  let obj2;
  const obj = { name: "voice_call", variant: "", version: "", postback_url: "", language: null, root_node_id: 0, success_node_id: 0, fail_node_id: 0, nodes: obj2 };
  obj2 = { 0: null };
  const obj3 = { id: 0, key: "already_reported", header: intl.string(intl4.t.OI28bW), subheader: intl2.string(intl4.t.KyJJ2U), info: intl3.string(intl4.t.k2Kyqz), children: [], elements: items, button: { type: "done", target: null } };
  intl = intl4.intl;
  intl2 = intl4.intl;
  intl3 = intl4.intl;
  items = [{ type: "success", name: "success", data: null, should_submit_data: false }, { type: "leave_voice_call", name: "leave_voice_call", data: null, should_submit_data: false }, { type: "leave_guild", name: "leave_guild", data: null, should_submit_data: false }];
  obj2[0] = obj3;
  return obj;
}
