// Module ID: 8567
// Function ID: 8568
// Name: MobileCodeHighlighter
// Dependencies: [5, 19, 17, 8568, 1244, 8569, 1150, 2125, 8570, 8572, 6850, 2]
// Exports: getLinearHighlightState, highlightMessageCodeBlocks, highlightMobileCode, highlightMobileCodeAsync, loadMobileGrammars, toHighlightRuns, useLinearHighlightLanguage, useMobileGrammarsLoaded

// Module 8567 (MobileCodeHighlighter)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import SyntaxHighlighter from "SyntaxHighlighter" /* 8568 */;
import syntaxHighlighter from "syntaxHighlighter" /* 8569 */;
import CodeBlockLanguageUtils from "CodeBlockLanguageUtils" /* 8570 */;
import LinearSyntaxHighlightingExperiment2 from "LinearSyntaxHighlightingExperiment" /* 8572 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c11, c2, c8, c9;

function runGrammarLoad() {
  return closure_1_16(...arguments);
}
function validateHighlightSpans(str, arg1) {
  if (Array.isArray(arg1)) {
    if (arg1.length % 3 === 0) {
      let num3 = 0;
      let num4 = 0;
      if (0 < arg1.length) {
        const _Number = Number;
        while (Number.isInteger(arg1[num3])) {
          let _Number2 = Number;
          if (!Number.isInteger(tmp2)) {
            break;
          } else {
            let _Number3 = Number;
            if (!Number.isInteger(tmp3)) {
              break;
            } else if (tmp < num4) {
              break;
            } else if (tmp2 <= tmp) {
              break;
            } else if (tmp2 > str.length) {
              break;
            } else if (tmp3 < 0) {
              break;
            } else if (tmp3 >= mapped.length) {
              break;
            } else {
              let charCodeAtResult = str.charCodeAt(tmp - 1);
              let charCodeAtResult1 = str.charCodeAt(tmp);
              let tmp6 = charCodeAtResult >= 55296 && charCodeAtResult <= 56319 && charCodeAtResult1 >= 56320 && charCodeAtResult1 <= 57343;
              if (tmp6) {
                break;
              } else {
                let charCodeAtResult2 = str.charCodeAt(tmp2 - 1);
                let charCodeAtResult3 = str.charCodeAt(tmp2);
                let tmp9 = charCodeAtResult2 >= 55296 && charCodeAtResult2 <= 56319 && charCodeAtResult3 >= 56320 && charCodeAtResult3 <= 57343;
                if (tmp9) {
                  break;
                } else {
                  num3 = num3 + 3;
                  num4 = tmp2;
                }
              }
            }
          }
        }
        return closure_7;
      }
      return arg1;
    }
  }
  return closure_7;
}
function reportFailure(language, arg1) {
  let error = arg1;
  const captureException = SentryUtilsDefault.captureException;
  SentryUtilsDefault;
  if (!(arg1 instanceof Error)) {
    const _Error = Error;
    const _String = String;
    const self = this;
    const self2 = this;
    error = new Error(String(arg1));
  }
  obj = { tags: { app_context: "mobile_syntax_highlighting" }, extra: { language } };
  captureException(error, obj);
}
function hasMobileGrammars() {
  obj = syntaxHighlighter;
  let hasCodeHighlighterResult = obj.hasCodeHighlighter();
  if (hasCodeHighlighterResult) {
    const tmpResult = syntaxHighlighter;
    hasCodeHighlighterResult = !tmpResult.needsGrammarPack();
  }
  return hasCodeHighlighterResult;
}
let obj = function _readGrammarPack() {
  let paths;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0;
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
        let tmp;
        let closure_1;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            tmp = undefined;
            closure_1 = undefined;
            c2 = 1;
            c3 = 1;
            const obj5 = { value: require("asyncRequire")(paths[6], paths.paths), done: false };
            return obj5;
          }
        } else if (1 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            tmp = value.default;
            const getOnDemandResourcePath2 = tmp.getOnDemandResourcePath;
            c2 = 2;
            c3 = 1;
            const obj7 = { value: getOnDemandResourcePath2(closure_129_0(closure_129_2[5]).GRAMMAR_PACK, closure_129_0(closure_129_2[5]).GRAMMAR_PACK_FILE), done: false };
            return obj7;
          }
        } else {
          let tmp5;
          if (2 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              closure_1 = value;
              tmp5 = null == closure_1;
              if (tmp5) {
                c2 = 4;
                c3 = 1;
                const obj9 = { value: tmp.fetchOnDemandResource(closure_129_0(closure_129_2[5]).GRAMMAR_PACK), done: false };
                return obj9;
              }
            }
          } else {
            if (3 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                const obj10 = { value, done: true };
                return obj10;
              } else {
                closure_1 = value;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else {
              tmp5 = value;
              if (arg0 === 2) {
                c3 = 3;
                obj = { value, done: true };
                return obj;
              }
            }
            let grammarPack = null != closure_1;
            if (grammarPack) {
              const obj3 = closure_129_0(closure_129_2[5]);
              grammarPack = obj3.loadGrammarPack(closure_1);
            }
            c3 = 3;
            const obj11 = { value: grammarPack, done: true };
            return obj11;
          }
          if (tmp5) {
            const getOnDemandResourcePath = tmp.getOnDemandResourcePath;
            c2 = 3;
            c3 = 1;
            const obj12 = { value: getOnDemandResourcePath(closure_129_0(closure_129_2[5]).GRAMMAR_PACK, closure_129_0(closure_129_2[5]).GRAMMAR_PACK_FILE), done: false };
            return obj12;
          }
        }
      } catch (tmp39) {
        c3 = 3;
        throw tmp39;
      }
    }
  });
  return obj(...arguments);
};
obj = function _runGrammarLoad() {
  obj = _asyncToGenerator(async (arg0, value) => {
    function readGrammarPack() {
      return closure_1_15(...arguments);
    }
    function retryGrammarsWhenActive() {
      let closure_0 = closure_5.addEventListener("change", (event) => {
        if ("active" === event) {
          closure_0.remove();
          c11 = null;
        }
      });
    }
    let closure_1 = tmp;
    value = false;
    await readGrammarPack();
    if (1 === c4) {
      let c3 = 0;
      closure_1 = closure_2;
      closure_129_13(closure_129_0(closure_129_2[5]).GRAMMAR_PACK, closure_1);
    } else if (arg0 === 1) {
      let c5 = 3;
      throw value;
    } else if (arg0 === 2) {
      c3 = 0;
      c5 = 3;
      obj = { value, done: true };
      return obj;
    } else {
      c3 = 0;
    }
    const tmp16 = value;
    if (tmp16) {
      const item = closure_129_10.forEach((fn) => fn());
    } else {
      retryGrammarsWhenActive();
    }
    return value;
  });
  return obj(...arguments);
};
function subscribeMobileGrammars(arg0) {
  let closure_0 = arg0;
  set.add(arg0);
  return () => {
    set.delete(closure_0);
  };
}
function shipsLinearGrammar(language) {
  if (hasMobileGrammars()) {
    const value = map.get(language);
    let flag2 = value;
    obj = map;
    if (null == value) {
      try {
        const obj2 = syntaxHighlighter;
        flag2 = null != obj2.highlightCode(language, "");
      } catch (tmp6) {
        reportFailure(language, tmp6);
        flag2 = false;
      }
      const result = obj.set(language, flag2);
    }
    return flag2;
  } else {
    return false;
  }
}
function finish(arg0, arg1) {
  let tmp3;
  if (null == arg1) {
    tmp3 = closure_7;
  } else {
    tmp3 = validateHighlightSpans(arg0, arg1);
  }
  return tmp3;
}
obj = function _highlightMobileCodeAsync() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj4;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c9 === 2) {
      c9 = 3;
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
      let c6;
      try {
        let closure_3;
        let closure_2;
        c9 = 2;
        if (0 === c8) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_5 = tmp;
            let closure_4 = tmp4;
            c6 = 1;
            closure_3 = finish;
            closure_2 = closure_1;
            c8 = 2;
            c9 = 1;
            const obj5 = { value: obj4.highlightCodeAsync(closure_0, closure_1), done: false };
            obj4 = require("syntaxHighlighter");
            return obj5;
          }
        } else if (1 === c8) {
          c6 = 0;
          closure_133_13(closure_0, closure_7);
          c9 = 3;
          const obj6 = { value: closure_133_7, done: true };
          return obj6;
        } else if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          c9 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c6 = 0;
          c9 = 3;
          obj = { value: closure_3(closure_2, value), done: true };
          return obj;
        }
      } catch (tmp19) {
        closure_7 = tmp19;
        if (0 === c6) {
          c9 = 3;
          throw tmp19;
        } else {
          c8 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
const useSyncExternalStore = react.useSyncExternalStore;
const AppState = react_native.AppState;
const CLASS_NAMES = SyntaxHighlighter.CLASS_NAMES;
const mapped = CLASS_NAMES.map((item) => SyntaxHighlighter.CLASS_COLORS[item]);
let closure_7 = [];
const re8 = /^\s*$/;
const map = new Map();
const set = new Set();
let closure_11 = null;
let result = size.fileFinishedImporting("modules/syntax_highlighting/native/MobileCodeHighlighter.tsx");

export const COLOR_BY_CLASS = mapped;
export { validateHighlightSpans };
export function toHighlightRuns(text, spans) {
  let num;
  const items = [];
  for (let num = 0; num < spans.length; num = num + 3) {
    let tmp2 = mapped[spans[num + 2]];
    if (null != tmp2) {
      let tmp4 = spans[num];
      let tmp5 = spans[num + 1];
      let atResult = items.at(-1);
      let className;
      if (atResult != null) {
        className = atResult.className;
      }
      if (className === tmp2) {
        if (re8.test(text.slice(atResult.end, tmp4))) {
          atResult.end = tmp5;
        }
      }
      obj = { start: tmp4, end: tmp5, className: tmp2 };
      let arr = items.push(obj);
    }
  }
  return items;
}
export { hasMobileGrammars };
export function getLinearHighlightState(enabled, mobileGrammarsLoaded) {
  let str = "off";
  const tmp = enabled;
  if (tmp) {
    let str2 = "loading";
    if (mobileGrammarsLoaded) {
      str2 = "on";
    }
    str = str2;
  }
  return str;
}
export function loadMobileGrammars() {
  let resolved;
  obj = syntaxHighlighter;
  let hasCodeHighlighterResult = obj.hasCodeHighlighter();
  if (hasCodeHighlighterResult) {
    const tmpResult = syntaxHighlighter;
    hasCodeHighlighterResult = !tmpResult.needsGrammarPack();
  }
  if (hasCodeHighlighterResult) {
    resolved = Promise.resolve(true);
  } else {
    const tmpResult2 = syntaxHighlighter;
    if (tmpResult2.hasCodeHighlighter()) {
      if (closure_11 == null) {
        closure_11 = runGrammarLoad();
      }
      resolved = closure_11;
    } else {
      resolved = Promise.resolve(false);
    }
  }
  return resolved;
}
export function useMobileGrammarsLoaded() {
  return useSyncExternalStore(subscribeMobileGrammars, hasMobileGrammars);
}
export function useLinearHighlightLanguage(syntax_highlighting_file_preview, atResult, fileContents) {
  let tmp;
  if (null != fileContents) {
    if ("" !== fileContents) {
      obj = syntaxHighlighter;
      if (obj.hasCodeHighlighter()) {
        const tmp2Result = CodeBlockLanguageUtils;
        const language = tmp2Result.resolveLanguage(atResult);
        let tmp6;
        const tmp2Result2 = LinearSyntaxHighlightingExperiment2;
        if (tmp2Result2.usesLinearHighlighter(language, { enabled: true })) {
          tmp6 = language;
        }
        tmp = tmp6;
      }
    }
  }
  const LinearSyntaxHighlightingExperiment = LinearSyntaxHighlightingExperiment2.LinearSyntaxHighlightingExperiment;
  let tmp7;
  const obj2 = { location: syntax_highlighting_file_preview };
  const obj3 = { autoTrackExposure: null != tmp };
  if (LinearSyntaxHighlightingExperiment.useConfig(obj2, obj3).enabled) {
    tmp7 = tmp;
  }
  return tmp7;
}
export { shipsLinearGrammar };
export function highlightMobileCode(linearHighlightLanguage, arg1) {
  _require = linearHighlightLanguage;
  let closure_1 = arg1;
  obj = require("LinearSyntaxHighlightingExperiment");
  let measureHighlightResult = obj.measureHighlight("v2", "message", () => {
    try {
      obj = enabled(closure_2_2[5]);
      const arr = closure_2_19(content2, obj.highlightCode(language, content2));
      let tmp7 = null;
      if (arr.length > 0) {
        tmp7 = arr;
      }
      return tmp7;
    } catch (tmp8) {
      closure_2_13(language, tmp8);
      return null;
    }
  });
  if (measureHighlightResult == null) {
    measureHighlightResult = closure_7;
  }
  return measureHighlightResult;
}
export function highlightMobileCodeAsync() {
  return obj(...arguments);
}
export function highlightMessageCodeBlocks(content) {
  let enabled;
  const tmp = enabled;
  let tmp2 = dependencyMap;
  obj = enabled(8569);
  if (obj.hasCodeHighlighter()) {
    let c1 = false;
    const tmpResult = tmp(6850);
    tmpResult.walkAst(content, (type) => {
      if ("codeBlock" === type.type) {
        if (typeof type.content === "string") {
          let lang;
          let language;
          if (typeof type.lang === "string") {
            lang = type.lang;
          }
          const content = type.content;
          let tmp2;
          if (null != content) {
            if ("" !== content) {
              obj = syntaxHighlighter;
              if (obj.hasCodeHighlighter()) {
                const tmp3Result = CodeBlockLanguageUtils;
                language = tmp3Result.resolveLanguage(lang);
                let tmp6;
                const tmp3Result2 = LinearSyntaxHighlightingExperiment2;
                if (tmp3Result2.usesLinearHighlighter(language, { enabled: true })) {
                  tmp6 = language;
                }
                tmp2 = tmp6;
              }
            }
          }
          if (null != tmp2) {
            c1 = true;
            if (enabled == null) {
              let tmp7 = require;
              const tmp8 = dependencyMap;
              const LinearSyntaxHighlightingExperiment = LinearSyntaxHighlightingExperiment2.LinearSyntaxHighlightingExperiment;
              enabled = LinearSyntaxHighlightingExperiment.getConfig({ location: "syntax_highlighting_message" }).enabled;
            }
            const tmp9 = enabled;
            if (tmp9) {
              const obj4 = syntaxHighlighter;
              let hasCodeHighlighterResult = obj4.hasCodeHighlighter();
              if (hasCodeHighlighterResult) {
                const tmp10Result = syntaxHighlighter;
                hasCodeHighlighterResult = !tmp10Result.needsGrammarPack();
              }
              if (hasCodeHighlighterResult) {
                if (shipsLinearGrammar(tmp2)) {
                  language = tmp2;
                  const content2 = type.content;
                  const tmp10Result5 = LinearSyntaxHighlightingExperiment2;
                  let measureHighlightResult = tmp10Result5.measureHighlight("v2", "message", () => {
                    try {
                      obj = enabled(closure_2_2[5]);
                      const arr = closure_2_19(content2, obj.highlightCode(language, content2));
                      let tmp7 = null;
                      if (arr.length > 0) {
                        tmp7 = arr;
                      }
                      return tmp7;
                    } catch (tmp8) {
                      closure_2_13(language, tmp8);
                      return null;
                    }
                  });
                  if (measureHighlightResult == null) {
                    measureHighlightResult = closure_7;
                  }
                  type.highlightSpans = measureHighlightResult;
                }
              } else {
                const tmp10Result6 = syntaxHighlighter;
                let hasCodeHighlighterResult1 = tmp10Result6.hasCodeHighlighter();
                if (hasCodeHighlighterResult1) {
                  const tmp10Result7 = syntaxHighlighter;
                  hasCodeHighlighterResult1 = !tmp10Result7.needsGrammarPack();
                }
                if (hasCodeHighlighterResult1) {
                  const resolved = Promise.resolve(true);
                } else {
                  const tmp10Result8 = syntaxHighlighter;
                  if (tmp10Result8.hasCodeHighlighter()) {
                    if (closure_11 == null) {
                      closure_11 = runGrammarLoad();
                    }
                  } else {
                    const resolved1 = Promise.resolve(false);
                  }
                }
              }
            }
          }
        }
      }
    });
    return c1;
  } else {
    return false;
  }
}
