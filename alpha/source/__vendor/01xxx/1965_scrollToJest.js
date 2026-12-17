// Module ID: 1965
// Function ID: 1966
// Name: scrollToJest
// Dependencies: [1962, 1674]
// Exports: scrollTo

// Module 1965 (scrollToJest)
import _mod1674 from "module_1674" /* 1674 */;
import dispatchCommandJest from "dispatchCommandJest" /* 1962 */;

let logger;

let tmp2;
let tmp3;
let items = [{ code: "(function scrollToNative_Pnpm_scrollToNativeTs1(animatedRef,x,y,animated){let[dispatchCommand]=this.__closure;dispatchCommand(animatedRef,'scrollTo',[x,y,animated]);})" }, dispatchCommandJest.dispatchCommand];
let c0;
[tmp2, tmp3] = items;
let scrollToJest = function scrollToNative(arg0, arg1, arg2, arg3) {
  const items = [arg1, arg2, arg3];
  _undefined(arg0, "scrollTo", items);
};
const items1 = [tmp3];
scrollToJest.__closure = items1;
scrollToJest.__workletHash = 10260957486676;
scrollToJest.__initData = tmp2;
if (_mod1674.IS_JEST) {
  scrollToJest = function scrollToJest() {
    logger = _mod1674.logger;
    logger.warn("scrollTo() is not supported with Jest.");
  };
}

export const scrollTo = scrollToJest;
