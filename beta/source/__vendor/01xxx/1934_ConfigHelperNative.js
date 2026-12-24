// Module ID: 1934
// Function ID: 1935
// Name: ConfigHelperNative
// Dependencies: [1675, 1715]
// Exports: configureReanimatedLogger

// Module 1934 (ConfigHelperNative)
import _mod1675 from "module_1675" /* 1675 */;
import _mod1715 from "module_1715" /* 1715 */;

let closure_2 = { code: "(function pnpm_ConfigHelperNativeTs1(data){let[scheduleOnRN,onLog]=this.__closure;scheduleOnRN(onLog,data);})" };

export function configureReanimatedLogger(level, onLog) {
  let tmp10;
  let tmp8;
  let tmp9;
  const obj = _mod1675;
  const loggerConfig = obj.getLoggerConfig();
  const obj2 = _mod1675;
  obj2.updateLoggerConfig(loggerConfig, level, onLog);
  let tmp5;
  if (onLog) {
    const items = [closure_2, tmp(1715).scheduleOnRN, onLog];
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
  const tmpResult = _mod1715;
  tmpResult.runOnUISync(_mod1675.updateLoggerConfig, loggerConfig, level, tmp5);
}
