// Module ID: 1663
// Function ID: 1664
// Name: initializersNative
// Dependencies: [1664, 1802, 1803, 1714]
// Exports: initializeReanimatedModule

// Module 1663 (initializersNative)
import _mod1664 from "module_1664" /* 1664 */;
import _mod1802 from "module_1802" /* 1802 */;
import bundleModeNative from "module_1714" /* 1714 */;

let tmp2;
globalThis.__toggleSlowAnimationsOnUIRuntime = () => {
  const obj = bundleModeNative;
  return obj.toggleSlowAnimationsOnUIRuntime();
};
const items = [{ code: "(function pnpm_initializersNativeTs1(){global._tagToJSPropNamesMapping={};})" }];
[tmp2] = items;
function pnpm_initializersNativeTs1() {
  global._tagToJSPropNamesMapping = {};
}
pnpm_initializersNativeTs1.__workletHash = 4559181787150;
pnpm_initializersNativeTs1.__initData = tmp2;
bundleModeNative.runOnUISync(pnpm_initializersNativeTs1);

export function initializeReanimatedModule(ReanimatedModule) {
  const tmp = ReanimatedModule;
  if (tmp) {
    const obj = _mod1664;
    obj.setCSSEventHandler((arg0) => {
      const cssCallbacksRegistry = _mod1664.cssCallbacksRegistry;
      return cssCallbacksRegistry.dispatch(arg0);
    });
    const obj2 = _mod1802;
    const tmp5 = require;
    if (obj2.getStaticFeatureFlag("EXPERIMENTAL_CSS_ANIMATIONS_FOR_SVG_COMPONENTS")) {
      const tmp5Result = tmp5(1803);
      const svgCssSupport = tmp5Result.initSvgCssSupport();
    }
  } else {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("[Reanimated] Tried to initialize Reanimated without a valid ReanimatedModule");
    throw error;
  }
}
