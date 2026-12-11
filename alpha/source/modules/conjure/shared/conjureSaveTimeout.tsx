// Module ID: 19085
// Function ID: 19086
// Name: conjureSaveTimeout
// Dependencies: [5, 2]
// Exports: awaitConjureSaveAnswer, handleLateConjureSave

// Module 19085 (conjureSaveTimeout)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c6, c7, closure_4;

function answered() {
  return obj(...arguments);
}
let obj = function _answered() {
  obj = _asyncToGenerator(async (value) => {
    let c2 = 0;
    let c3 = 0;
    return (async (arg0) => {
      obj4 = { answered: true, value: await value };
      return obj4;
    })();
  });
  return obj(...arguments);
};
obj = function _awaitConjureSaveAnswer() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c5;
      try {
        let num8;
        let c2;
        let promise;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp;
            let closure_2 = tmp4;
            num8 = closure_1;
            if (closure_1 === undefined) {
              num8 = 15000;
            }
            c2 = undefined;
            promise = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else if (null == num8) {
            c7 = 3;
            const obj5 = { value: closure_131_1(closure_0), done: true };
            return obj5;
          } else {
            const self = this;
            const self2 = this;
            promise = new Promise((arg0) => {
              closure_0 = arg0;
              const timeout = setTimeout(() => closure_0({ answered: false }), closure_1_1);
            });
            c5 = 1;
            const items = [closure_131_1(closure_0), promise];
            c6 = 3;
            c7 = 1;
            const obj6 = { value: race(items), done: false };
            return obj6;
          }
        } else if (2 === c6) {
          c5 = 0;
          const _clearTimeout3 = clearTimeout;
          clearTimeout(c2);
          throw closure_4;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          const _clearTimeout2 = clearTimeout;
          clearTimeout(c2);
          c7 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c5 = 0;
          const _clearTimeout = clearTimeout;
          clearTimeout(c2);
          c7 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp21) {
        closure_4 = tmp21;
        if (0 === c5) {
          c7 = 3;
          throw tmp21;
        } else {
          c6 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _handleLateConjureSave() {
  obj = _asyncToGenerator(async (value, arg1) => {
    let closure_1 = arg1;
    let c3 = 0;
    let c5 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp3;
              value = closure_1;
              closure_1 = undefined;
              c4 = 1;
              c3 = 2;
              c5 = 1;
              return { value, done: false };
            }
          } else if (1 === c3) {
            c4 = 0;
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c5 = 3;
            return { value, done: true };
          } else {
            closure_1 = value;
            c4 = 0;
            value(closure_1);
            c5 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp9) {
          if (0 === c4) {
            c5 = 3;
            throw tmp9;
          } else {
            c3 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const result = size.fileFinishedImporting("modules/conjure/shared/conjureSaveTimeout.tsx");

export const CONJURE_SAVE_ANSWER_TIMEOUT_MS = 15000;
export function awaitConjureSaveAnswer() {
  return obj(...arguments);
}
export function handleLateConjureSave() {
  return obj(...arguments);
}
