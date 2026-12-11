// Module ID: 8111
// Function ID: 8112
// Name: extractTransform
// Dependencies: [32, 8112, 8113, 8114]
// Exports: default, extractTransformSvgView

// Module 8111 (extractTransform)
import _mod8112 from "module_8112" /* 8112 */;
import _mod8113 from "module_8113" /* 8113 */;
import _mod8114 from "module_8114" /* 8114 */;
import _slicedToArray from "_slicedToArray" /* 32 */;

function appendTransformProps(arg0) {
  let originX;
  let originY;
  let rotation;
  let scaleX;
  let scaleY;
  let skewX;
  let skewY;
  let x;
  let y;
  ({ originX, originY } = arg0);
  ({ x, y, scaleX, scaleY, rotation, skewX, skewY } = arg0);
  const obj = _mod8112;
  obj.appendTransform(x + originX, y + originY, scaleX, scaleY, rotation, skewX, skewY, originX, originY);
}
function universal2axis(num, arg1, arg2, arg3) {
  let num2 = num;
  if (typeof num !== "number") {
    if (typeof num === "string") {
      const parts = num.split(/\s*,\s*/);
      if (2 === parts.length) {
        num2 = +parts[0];
        num = +parts[1];
      } else if (1 === parts.length) {
        num = +parts[0];
        num2 = num;
      }
    } else {
      const _Array = Array;
      if (Array.isArray(num)) {
        let tmp2;
        let tmp;
        if (2 === num.length) {
          tmp2 = +num[0];
          tmp = +num[1];
        } else if (1 === num.length) {
          tmp = +num[0];
          tmp2 = tmp;
        }
        num = tmp;
        num2 = tmp2;
      }
    }
  }
  if (!isNaN(+arg1)) {
    num2 = tmp3;
  }
  if (!isNaN(+arg2)) {
    num = tmp4;
  }
  if (!num2) {
    num2 = arg3;
  }
  if (!num2) {
    num2 = 0;
  }
  const items = [num2, ];
  if (!num) {
    num = arg3;
  }
  if (!num) {
    num = 0;
  }
  items[1] = num;
  return items;
}
function props2transform(transform) {
  let origin;
  let originX;
  let originY;
  let rotation;
  let scale;
  let scaleX;
  let scaleY;
  let skew;
  let skewX;
  let skewY;
  let translate;
  let translateX;
  let translateY;
  let x;
  let y;
  const tmp = transform;
  if (tmp) {
    ({ rotation, translate, translateX, translateY, origin, originX, originY, scale, scaleX, scaleY, skew, skewX, skewY, x, y } = transform);
    if (null == rotation) {
      if (null == translate) {
        if (null == translateX) {
          if (null == translateY) {
            if (null == origin) {
              if (null == originX) {
                if (null == originY) {
                  if (null == scale) {
                    if (null == scaleX) {
                      if (null == scaleY) {
                        if (null == skew) {
                          if (null == skewX) {
                            if (null == skewY) {
                              if (null == x) {
                                if (null == y) {
                                  return null;
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    const _Array = Array;
    let isArray = Array.isArray(x);
    if (!isArray) {
      const _Array2 = Array;
      isArray = Array.isArray(y);
    }
    if (isArray) {
      const _console = console;
      console.warn("Passing SvgLengthList to x or y attribute where SvgLength expected");
    }
    if (!translateX) {
      const _Array3 = Array;
      let first = x;
      if (Array.isArray(x)) {
        first = x[0];
      }
      translateX = first;
    }
    if (!translateY) {
      const _Array4 = Array;
      let first1 = y;
      if (Array.isArray(y)) {
        first1 = y[0];
      }
      translateY = first1;
    }
    const tmp7Result = universal2axis(translate, translateX, translateY);
    const tmp7Result4 = universal2axis(origin, originX, originY);
    let num4 = 0;
    const tmp7Result5 = universal2axis(scale, scaleX, scaleY, 1);
    const tmp7Result6 = universal2axis(skew, skewX, skewY);
    if (null != rotation) {
      num4 = +rotation || 0;
    }
    const point = { rotation: num4, originX: null, originY: null, scaleX: null, scaleY: null, skewX: null, skewY: null, x: null, y: null };
    [obj.originX, obj.originY] = tmp7Result4;
    [obj.scaleX, obj.scaleY] = tmp7Result5;
    [obj.skewX, obj.skewY] = tmp7Result6;
    [obj.x, obj.y] = tmp7Result;
    return point;
  } else {
    return null;
  }
}
function transformToMatrix(arg0, transform) {
  if (!arg0) {
    if (!transform) {
      return null;
    }
  }
  const obj = _mod8112;
  obj.reset();
  if (arg0) {
    appendTransformProps(arg0);
  }
  if (transform) {
    const _Array = Array;
    if (Array.isArray(transform)) {
      if (typeof transform[0] === "number") {
        const tmp2Result = _mod8112;
        tmp2Result.append(transform[0], transform[1], transform[2], transform[3], transform[4], transform[5]);
      } else {
        const tmp20 = stringifyTransformArrayProps(transform);
        const tmp2Result6 = _mod8113;
        const parsed = tmp2Result6.parse(tmp20);
        const tmp2Result7 = _mod8112;
        tmp2Result7.append(parsed[0], parsed[3], parsed[1], parsed[4], parsed[2], parsed[5]);
      }
    } else if (typeof transform === "string") {
      try {
        const tmp2Result8 = _mod8113;
        const parsed1 = tmp2Result8.parse(transform);
        const tmp2Result9 = _mod8112;
        tmp2Result9.append(parsed1[0], parsed1[3], parsed1[1], parsed1[4], parsed1[2], parsed1[5]);
      } catch (tmp13) {
        const _console = console;
        console.error(tmp13);
      }
    } else {
      const tmp18 = props2transform(transform);
      if (tmp18) {
        appendTransformProps(tmp18);
      }
    }
  }
  const tmp2Result10 = _mod8112;
  return tmp2Result10.toArray();
}
function stringifyTransformArrayProps(arr) {
  let str = "";
  if (arr) {
    const mapped = arr.map((item) => {
      let obj;
      let tmp2;
      [tmp2, obj] = Object.entries(item)[0];
      _slicedToArray(Object.entries(item)[0], 2);
      if ("translateX" === tmp2) {
        const _HermesInternal9 = HermesInternal;
        return "translate(" + obj + ", 0)";
      } else if ("translateY" === tmp2) {
        const _HermesInternal8 = HermesInternal;
        return "translate(0, " + obj + ")";
      } else if ("rotate" === tmp2) {
        if (typeof getAngleValueInDeg === "function") {
          let result;
          if (obj.endsWith("rad")) {
            const _parseFloat6 = parseFloat;
            const _Math3 = Math;
            result = parseFloat(obj) * (180 / Math.PI);
          } else if (obj.endsWith("deg")) {
            const _parseFloat5 = parseFloat;
            result = parseFloat(obj);
          }
          const _HermesInternal7 = HermesInternal;
          return "rotate(" + result + ")";
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if ("scale" === tmp2) {
        const _HermesInternal6 = HermesInternal;
        return "scale(" + obj + ")";
      } else if ("scaleX" === tmp2) {
        const _HermesInternal5 = HermesInternal;
        return "scale(" + obj + ", 1)";
      } else if ("scaleY" === tmp2) {
        const _HermesInternal4 = HermesInternal;
        return "scale(1, " + obj + ")";
      } else if ("skewX" === tmp2) {
        if (typeof getAngleValueInDeg === "function") {
          let result1;
          if (obj.endsWith("rad")) {
            const _parseFloat4 = parseFloat;
            const _Math2 = Math;
            result1 = parseFloat(obj) * (180 / Math.PI);
          } else if (obj.endsWith("deg")) {
            const _parseFloat3 = parseFloat;
            result1 = parseFloat(obj);
          }
          const _HermesInternal3 = HermesInternal;
          return "skewX(" + result1 + ")";
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if ("skewY" === tmp2) {
        if (typeof getAngleValueInDeg === "function") {
          let result2;
          if (obj.endsWith("rad")) {
            const _parseFloat2 = parseFloat;
            const _Math = Math;
            result2 = parseFloat(obj) * (180 / Math.PI);
          } else if (obj.endsWith("deg")) {
            const _parseFloat = parseFloat;
            result2 = parseFloat(obj);
          }
          const _HermesInternal2 = HermesInternal;
          return "skewY(" + result2 + ")";
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      } else if ("matrix" === tmp2) {
        const _HermesInternal = HermesInternal;
        return "matrix(" + obj.join(", ") + ")";
      } else {
        return "";
      }
    });
    str = mapped.join(" ");
  }
  return str;
}
function getAngleValueInDeg(arg0) {

}

export default function extractTransform(transform) {
  if (Array.isArray(transform)) {
    if (typeof transform[0] === "number") {
      return transform;
    }
  }
  if (typeof transform === "string") {
    try {
      const obj = _mod8113;
      const parsed = obj.parse(transform);
      const items = [, , , , , ];
      [arr[0], arr[2], arr[4], arr[1], arr[3], arr[5]] = parsed;
      return items;
    } catch (tmp5) {
      const _console = console;
      console.error(tmp5);
      return _mod8112.identity;
    }
  } else {
    transform = undefined;
    const tmp11 = props2transform(transform);
    const tmp9 = transformToMatrix;
    if (transform != null) {
      transform = transform.transform;
    }
    return tmp9(tmp11, transform);
  }
};
export { props2transform };
export { transformToMatrix };
export function extractTransformSvgView(transform) {
  if (typeof transform.transform === "string") {
    const obj = _mod8114;
    transform = obj.parse(transform.transform);
  } else {
    transform = transform.transform;
  }
  return transform;
}
export { stringifyTransformArrayProps };
