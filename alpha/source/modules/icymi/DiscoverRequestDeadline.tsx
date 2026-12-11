// Module ID: 8997
// Function ID: 8998
// Name: DiscoverRequestDeadline
// Dependencies: [5, 2]
// Exports: withDiscoverRequestDeadline

// Module 8997 (DiscoverRequestDeadline)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let closure_2, closure_4;

let obj = function _withDiscoverRequestDeadline() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let signal = arg0;
    let closure_1 = arg1;
    let c3 = 0;
    let c6 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      let tmp2;
      const f141460 = function(arg0, arg1) {
        let tmp2;
        function observeRequest() {
          return obj(...arguments);
        }
        let closure_0 = arg0;
        closure_1 = arg1;
        obj = function n() {
          let tmp4;
          const tmp2 = closure_1;
          if (c4) {
            const self3 = this;
            if (typeof closure_3_1 === "function") {
              const self4 = this;
              const self5 = this;
              tmp4 = new tmp("Discover request aborted", tmp5, tmp, this, closure_3_3);
            } else {
              throw new TypeError("Trying to call a non-function");
            }
          } else {
            const _Error = Error;
            const self = this;
            const self2 = this;
            tmp4 = new Error("Discover request aborted");
          }
          return tmp2(tmp4);
        };
        const addEventListener = closure_3.addEventListener;
        const listener = addEventListener("abort", obj, { once: true });
        if (closure_3.aborted) {
          const tmp5 = obj;
          if (typeof obj === "function") {
            let error;
            const tmp6 = closure_131_1;
            if (c4) {
              let self3 = this;
              if (typeof closure_2_1 === "function") {
                let self4 = this;
                let self5 = this;
                error = new "abort"("Discover request aborted", tmp2, tmp, addEventListener, tmp10);
              } else {
                throw new TypeError("Trying to call a non-function");
              }
            } else {
              let _Error = Error;
              let self = this;
              let self2 = this;
              error = new Error("Discover request aborted");
            }
            tmp6(error);
          } else {
            throw new TypeError("Trying to call a non-function");
          }
        } else {
          let tmp4 = observeRequest();
        }
      };
      if (c6 === 2) {
        c6 = 3;
        const str = "Generator functions may not be called on executing generators";
        throw new TypeError("Generator functions may not be called on executing generators");
      } else {
        const str2 = "abort";
        if (tmp2 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            let obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
            let c2;
            let timeout;
            c6 = 2;
            const tmp3 = c3;
            if (0 === c3) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c6 = 3;
                let obj3 = { value, done: true };
                return obj3;
              } else {
                closure_2 = tmp3;
                c2 = undefined;
                signal = undefined;
                signal = signal.signal;
                let c4 = false;
                const _setTimeout = setTimeout;
                timeout = setTimeout(() => {
                  c4 = true;
                  closure_1_0.abort();
                }, 30000);
                c5 = 1;
                let self = this;
                let self2 = this;
                c3 = 2;
                c6 = 1;
                let obj4 = { value: new Promise(f141460), done: false };
                const promise = new Promise(f141460);
                return obj4;
              }
            } else if (1 === tmp3) {
              c5 = 0;
              const _clearTimeout3 = clearTimeout;
              clearTimeout(timeout);
              const tmp21 = closure_4;
              if (null != c2) {
                const removed = signal.removeEventListener("abort", c2);
              }
              throw tmp21;
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              const _clearTimeout2 = clearTimeout;
              clearTimeout(timeout);
              if (null != c2) {
                const removed1 = signal.removeEventListener("abort", c2);
              }
              c6 = 3;
              return { value, done: true };
            } else {
              c5 = 0;
              let tmp4 = closure_2;
              const _clearTimeout = clearTimeout;
              let tmp5 = timeout;
              clearTimeout(timeout);
              if (null != c2) {
                const tmp10 = c2;
                const removed2 = signal.removeEventListener("abort", c2);
              }
              c6 = 3;
              obj = { value, done: true };
              return obj;
            }
          } catch (tmp31) {
            closure_4 = tmp31;
            if (0 === c5) {
              c6 = 3;
              throw tmp31;
            } else {
              c3 = 1;
            }
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
class DiscoverRequestDeadlineError extends Error {
  constructor() {
    const tmp2 = new tmp("Discover request aborted", new.target);
    return tmp2;
  }
}
const result = size.fileFinishedImporting("modules/icymi/DiscoverRequestDeadline.tsx");

export const DISCOVER_REQUEST_DEADLINE_MS = 30000;
export { DiscoverRequestDeadlineError };
export function withDiscoverRequestDeadline() {
  return obj(...arguments);
}
