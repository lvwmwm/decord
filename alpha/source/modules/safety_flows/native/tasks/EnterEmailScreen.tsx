// Module ID: 21300
// Function ID: 21301
// Name: EnterEmailScreen
// Dependencies: [32, 19, 21, 1508, 21301, 1114, 3298, 21293, 5826, 7037, 2]
// Exports: default

// Module 21300 (EnterEmailScreen)
import Fragment from "Fragment" /* 21 */;
import _modDef3298 from "module_3298" /* 3298 */;
import types from "types" /* 21293 */;
import SafetyFlowTaskScreenDefault from "SafetyFlowTaskScreen" /* 21301 */;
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
  return <tmp4 title={intl.string(_modDef3298.bFbsV6)} action={intl2.string(_modDef3298.RRBNpv)} onAction={function onAction() {
    closure_0.push(types.SafetyFlowScreens.VERIFY_EMAIL);
  }}>{null}</tmp4>;
};
