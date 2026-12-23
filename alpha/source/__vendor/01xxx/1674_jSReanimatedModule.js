// Module ID: 1674
// Function ID: 1675
// Name: jSReanimatedModule
// Dependencies: [1675, 1704, 1709]

// Module 1674 (jSReanimatedModule)
import _mod1675 from "module_1675" /* 1675 */;
import _updatePropsJS from "_updatePropsJS" /* 1704 */;
import _mod1709 from "module_1709" /* 1709 */;

let jSReanimatedModule;
if (_mod1675.IS_JEST) {
  const _module = _updatePropsJS;
  jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = _mod1709;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
