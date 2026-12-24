// Module ID: 21427
// Function ID: 21428
// Name: EnterEmailScreen
// Dependencies: [32, 19, 21, 1509, 21428, 1114, 3361, 21420, 5922, 7133, 2]
// Exports: default

// Module 21427 (EnterEmailScreen)
import Fragment from "Fragment" /* 21 */;
import _modDef3361 from "module_3361" /* 3361 */;
import types from "types" /* 21420 */;
import SafetyFlowTaskScreenDefault from "SafetyFlowTaskScreen" /* 21428 */;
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
  return <tmp4 title={intl.string(_modDef3361.bFbsV6)} action={intl2.string(_modDef3361.RRBNpv)} onAction={function onAction() {
    closure_0.push(types.SafetyFlowScreens.VERIFY_EMAIL);
  }}>{null}</tmp4>;
};
