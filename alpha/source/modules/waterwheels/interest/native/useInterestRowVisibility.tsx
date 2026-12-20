// Module ID: 15626
// Function ID: 15627
// Name: useInterestRowVisibility
// Dependencies: [32, 19, 7412, 2]
// Exports: default

// Module 15626 (useInterestRowVisibility)
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault, map;

let result = size.fileFinishedImporting("modules/waterwheels/interest/native/useInterestRowVisibility.tsx");

export default function useInterestRowVisibility(arg0, arg1, arg2, set) {
  let callback1;
  let closure_0;
  let items2;
  let items3;
  let items4;
  let items5;
  importDefault = arg0;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  let num = arg2;
  if (arg2 === undefined) {
    num = 0;
  }
  let num2 = set;
  if (set === undefined) {
    num2 = 0;
  }
  const ref = num2.useRef(0);
  const useRef = num2.useRef;
  map = new Map();
  let closure_5 = useRef(map);
  const ref2 = num2.useRef(num2);
  const ref3 = num2.useRef({ offset: 0, height: 0 });
  const ref4 = num2.useRef(null);
  const ref5 = num2.useRef(true);
  const items = [flag, num, arg0];
  const callback = num2.useCallback(() => {
    let tmp10;
    let tmp11;
    const tmp = flag;
    if (tmp) {
      if (ref5.current) {
        if (null != num) {
          if (null != ref4.current) {
            if (ref3.current.height > num) {
              const offset = tmp27.current.offset;
              const current = closure_5.current;
              const diff = offset + tmp27.current.height - tmp3;
              const tmp31 = current[Symbol.iterator]();
              while (tmp31 !== undefined) {
                let tmp9 = _slicedToArray(tmp6, 2);
                [tmp10, tmp11] = tmp9;
                let sum = ref4.current + tmp11.y;
                let tmp15 = tmp11.height > 0;
                let tmp12 = tmp11;
                if (tmp15) {
                  tmp15 = sum < diff;
                }
                if (tmp15) {
                  tmp15 = sum + tmp12.height > offset;
                }
                if (tmp15) {
                  tmp15 = tmp10 > ref.current;
                }
                if (tmp15) {
                  ref.current = tmp10;
                  if (closure_0 != null) {
                    let tmp23Result = tmp23(tmp10);
                  }
                }
                continue;
              }
            }
          }
        }
      }
    }
  }, items);
  const items1 = [num2, flag, callback];
  const layoutEffect = num2.useLayoutEffect(() => {
    const tmp = flag && ref2.current === num2;
    if (!tmp) {
      const current = closure_5.current;
      current.clear();
      ref2.current = num2;
    }
    callback();
  }, items1);
  const tmp4 = require("useStableCallback")((current) => {
    ref5.current = current;
    if (current) {
      callback();
    } else {
      current = closure_5.current;
      current.clear();
    }
  });
  let obj = {
    onScroll: num2.useCallback((offset, height) => {
      const obj = { offset, height };
      ref3.current = obj;
      callback();
    }, items2),
    onViewportLayout: num2.useCallback((nativeEvent) => {
      ref3.current.height = nativeEvent.nativeEvent.layout.height;
      callback();
    }, items3),
    onContentLayout: num2.useCallback((nativeEvent) => {
      ref4.current = nativeEvent.nativeEvent.layout.y;
      callback();
    }, items4),
    onRowLayout: num2.useCallback((arg0, nativeEvent) => {
      const tmp = flag;
      if (tmp) {
        const current = closure_5.current;
        const result = current.set(arg0, nativeEvent.nativeEvent.layout);
        callback();
      }
    }, items5),
    setGridRevealed: tmp4,
    resetScrollOffset: callback1
  };
  items2 = [callback];
  callback1 = num2.useCallback(() => {
    ref3.current.offset = 0;
  }, []);
  items3 = [callback];
  items4 = [callback];
  items5 = [flag, callback];
  return obj;
};
