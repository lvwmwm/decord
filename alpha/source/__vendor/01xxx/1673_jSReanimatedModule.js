// Module ID: 1673
// Function ID: 1674
// Name: jSReanimatedModule
// Dependencies: [1674, 1703, 1708]

// Module 1673 (jSReanimatedModule)
import _mod1674 from "module_1674" /* 1674 */;
import _updatePropsJS from "_updatePropsJS" /* 1703 */;
import _mod1708 from "module_1708" /* 1708 */;

let jSReanimatedModule;
if (_mod1674.IS_JEST) {
  const _module = _updatePropsJS;
  jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = _mod1708;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
