// Module ID: 14941
// Function ID: 14942
// Name: ConjureAppChannelHeaderOverlayStore
// Dependencies: [19, 572, 2]
// Exports: clearConjureHeaderOverlay, getConjureHeaderInsets, getConjureHeaderOverlay, isFloatingHeaderOverlayMode, parseHeaderOverlayMode, parseHeaderOverlayTone, resolveHeaderOverlaySurface, resolveNativeHeaderColor, sanitizeHeaderBackgroundColor, setConjureHeaderInsets, setConjureHeaderOverlay, useConjureHeaderOverlay

// Module 14941 (ConjureAppChannelHeaderOverlayStore)
import react from "react" /* 19 */;
import Dispatcher from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

let frameId;

function parseLinearGradient(arr) {
  function splitTopLevelCommas(arr) {
    const items = [];
    let num = 0;
    let num2 = 0;
    let num3 = 0;
    let num4 = 0;
    if (0 < arr.length) {
      do {
        let sum;
        let sum1;
        let tmp = arr[num];
        if ("(" === tmp) {
          sum = num3 + 1;
          sum1 = num2;
        } else if (")" === tmp) {
          sum = num3 - 1;
          sum1 = num2;
        } else {
          let tmp5 = "," === tmp && 0 === num3;
          sum1 = num2;
          sum = num3;
          if (tmp5) {
            let push = items.push;
            let str = arr.slice(num2, num);
            arr = push(str.trim());
            sum1 = num + 1;
            sum = num3;
          }
        }
        num = num + 1;
        num2 = sum1;
        num3 = sum;
        num4 = sum1;
      } while (num < arr.length);
    }
    const push2 = items.push;
    const str2 = arr.slice(num4);
    push2(str2.trim());
    return items.filter((item) => "" !== item);
  }
  if (arr.length <= 280) {
    if (re4.test(arr)) {
      let str = "(";
      const index = arr.indexOf("(");
      let num = -1;
      if (-1 !== index) {
        if (arr.endsWith(")")) {
          let num2 = 1;
          let num3 = 0;
          arr = splitTopLevelCommas(arr.slice(index + 1, -1));
          let num4 = 2;
          if (arr.length < 2) {
            return null;
          } else {
            let num5;
            let num6;
            const str13 = arr[0];
            const str14 = str13.toLowerCase();
            const replaced = str14.replace(/\s+/g, " ");
            const obj4 = /^([+-]?[0-9.]+)deg$/;
            const match = obj4.exec(replaced);
            if (null != match) {
              let tmp2 = globalThis;
              const _Number = Number;
              const NumberResult = Number(match[1]);
              const _Number2 = Number;
              if (Number.isFinite(NumberResult)) {
                num5 = (NumberResult % 360 + 360) % 360;
                num6 = 1;
              } else {
                return null;
              }
            } else {
              num5 = 180;
              num6 = 0;
              if (replaced in closure_5) {
                num5 = closure_5[replaced];
                num6 = 1;
              }
            }
            const substr = arr.slice(num6);
            if (substr.length >= 2) {
              if (substr.length <= 6) {
                let items = [];
                const items1 = [];
                let flag = false;
                const iter = substr[Symbol.iterator]();
                let tmp4 = substr;
                const nextResult = iter.next();
                while (iter !== undefined) {
                  let str2;
                  let arr3 = nextResult;
                  let obj = /\s+([0-9.]+%(?:\s+[0-9.]+%)?)$/;
                  let match1 = obj.exec(nextResult);
                  let tmp8 = match1;
                  if (null != match1) {
                    str2 = arr3.slice(0, tmp8.index);
                  } else {
                    str2 = nextResult;
                  }
                  let trimmed = str2.trim();
                  let str3 = "";
                  if (null != tmp8) {
                    let _HermesInternal = HermesInternal;
                    str3 = " " + tmp8[1];
                  }
                  let tmp14 = str3;
                  if (!re1.test(trimmed)) {
                    if (!re3.test(trimmed)) {
                      iter.return();
                      return null;
                    }
                  }
                  let tmp22 = parseRgbChannels(trimmed);
                  let tmp23 = tmp22;
                  if (null != tmp22) {
                    if (tmp23[3] < c10) {
                      flag = true;
                      let _Math = Math;
                      let bound = Math.max(c9, tmp23[3]);
                      let _Math2 = Math;
                      let rounded = Math.round(tmp23[0]);
                      let _Math3 = Math;
                      let _Math4 = Math;
                      let rounded1 = Math.round(tmp23[1]);
                      let _Number3 = Number;
                      let rounded2 = Math.round(tmp23[2]);
                      let _HermesInternal3 = HermesInternal;
                      let str4 = "rgba(";
                      let str5 = ", ";
                      let str6 = ", ";
                      let str7 = ", ";
                      let str8 = ")";
                      let combined = "rgba(" + rounded + ", " + rounded1 + ", " + rounded2 + ", " + Number(bound.toFixed(3)) + ")";
                      let arr2 = items.push(combined);
                      let _HermesInternal4 = HermesInternal;
                      let arr4 = items1.push("" + combined + tmp14);
                      continue;
                    }
                  }
                  let arr5 = items.push(trimmed);
                  let _HermesInternal2 = HermesInternal;
                  let arr9 = items1.push("" + trimmed + tmp14);
                }
                const _HermesInternal5 = HermesInternal;
                const obj2 = { css: "linear-gradient(" + num5 + "deg, " + items1.join(", ") + ")", colors: items, hasTranslucentStop: flag };
                return obj2;
              }
            }
            return null;
          }
        }
      }
      return null;
    }
  }
  return null;
}
function parseRgbChannels(trimmed) {
  if (trimmed.startsWith("#")) {
    let num21 = 1;
    const substr = trimmed.slice(1);
    if (3 !== substr.length) {
      let tmp18;
      if (4 !== substr.length) {
        if (6 === substr.length) {
          const _parseInt = parseInt;
          const items = [parseInt(substr.slice(0, 2), 16), , , ];
          const _parseInt2 = parseInt;
          items[1] = parseInt(substr.slice(2, 4), 16);
          const _parseInt3 = parseInt;
          items[2] = parseInt(substr.slice(4, 6), 16);
          let result = num21;
          if (8 === substr.length) {
            const _parseInt4 = parseInt;
            result = parseInt(substr.slice(6, 8), 16) / 255;
          }
          items[3] = result;
          tmp18 = items;
        } else {
          tmp18 = null;
        }
      }
      return tmp18;
    }
    const _parseInt5 = parseInt;
    const items1 = [parseInt(substr[0] + substr[0], 16), , , ];
    const _parseInt6 = parseInt;
    items1[1] = parseInt(substr[1] + substr[1], 16);
    const _parseInt7 = parseInt;
    items1[2] = parseInt(substr[2] + substr[2], 16);
    if (4 === substr.length) {
      const _parseInt8 = parseInt;
      num21 = parseInt(substr[3] + substr[3], 16) / 255;
    }
    items1[3] = num21;
    tmp18 = items1;
  } else {
    const obj = /^rgba?\(\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)\s*[,\s]\s*([0-9.]+)(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i;
    const match = obj.exec(trimmed);
    if (null != match) {
      const _Number5 = Number;
      const NumberResult = Number(match[1]);
      const _Number6 = Number;
      const NumberResult1 = Number(match[2]);
      const _Number7 = Number;
      const NumberResult2 = Number(match[3]);
      let num17 = 1;
      if (null != match[4]) {
        let result1;
        const _Number8 = Number;
        if (match[4].endsWith("%")) {
          result1 = _Number8(arr3.slice(0, -1)) / 100;
        } else {
          result1 = _Number8(arr3);
        }
        num17 = result1;
      }
      const items2 = [NumberResult, NumberResult1, NumberResult2, num17];
      const _Number9 = Number;
      let tmp17 = null;
      if (items2.every(Number.isFinite)) {
        const items3 = [NumberResult, NumberResult1, NumberResult2, num17];
        tmp17 = items3;
      }
      return tmp17;
    } else {
      const obj2 = /^hsla?\(\s*([0-9.+-]+)(?:deg)?\s*[,\s]\s*([0-9.]+)%\s*[,\s]\s*([0-9.]+)%(?:\s*[,/]\s*([0-9.]+%?))?\s*\)$/i;
      const match1 = obj2.exec(trimmed);
      if (null != match1) {
        const _Number = Number;
        const _Math = Math;
        const _Math2 = Math;
        const _Number2 = Number;
        const result2 = Number(match1[1]) % 360;
        const _Math3 = Math;
        const _Math4 = Math;
        const _Number3 = Number;
        const bound = Math.min(1, Math.max(0, Number(match1[2]) / 100));
        const bound1 = Math.min(1, Math.max(0, Number(match1[3]) / 100));
        let num5 = 1;
        if (null != match1[4]) {
          let result3;
          const _Number4 = Number;
          if (match1[4].endsWith("%")) {
            result3 = _Number4(arr.slice(0, -1)) / 100;
          } else {
            result3 = _Number4(arr);
          }
          num5 = result3;
        }
        const result4 = (result2 + 360) % 360;
        const _Math5 = Math;
        const result5 = (1 - Math.abs(2 * bound1 - 1)) * bound;
        const _Math6 = Math;
        const result6 = result5 * (1 - Math.abs(result4 / 60 % 2 - 1));
        const diff = bound1 - result5 / 2;
        let num9 = 0;
        let num10 = result6;
        let num11 = result5;
        if (result4 >= 60) {
          num9 = 0;
          num10 = result5;
          num11 = result6;
          if (result4 >= 120) {
            num9 = result6;
            num10 = result5;
            num11 = 0;
            if (result4 >= 180) {
              num9 = result5;
              num10 = result6;
              num11 = 0;
              if (result4 >= 240) {
                num9 = result6;
                num10 = 0;
                num11 = result5;
                if (result4 < 300) {
                  num9 = result5;
                  num10 = 0;
                  num11 = result6;
                }
              }
            }
          }
        }
        const items4 = [255 * (num11 + diff), 255 * (num10 + diff), 255 * (num9 + diff), num5];
        return items4;
      } else {
        return null;
      }
    }
  }
}
function colorLightnessScore(transparent) {
  const tmp = parseRgbChannels(transparent);
  if (null != tmp) {
    const items = [, , ];
    [arr[0], arr[1], arr[2]] = tmp;
    const mapped = items.map((item) => {
      let result;
      const bound = Math.min(1, Math.max(0, item / 255));
      if (bound <= 0.03928) {
        result = bound / 12.92;
      } else {
        result = ((bound + 0.055) / 1.055) ** 2.4;
      }
      return result;
    });
    return 0.2126 * mapped[0] + 0.7152 * mapped[1] + 0.0722 * mapped[2];
  } else {
    const obj = /^ok(?:lch|lab)\(\s*([0-9.]+)(%?)/i;
    const match = obj.exec(transparent);
    if (null != match) {
      const _Number3 = Number;
      const NumberResult = Number(match[1]);
      const _Number4 = Number;
      let tmp7 = null;
      if (Number.isFinite(NumberResult)) {
        let result = NumberResult;
        const _Math3 = Math;
        const _Math4 = Math;
        if ("%" === match[2]) {
          result = NumberResult / 100;
        }
        tmp7 = min(1, max(0, result)) ** 3;
      }
      return tmp7;
    } else {
      const obj2 = /^(?:lab|lch)\(\s*([0-9.]+)%?/i;
      const match1 = obj2.exec(transparent);
      if (null != match1) {
        const _Number = Number;
        const NumberResult1 = Number(match1[1]);
        const _Number2 = Number;
        let tmp4 = null;
        if (Number.isFinite(NumberResult1)) {
          const _Math = Math;
          const _Math2 = Math;
          tmp4 = (Math.min(100, Math.max(0, NumberResult1)) / 100) ** 2.4;
        }
        return tmp4;
      } else {
        return null;
      }
    }
  }
}
function resolveHeaderOverlayTheme(transparent, arg1) {
  if (null == transparent) {
    let str12;
    if ("light" === arg1) {
      str12 = arg1;
    } else {
      str12 = "dark";
    }
    return str12;
  } else if ("transparent" === transparent) {
    let tmp8;
    if ("light" === arg1) {
      tmp8 = arg1;
    }
    return tmp8;
  } else {
    const formatted = transparent.toLowerCase();
    if (formatted.startsWith("linear-gradient(")) {
      const tmp5 = parseLinearGradient(transparent);
      if (null == tmp5) {
        let tmp7;
        if ("light" === arg1) {
          tmp7 = arg1;
        }
        return tmp7;
      } else {
        let str4;
        const colors = tmp5.colors;
        const mapped = colors.map((item) => colorLightnessScore(item));
        const found = mapped.filter((item) => null != item);
        if (0 === found.length) {
          let tmp6;
          if ("light" === arg1) {
            tmp6 = arg1;
          }
          str4 = tmp6;
        } else {
          str4 = "dark";
          if (found.reduce((acc, item) => acc + item, 0) / found.length > 0.36) {
            str4 = "light";
          }
        }
        return str4;
      }
    } else {
      let str;
      const tmp2 = colorLightnessScore(transparent);
      if (null == tmp2) {
        let tmp3;
        if ("light" === arg1) {
          tmp3 = arg1;
        }
        str = tmp3;
      } else {
        str = "dark";
        if (tmp2 > 0.36) {
          str = "light";
        }
      }
      return str;
    }
  }
}
function subscribe(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return () => set.delete(closure_0);
}
function getVersion() {
  return closure_15;
}
function notify() {
  closure_15 = closure_15 + 1;
  for (const item10008 of set) {
    let item10008Result = item10008();
    continue;
  }
}
const re1 = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const re2 = /^(?:rgba?|hsla?)\([0-9a-zA-Z.,%\s/+-]+\)$/i;
const re3 = /^(?:rgba?|hsla?|oklch|oklab|lab|lch)\([0-9a-zA-Z.,%\s/+-]+\)$/;
const re4 = /^linear-gradient\([0-9a-zA-Z#.,%\s/+()-]+\)$/i;
let closure_5 = { "to top": 0, "to top right": 45, "to right top": 45, "to right": 90, "to bottom right": 135, "to right bottom": 135, "to bottom": 180, "to bottom left": 225, "to left bottom": 225, "to left": 270, "to top left": 315, "to left top": 315 };
let c9 = 0.55;
let c10 = 0.98;
const map = new Map();
const map1 = new Map();
const set = new Set();
let closure_15 = 0;
const subscription = Dispatcher.subscribe("FRAME_STOP", (frameId) => {
  frameId = frameId.frameId;
  map1.delete(frameId);
  if (map.delete(frameId)) {
    notify();
  }
});
let result = size.fileFinishedImporting("modules/conjure/app_channel/ConjureAppChannelHeaderOverlayStore.tsx");

export function parseHeaderOverlayMode(arg0) {
  let str = "default";
  if ("overlay" === arg0) {
    str = "overlay";
  }
  return str;
}
export function isFloatingHeaderOverlayMode(arg0) {
  return "overlay" === arg0;
}
export function sanitizeHeaderBackgroundColor(arr) {
  if (typeof arr !== "string") {
    return null;
  } else {
    const str3 = arr.trim();
    if ("" === str3) {
      return null;
    } else {
      const formatted = str3.toLowerCase();
      let str = "transparent";
      if ("transparent" !== formatted) {
        if (str3.length > 96) {
          let tmp4 = null;
          if (formatted.startsWith("linear-gradient(")) {
            tmp4 = null;
          }
          str = tmp4;
        }
        tmp4 = str3;
      }
      return str;
    }
  }
}
export function parseHeaderOverlayTone(arg0) {
  let str;
  if ("light" === arg0) {
    str = arg0;
  } else {
    str = "auto";
  }
  return str;
}
export { resolveHeaderOverlayTheme };
export function resolveHeaderOverlaySurface(backgroundColor, arg1) {
  let rounded;
  let rounded1;
  let rounded2;
  if (null == backgroundColor) {
    const obj2 = { surface: "pill", backgroundColor: null, gradient: null, theme: resolveHeaderOverlayTheme(null, arg1) };
    return obj2;
  } else if ("transparent" === backgroundColor) {
    const obj3 = { surface: "transparent", backgroundColor: null, gradient: null, theme: resolveHeaderOverlayTheme("transparent", arg1) };
    return obj3;
  } else {
    const formatted = backgroundColor.toLowerCase();
    if (formatted.startsWith("linear-gradient(")) {
      let obj5;
      const tmp13 = parseLinearGradient(backgroundColor);
      if (null == tmp13) {
        obj5 = { surface: "pill", backgroundColor: null, gradient: null, theme: resolveHeaderOverlayTheme(null, arg1) };
        const obj4 = { surface: "pill", backgroundColor: null, gradient: null, theme: resolveHeaderOverlayTheme(null, arg1) };
      } else {
        let str7 = "solid";
        if (tmp13.hasTranslucentStop) {
          str7 = "tinted-glass";
        }
        obj5 = { surface: str7, backgroundColor: tmp13.css, gradient: tmp13, theme: resolveHeaderOverlayTheme(backgroundColor, arg1) };
      }
      return obj5;
    } else {
      const tmp2 = parseRgbChannels(backgroundColor);
      if (null != tmp2) {
        if (tmp2[3] < c10) {
          const _Math = Math;
          const bound = Math.max(c9, tmp2[3]);
          const _Math2 = Math;
          const obj6 = { surface: "tinted-glass", backgroundColor: "rgba(" + rounded + ", " + rounded1 + ", " + rounded2 + ", " + Number(bound.toFixed(3)) + ")", gradient: null, theme: resolveHeaderOverlayTheme(backgroundColor, arg1) };
          rounded = Math.round(tmp2[0]);
          const _Math3 = Math;
          const _Math4 = Math;
          rounded1 = Math.round(tmp2[1]);
          const _Number = Number;
          rounded2 = Math.round(tmp2[2]);
          const _HermesInternal = HermesInternal;
          return obj6;
        }
      }
      const obj = { surface: "solid", backgroundColor, gradient: null, theme: resolveHeaderOverlayTheme(backgroundColor, arg1) };
      return obj;
    }
  }
}
export function resolveNativeHeaderColor(gradient) {
  if (null == gradient) {
    return null;
  } else {
    let backgroundColor;
    if (null != gradient.gradient) {
      let first = gradient.gradient.colors[0];
      if (first == null) {
        first = null;
      }
      backgroundColor = first;
    } else {
      backgroundColor = gradient.backgroundColor;
    }
    let tmp2 = null;
    if (null != backgroundColor) {
      let tmp5;
      if (re1.test(backgroundColor)) {
        tmp5 = backgroundColor;
      } else {
        tmp5 = null;
      }
      tmp2 = tmp5;
    }
    return tmp2;
  }
}
export function setConjureHeaderInsets(arg0, arg1) {
  const result = map1.set(arg0, arg1);
}
export function getConjureHeaderInsets(arg0) {
  let value = map1.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
}
export function setConjureHeaderOverlay(arg0, mode) {
  const value = map.get(arg0);
  const obj = map;
  const tmp2 = null != value && value.mode === mode.mode && value.backgroundColor === mode.backgroundColor && value.tone === mode.tone;
  if (!tmp2) {
    const result = obj.set(arg0, mode);
    notify();
  }
}
export function clearConjureHeaderOverlay(arg0) {
  map1.delete(arg0);
  if (map.delete(arg0)) {
    notify();
  }
}
export function getConjureHeaderOverlay(arg0) {
  let tmp = null;
  if (null != arg0) {
    let value = map.get(arg0);
    if (value == null) {
      value = null;
    }
    tmp = value;
  }
  return tmp;
}
export function useConjureHeaderOverlay(arg0) {
  const syncExternalStore = react.useSyncExternalStore(subscribe, getVersion);
  let tmp2 = null;
  if (null != arg0) {
    let value = map.get(arg0);
    if (value == null) {
      value = null;
    }
    tmp2 = value;
  }
  return tmp2;
}
