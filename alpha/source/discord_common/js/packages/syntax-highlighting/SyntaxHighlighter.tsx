// Module ID: 8568
// Function ID: 8569
// Name: SyntaxHighlighter
// Dependencies: [5, 2]
// Exports: segment

// Module 8568 (SyntaxHighlighter)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let c2, c3, textDecoder, textEncoder;

function encode(arg0) {
  if (textEncoder == null) {
    const _TextEncoder = TextEncoder;
    const self = this;
    const self2 = this;
    textEncoder = new TextEncoder();
  }
  return textEncoder.encode(arg0);
}
let items = ["comment", "string", "string.escape", "number", "keyword", "operator", "punctuation", "function", "function.call", "type", "constant", "parameter", "property", "tag", "attribute", "macro", "meta", "namespace", "builtin", "error"];
let closure_4 = ["unknown-language", "too-large", "invalid-utf8"];
class SyntaxHighlighter {
  constructor(exports) {
    const obj = Object.create(new.target.prototype);
    obj.exports = exports;
    return obj;
  }
  static load(arg0) {
    let closure_0 = arg0;
    return (async function(arg0, value) {
      if (c3 === 2) {
        c3 = 3;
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
          let instance;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_1 = tmp4;
              closure_0 = tmp;
              instance = undefined;
              const WebAssembly2 = globalThis.WebAssembly;
              const tmp15 = closure_0 instanceof globalThis.WebAssembly.Module;
              const instantiateResult = globalThis.WebAssembly.instantiate(closure_0);
              if (tmp15) {
                c2 = 2;
                c3 = 1;
                const obj4 = { value: instantiateResult, done: false };
                return obj4;
              } else {
                c2 = 1;
                c3 = 1;
                const obj5 = { value: instantiateResult, done: false };
                return obj5;
              }
            }
          } else {
            if (1 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj6 = { value, done: true };
                return obj6;
              } else {
                instance = value.instance;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else {
              instance = value;
              if (arg0 === 2) {
                c3 = 3;
                const obj = { value, done: true };
                return obj;
              }
            }
            const self = this;
            c3 = 3;
            const obj7 = { value: new SyntaxHighlighter(instance.exports), done: true };
            return obj7;
          }
        } catch (tmp9) {
          c3 = 3;
          throw tmp9;
        }
      }
    })();
  }
  loadGrammar(arg0) {
    const self = this;
    let uint8Array = arg0;
    if (!(arg0 instanceof Uint8Array)) {
      const _Uint8Array = Uint8Array;
      const self2 = this;
      const self3 = this;
      uint8Array = new Uint8Array(arg0);
    }
    const callResult = self.call(uint8Array, (arg0, arg1) => {
      const _exports = self.exports;
      return _exports.hl_load_grammar(arg0, arg1);
    });
    if (4 === callResult) {
      const _Error4 = Error;
      const self10 = this;
      const self11 = this;
      const error = new Error("syntax-highlighting: invalid grammar");
      throw error;
    } else if (3 === callResult) {
      const _Error3 = Error;
      const self8 = this;
      const self9 = this;
      const error1 = new Error("syntax-highlighting: invalid UTF-8");
      throw error1;
    } else if (5 === callResult) {
      const _Error2 = Error;
      const self6 = this;
      const self7 = this;
      const error2 = new Error("syntax-highlighting: too many grammars");
      throw error2;
    } else if (0 !== callResult) {
      const _Error = Error;
      const _HermesInternal = HermesInternal;
      const self4 = this;
      const self5 = this;
      const error3 = new Error("syntax-highlighting: unknown status " + callResult);
      throw error3;
    }
  }
  setLoadable(arg0) {
    const self = this;
    items = [...arg0];
    const joined = items.join("\n");
    if (textEncoder == null) {
      const _TextEncoder = TextEncoder;
      const self2 = this;
      const self3 = this;
      textEncoder = new TextEncoder();
    }
    const callResult = self.call(textEncoder.encode(joined), (arg0, arg1) => {
      const _exports = self.exports;
      return _exports.hl_set_loadable(arg0, arg1);
    });
    if (4 === callResult) {
      const _Error4 = Error;
      const self10 = this;
      const self11 = this;
      const error = new Error("syntax-highlighting: invalid grammar");
      throw error;
    } else if (3 === callResult) {
      const _Error3 = Error;
      const self8 = this;
      const self9 = this;
      const error1 = new Error("syntax-highlighting: invalid UTF-8");
      throw error1;
    } else if (5 === callResult) {
      const _Error2 = Error;
      const self6 = this;
      const self7 = this;
      const error2 = new Error("syntax-highlighting: too many grammars");
      throw error2;
    } else if (0 !== callResult) {
      const _Error = Error;
      const _HermesInternal = HermesInternal;
      const self4 = this;
      const self5 = this;
      const error3 = new Error("syntax-highlighting: unknown status " + callResult);
      throw error3;
    }
  }
  call(arg0, fn) {
    const _exports = this.exports;
    const hl_allocResult = _exports.hl_alloc(arg0.length);
    try {
      const _Uint8Array = Uint8Array;
      const self = this;
      const self2 = this;
      const uint8Array = new Uint8Array(_exports.memory.buffer, hl_allocResult, arg0.length);
      const result = uint8Array.set(arg0);
      const tmp7 = fn(hl_allocResult, arg0.length);
      _exports.hl_free(hl_allocResult, arg0.length);
      return tmp7;
    } catch (tmp9) {
      _exports.hl_free(hl_allocResult, arg0.length);
      throw tmp9;
    }
  }
  highlight(arg0, arg1) {
    function decodeResult(dataView, hl_highlightResult) {
      let obj4;
      let uint324;
      const uint32 = dataView.getUint32(hl_highlightResult, true);
      if (0 !== uint32) {
        if (null == closure_1_4[uint32 - 1]) {
          const _Error2 = Error;
          const _HermesInternal2 = HermesInternal;
          const self9 = this;
          const self10 = this;
          const error = new Error("syntax-highlighting: unknown status " + uint32);
          throw error;
        } else {
          return { status: closure_1_4[uint32 - 1] };
        }
      } else {
        let num2;
        const uint321 = dataView.getUint32(hl_highlightResult + 4, true);
        const _Array2 = Array;
        const self11 = this;
        const self12 = this;
        const array = new Array(uint321);
        let num13 = 0;
        if (0 < uint321) {
          const sum = 6 + 3 * num13;
          const result = 4 * (sum + 2);
          const tmp5 = items[dataView.getUint32(dataView, hl_highlightResult + result, true)];
          while (null != tmp5) {
            let obj3 = { start: dataView.getUint32(hl_highlightResult + 4 * sum, true), end: dataView.getUint32(hl_highlightResult + 4 * (sum + 1), true), className: tmp5 };
            array[num13] = obj3;
            num13 = num13 + 1;
          }
          const _Error = Error;
          const _HermesInternal = HermesInternal;
          const self7 = this;
          const self8 = this;
          const error1 = new Error("syntax-highlighting: unknown class " + dataView.getUint32(hl_highlightResult + result, true));
          throw error1;
        }
        const uint322 = dataView.getUint32(hl_highlightResult + 20, true);
        const _Array = Array;
        const self = this;
        const self2 = this;
        const array2 = new Array(uint322);
        let sum1 = 6 + 3 * uint321;
        for (let num2 = 0; num2 < uint322; num2 = num2 + 1) {
          let uint323 = dataView.getUint32(hl_highlightResult + 4 * sum1, true);
          let _Uint8Array = Uint8Array;
          let self3 = this;
          let self4 = this;
          let uint8Array = new Uint8Array(dataView.buffer, hl_highlightResult + 4 * (sum1 + 1), uint323);
          if (textDecoder == null) {
            let _TextDecoder = TextDecoder;
            let self5 = this;
            let self6 = this;
            textDecoder = new TextDecoder();
          }
          array2[num2] = textDecoder.decode(uint8Array);
          let _Math = Math;
          sum1 = sum1 + (1 + Math.ceil(uint323 / 4));
        }
        const obj = { status: "ok", spans: array, stats: obj4, missing: array2 };
        obj4 = { bytes: dataView.getUint32(hl_highlightResult + 8, true), ops: uint324 + 4294967296 * dataView.getUint32(hl_highlightResult + 16, true) };
        uint324 = dataView.getUint32(hl_highlightResult + 12, true);
        return obj;
      }
    }
    const _exports = this.exports;
    const arr = encode(arg0);
    const arr2 = encode(arg1);
    const hl_allocResult = _exports.hl_alloc(arr.length);
    try {
      const hl_allocResult1 = _exports.hl_alloc(arr2.length);
      let _Uint8Array = Uint8Array;
      let self = this;
      let self2 = this;
      let tmp5 = hl_allocResult;
      let uint8Array = new Uint8Array(_exports.memory.buffer, hl_allocResult, arr.length);
      let result = uint8Array.set(arr);
      const _Uint8Array2 = Uint8Array;
      let self3 = this;
      let self4 = this;
      const uint8Array1 = new Uint8Array(_exports.memory.buffer, hl_allocResult1, arr2.length);
      const result1 = uint8Array1.set(arr2);
      let tmp13 = hl_allocResult1;
      const hl_highlightResult = _exports.hl_highlight(hl_allocResult, arr.length, hl_allocResult1, arr2.length);
      _exports.hl_free(hl_allocResult, arr.length);
      let tmp16 = tmp;
      let tmp17 = null;
      if (null != hl_allocResult1) {
        _exports.hl_free(hl_allocResult1, arr2.length);
      }
      const _DataView = DataView;
      let self5 = this;
      let self6 = this;
      const dataView = new DataView(_exports.memory.buffer);
      let tmp21 = dataView;
      return decodeResult(dataView, hl_highlightResult);
    } catch (tmp22) {
      _exports.hl_free(hl_allocResult, arr.length);
      if (null != tmp) {
        _exports.hl_free(tmp, arr2.length);
      }
      throw tmp22;
    }
  }
}
const prototype = SyntaxHighlighter.prototype;
let result = size.fileFinishedImporting("../discord_common/js/packages/syntax-highlighting/SyntaxHighlighter.tsx");

export const CLASS_NAMES = items;
export const CLASS_COLORS = { comment: "comment", string: "string", "string.escape": "escape", number: "number", keyword: "keyword", operator: "operator", punctuation: null, function: "title", "function.call": "title", type: "title", constant: null, parameter: null, property: "title", tag: "title", attribute: "decorator", macro: "namespace", meta: "decorator", namespace: "namespace", builtin: "builtin", error: "error" };
export { SyntaxHighlighter };
export function segment(text, toHighlightRunsResult) {
  items = [];
  let num = 0;
  const iter = toHighlightRunsResult[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (nextResult.start >= num) {
      if (tmp2.start > num) {
        let obj = { text: text.slice(num, tmp2.start), className: null };
        let push = items.push;
        let arr = push(obj);
      }
      let obj2 = { text: text.slice(tmp2.start, tmp2.end), className: tmp2.className };
      let push2 = items.push;
      let push2Result = push2(obj2);
      num = tmp2.end;
    }
    continue;
  }
  if (num < text.length) {
    const push3 = items.push;
    const obj3 = { text: text.slice(num), className: null };
    push3(obj3);
  }
  return items;
}
