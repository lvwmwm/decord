// Module ID: 10852
// Function ID: 10853
// Name: conjureProjectSaveQueue
// Dependencies: [5, 2]
// Exports: queueConjureProjectSave

// Module 10852 (conjureProjectSaveQueue)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c6, c7, closure_4;

let obj = function _settle() {
  obj = _asyncToGenerator(async (value) => {
    let c2 = 0;
    let c1 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      if (c1 === 2) {
        c1 = 3;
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
          c1 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c1 = 3;
              throw value;
            } else if (arg0 === 2) {
              c1 = 3;
              return { value, done: true };
            } else {
              c3 = 1;
              c2 = 2;
              c1 = 1;
              return { value, done: false };
            }
          } else {
            if (1 === tmp3) {
              c3 = 0;
            } else if (arg0 === 1) {
              c1 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c1 = 3;
              return { value, done: true };
            } else {
              c3 = 0;
            }
            c1 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp4) {
          if (0 === c3) {
            c1 = 3;
            throw tmp4;
          } else {
            c2 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _queueConjureProjectSave() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_1;
    function settle() {
      return closure_1_2(...arguments);
    }
    let closure_0 = arg0;
    if (c7 === 2) {
      c7 = 3;
      const str = "Generator functions may not be called on executing generators";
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
        let closure_3;
        c7 = 2;
        const tmp4 = c6;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = map.get(closure_0);
            const tmp47 = _asyncToGenerator(async () => {
              let c1;
              let c2;
              await value;
              return closure_128_1();
            })();
            const tmp48 = settle(tmp47);
            closure_3 = tmp48;
            const result = map.set(closure_0, tmp48);
            c5 = 1;
            c6 = 2;
            c7 = 1;
            const obj4 = { value: tmp47, done: false };
            return obj4;
          }
        } else if (1 === tmp4) {
          c5 = 0;
          const tmp27 = closure_4;
          if (closure_131_1.get(closure_0) === closure_3) {
            closure_131_1.delete(closure_0);
          }
          throw tmp27;
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          if (closure_131_1.get(closure_0) === closure_3) {
            closure_131_1.delete(closure_0);
          }
          c7 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          c5 = 0;
          if (closure_131_1.get(closure_0) === closure_3) {
            closure_131_1.delete(closure_0);
          }
          c7 = 3;
          obj = { value, done: true };
          return obj;
        }
      } catch (tmp37) {
        closure_4 = tmp37;
        if (0 === c5) {
          c7 = 3;
          throw tmp37;
        } else {
          c6 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const map = new Map();
let result = size.fileFinishedImporting("modules/conjure/projects/conjureProjectSaveQueue.tsx");

export function queueConjureProjectSave() {
  return obj(...arguments);
}
