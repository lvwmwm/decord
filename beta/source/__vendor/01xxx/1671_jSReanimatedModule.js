// Module ID: 1671
// Function ID: 1672
// Name: jSReanimatedModule
// Dependencies: [1672, 1701, 1706]

// Module 1671 (jSReanimatedModule)
import _mod1672 from "module_1672" /* 1672 */;
import _updatePropsJS from "_updatePropsJS" /* 1701 */;
import _mod1706 from "module_1706" /* 1706 */;

let jSReanimatedModule;
if (_mod1672.IS_JEST) {
  const _module = _updatePropsJS;
  jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = _mod1706;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
