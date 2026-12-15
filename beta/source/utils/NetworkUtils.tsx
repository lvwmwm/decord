// Module ID: 1482
// Function ID: 1483
// Name: NetworkUtils
// Dependencies: [1483, 2]

// Module 1482 (NetworkUtils)
import utils_NetworkUtils from "utils/NetworkUtils" /* 1483 */;
import size from "module_2" /* 2 */;

function whenOnline() {
  const item = closure_2.forEach((fn) => fn());
  closure_2.length = 0;
  c3 = false;
  const _default = utils_NetworkUtils.default;
  _default.removeOnlineCallback(whenOnline);
}
let closure_2 = [];
let c3 = false;
let obj = {
  awaitOnline(arg0) {
    let closure_0 = arg0;
    const promise = new Promise(function(fn, fn2) {
      closure_0 = fn;
      let closure_1 = fn2;
      let obj = closure_0;
      let aborted;
      if (closure_0 != null) {
        aborted = obj.aborted;
      }
      if (true === aborted) {
        let reason;
        let reason1;
        if (obj != null) {
          reason1 = obj.reason;
        }
        if (undefined !== reason1) {
          reason = obj.reason;
        } else {
          const tmp9 = globalThis;
          let _Error = Error;
          let self = this;
          let self2 = this;
          reason = new Error("Waiting for the network was aborted");
        }
        return fn2(reason);
      } else {
        const _default2 = closure_0(dependencyMap[0]).default;
        const tmp10 = closure_0;
        const tmp11 = dependencyMap;
        if (_default2.isOnline()) {
          return fn();
        } else {
          function onOnline() {
            const obj = closure_0;
            if (closure_0 != null) {
              const removed = obj.removeEventListener("abort", onAbort);
            }
            closure_0();
          }
          function onAbort() {
            let reason;
            const index = onOnline.indexOf(onOnline);
            if (-1 !== index) {
              onOnline.splice(index, 1);
            }
            const tmp3 = 0 === onOnline.length && c3;
            if (tmp3) {
              c3 = false;
              const _default = utils_NetworkUtils.default;
              _default.removeOnlineCallback(whenOnline);
            }
            let reason1;
            const tmp8 = fn2;
            if (closure_0 != null) {
              reason1 = tmp9.reason;
            }
            if (undefined !== reason1) {
              reason = tmp9.reason;
            } else {
              const _Error = Error;
              const self = this;
              const self2 = this;
              reason = new Error("Waiting for the network was aborted");
            }
            tmp8(reason);
          }
          closure_1_2.push(onOnline);
          if (obj != null) {
            const listener = obj.addEventListener("abort", onAbort, { once: true });
          }
          const tmp5 = c3;
          if (!tmp5) {
            c3 = true;
            let _default = tmp10(tmp11[0]).default;
            _default.addOnlineCallback(whenOnline);
          }
        }
      }
    });
    return promise;
  }
};
const merged = Object.assign(utils_NetworkUtils.default);
const result = size.fileFinishedImporting("utils/NetworkUtils.tsx");

export default obj;
