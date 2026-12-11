// Module ID: 19200
// Function ID: 19201
// Name: useConjureAuthorizePreviewWidget
// Dependencies: [5, 32, 19, 7813, 15090, 15089, 2]
// Exports: default

// Module 19200 (useConjureAuthorizePreviewWidget)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c3, c4;

let react = react_mod;
const result = size.fileFinishedImporting("modules/conjure/preview/useConjureAuthorizePreviewWidget.tsx");

export default function useConjureAuthorizePreviewWidget(arg0, arg1) {
  let closure_3;
  let closure_4;
  let closure_5;
  let first1;
  let pending;
  let closure_0 = arg0;
  let closure_1 = arg1;
  [pending, _asyncToGenerator] = react.useState(false);
  [first1, _slicedToArray] = react.useState(false);
  react = react.useRef(true);
  const effect = react.useEffect(() => {
    closure_5.current = true;
    return () => {
      closure_1_5.current = false;
    };
  }, []);
  const items = [arg1, pending, arg0];
  let obj = {
    pending,
    failed: first1,
    authorize: react.useCallback(_asyncToGenerator(async (arg0, value) => {
      let c2;
      let obj;
      let obj6;
      if (c4 === 2) {
        c4 = 3;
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
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              const tmp25 = first;
              if (!tmp25) {
                v1(true);
                v3(false);
                pending = 1;
                c3 = 3;
                c4 = 1;
                const obj4 = { value: obj6.installConjureProjectForCollaborator(closure_0), done: false };
                obj6 = closure_0(pending[3]);
                return obj4;
              }
            }
          } else if (1 === c3) {
            pending = 0;
            if (closure_129_5.current) {
              closure_129_4(true);
              closure_129_3(false);
            }
            c4 = 3;
            const obj5 = { value: undefined, done: true };
            return obj5;
          } else if (2 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj7 = { value, done: true };
              return obj7;
            } else {
              closure_0(value);
              if (closure_129_5.current) {
                closure_129_3(false);
              }
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            pending = 0;
            c4 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            pending = 0;
            closure_0 = tmp(pending[4]);
            c3 = 2;
            c4 = 1;
            const obj9 = { value: obj.refreshApplicationWidget(closure_129_1), done: false };
            obj = closure_0(pending[5]);
            return obj9;
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp33) {
          if (0 === pending) {
            c4 = 3;
            throw tmp33;
          } else {
            c3 = 1;
          }
        }
      }
    }), items)
  };
  return obj;
};
