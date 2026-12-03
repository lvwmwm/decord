// Module ID: 1929
// Function ID: 1930
// Name: ConfigHelperNative
// Dependencies: [1670, 1710]
// Exports: configureReanimatedLogger

// Module 1929 (ConfigHelperNative)
import _mod1670 from "module_1670" /* 1670 */;
import _mod1710 from "module_1710" /* 1710 */;

let closure_2 = { code: "(function pnpm_ConfigHelperNativeTs1(data){let[scheduleOnRN,onLog]=this.__closure;scheduleOnRN(onLog,data);})" };

export function configureReanimatedLogger(level, onLog) {
  let tmp10;
  let tmp8;
  let tmp9;
  const obj = _mod1670;
  const loggerConfig = obj.getLoggerConfig();
  const obj2 = _mod1670;
  obj2.updateLoggerConfig(loggerConfig, level, onLog);
  let tmp5;
  if (onLog) {
    const items = [closure_2, tmp(1710).scheduleOnRN, onLog];
    let c0;
    let c1;
    [tmp8, tmp9, tmp10] = items;
    function pnpm_ConfigHelperNativeTs1(arg0) {
      _undefined(c1, arg0);
    }
    const items1 = [tmp9, tmp10];
    pnpm_ConfigHelperNativeTs1.__closure = items1;
    pnpm_ConfigHelperNativeTs1.__workletHash = 13162738946874;
    pnpm_ConfigHelperNativeTs1.__initData = tmp8;
    tmp5 = pnpm_ConfigHelperNativeTs1;
  }
  const tmpResult = _mod1710;
  tmpResult.runOnUISync(_mod1670.updateLoggerConfig, loggerConfig, level, tmp5);
}
