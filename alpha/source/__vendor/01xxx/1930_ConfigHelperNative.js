// Module ID: 1930
// Function ID: 1931
// Name: ConfigHelperNative
// Dependencies: [1671, 1711]
// Exports: configureReanimatedLogger

// Module 1930 (ConfigHelperNative)
import _mod1671 from "module_1671" /* 1671 */;
import _mod1711 from "module_1711" /* 1711 */;

let closure_2 = { code: "(function pnpm_ConfigHelperNativeTs1(data){let[scheduleOnRN,onLog]=this.__closure;scheduleOnRN(onLog,data);})" };

export function configureReanimatedLogger(level, onLog) {
  let tmp10;
  let tmp8;
  let tmp9;
  const obj = _mod1671;
  const loggerConfig = obj.getLoggerConfig();
  const obj2 = _mod1671;
  obj2.updateLoggerConfig(loggerConfig, level, onLog);
  let tmp5;
  if (onLog) {
    const items = [closure_2, tmp(1711).scheduleOnRN, onLog];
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
  const tmpResult = _mod1711;
  tmpResult.runOnUISync(_mod1671.updateLoggerConfig, loggerConfig, level, tmp5);
}
