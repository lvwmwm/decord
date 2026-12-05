// Module ID: 21054
// Function ID: 21055
// Name: EnterEmailScreen
// Dependencies: [32, 19, 21, 1505, 21055, 1113, 3270, 21047, 5735, 6939, 2]
// Exports: default

// Module 21054 (EnterEmailScreen)
import Fragment from "Fragment" /* 21 */;
import _modDef3270 from "module_3270" /* 3270 */;
import types from "types" /* 21047 */;
import SafetyFlowTaskScreenDefault from "SafetyFlowTaskScreen" /* 21055 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/safety_flows/native/tasks/EnterEmailScreen.tsx");

export default function EnterEmailScreen() {
  let closure_0;
  let tmp2;
  let tmp3;
  const obj = require("useNavigation");
  _require = obj.useNavigation();
  [tmp2, tmp3] = react.useState("");
  _slicedToArray(react.useState(""), 2);
  SafetyFlowTaskScreenDefault;
  const intl = require("intl").intl;
  const intl2 = require("intl").intl;
  const Stack = require("Stack/Stack").Stack;
  return <tmp4 title={intl.string(_modDef3270.bFbsV6)} action={intl2.string(_modDef3270.RRBNpv)} onAction={function onAction() {
    closure_0.push(types.SafetyFlowScreens.VERIFY_EMAIL);
  }}>{null}</tmp4>;
};
