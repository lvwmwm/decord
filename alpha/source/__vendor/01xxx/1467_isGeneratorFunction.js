// Module ID: 1467
// Function ID: 1468
// Name: isGeneratorFunction
// Dependencies: [1468, 1466, 1332, 1304]

// Module 1467 (isGeneratorFunction)
import _mod1304 from "module_1304" /* 1304 */;
import callBoundIntrinsic from "callBoundIntrinsic" /* 1332 */;
import hasToStringTagShams from "hasToStringTagShams" /* 1466 */;
import regexTester from "regexTester" /* 1468 */;

let closure_2;

let closure_3 = regexTester(/^\s*(?:function)?\*/);
let closure_4 = hasToStringTagShams();
let closure_5 = callBoundIntrinsic("Object.prototype.toString");
let closure_6 = callBoundIntrinsic("Function.prototype.toString");

export default function isGeneratorFunction(fn) {
  if (typeof fn !== "function") {
    return false;
  } else if (closure_3(closure_6(fn))) {
    return true;
  } else {
    let tmp = closure_4;
    if (tmp) {
      if (_mod1304) {
        if (undefined === closure_2) {
          const tmp6 = (() => {
            const tmp = closure_1_4;
            if (tmp) {
              try {
                const _Function = Function;
                return Function("return function*() {}")();
              } catch (err) {
              }
            } else {
              return false;
            }
          })();
          closure_2 = tmp6 && _mod1304(tmp6);
          tmp6 && _mod1304(tmp6);
        }
        return _mod1304(fn) === closure_2;
      } else {
        return false;
      }
    } else {
      return "[object GeneratorFunction]" === closure_5(fn);
    }
  }
};
