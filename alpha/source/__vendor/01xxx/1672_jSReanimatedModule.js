// Module ID: 1672
// Function ID: 1673
// Name: jSReanimatedModule
// Dependencies: [1673, 1702, 1707]

// Module 1672 (jSReanimatedModule)
import _mod1673 from "module_1673" /* 1673 */;
import _updatePropsJS from "_updatePropsJS" /* 1702 */;
import _mod1707 from "module_1707" /* 1707 */;

let jSReanimatedModule;
if (_mod1673.IS_JEST) {
  const _module = _updatePropsJS;
  jSReanimatedModule = _module.createJSReanimatedModule();
} else {
  const _module1 = _mod1707;
  jSReanimatedModule = _module1.createNativeReanimatedModule();
}

export const ReanimatedModule = jSReanimatedModule;
