// Module ID: 1670
// Function ID: 1671
// Name: jSReanimatedModule
// Dependencies: [1671, 1700, 1705]

// Module 1670 (jSReanimatedModule)
import _mod1671 from "module_1671" /* 1671 */;
import _updatePropsJS from "_updatePropsJS" /* 1700 */;
import _mod1705 from "module_1705" /* 1705 */;

let jSReanimatedModule;
if (_mod1671.IS_JEST) {
  const _module = _updatePropsJS;
  jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = _mod1705;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
