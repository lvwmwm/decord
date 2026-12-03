// Module ID: 1669
// Function ID: 1670
// Name: jSReanimatedModule
// Dependencies: [1670, 1699, 1704]

// Module 1669 (jSReanimatedModule)
import _mod1670 from "module_1670" /* 1670 */;
import _updatePropsJS from "_updatePropsJS" /* 1699 */;
import _mod1704 from "module_1704" /* 1704 */;

let jSReanimatedModule;
if (_mod1670.IS_JEST) {
  const _module = _updatePropsJS;
  jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = _mod1704;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
