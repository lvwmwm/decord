// Module ID: 11286
// Function ID: 11287
// Name: conjureMarkdownTables
// Dependencies: [2077, 2]
// Exports: closesCodeFence, createConjureTableRule, estimateMarkdownTableColumnWidths, hasConjureMarkdownTable, openingCodeFence

// Module 11286 (conjureMarkdownTables)
import _modDef2077 from "module_2077" /* 2077 */;
import size from "module_2" /* 2 */;

let importDefault;

function splitMarkdownTableRow(substr, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const str = substr.replace(/\r$/, "");
  const trimmed = str.trim();
  if ("" !== trimmed) {
    if ("|" !== trimmed) {
      let flag2 = false;
      let num = 0;
      if (124 === trimmed.charCodeAt(0)) {
        flag2 = true;
        num = 1;
      }
      let tmp = length > num;
      if (tmp) {
        substr = trimmed.slice(num, length);
        let flag3 = false;
        if (substr.endsWith("|")) {
          const diff = substr.length - 2;
          let num3 = 0;
          if (0 <= diff) {
            let tmp3 = diff;
            let num6 = 0;
            num3 = 0;
            if (92 === substr.charCodeAt(diff)) {
              const sum = num6 + 1;
              const diff1 = tmp3 - 1;
              num3 = sum;
              while (0 <= diff1) {
                tmp3 = diff1;
                num6 = sum;
                num3 = sum;
                if (92 !== substr.charCodeAt(diff1)) {
                  break;
                }
              }
            }
          }
          flag3 = num3 % 2 === 0;
        }
        tmp = flag3;
      }
      let diff2 = length;
      if (tmp) {
        diff2 = length - 1;
        flag2 = true;
      }
      const substr1 = trimmed.slice(num, diff2);
      const items = [];
      let tmp7 = flag2;
      let num13 = 0;
      let str2 = "";
      let str3 = "";
      let tmp8 = flag2;
      if (0 < substr1.length) {
        while (true) {
          let sum2;
          let str4;
          let flag4;
          let charCodeAtResult = substr1.charCodeAt(num13);
          if (92 === charCodeAtResult) {
            let sum1 = num13 + 1;
            if (sum1 < substr1.length) {
              let text;
              if (124 === substr1.charCodeAt(sum1)) {
                text = `|`;
              } else {
                text = `${arr3.slice(num13, num13 + 2)}`;
              }
              sum2 = num13 + 2;
              str4 = text;
              flag4 = tmp7;
              num13 = sum2;
              str2 = str4;
              tmp7 = flag4;
              str3 = str4;
              tmp8 = flag4;
              if (sum2 >= substr1.length) {
                break;
              }
            }
          }
          if (96 !== charCodeAtResult) {
            if (124 !== charCodeAtResult) {
              str4 = str2 + substr1[num13];
              sum2 = num13 + 1;
              flag4 = tmp7;
            } else {
              let arr = items.push(str2.trim());
              sum2 = num13 + 1;
              str4 = "";
              flag4 = true;
            }
          } else {
            let sum3 = num13 + 1;
            let num15 = 1;
            if (sum3 < substr1.length) {
              let num14 = 1;
              num15 = 1;
              if (96 === substr1.charCodeAt(sum3)) {
                let sum4 = num14 + 1;
                let sum5 = num13 + sum4;
                num15 = sum4;
                while (sum5 < substr1.length) {
                  num14 = sum4;
                  num15 = sum4;
                  if (96 !== substr1.charCodeAt(sum5)) {
                    break;
                  }
                }
              }
            }
            sum2 = num13 + num15;
            let tmp17 = sum2;
            let num16 = -1;
            if (sum2 < substr1.length) {
              while (true) {
                let sum9;
                if (96 === substr1.charCodeAt(tmp17)) {
                  let sum6 = tmp17 + 1;
                  let num17 = 1;
                  if (sum6 < substr1.length) {
                    let num18 = 1;
                    num17 = 1;
                    if (96 === substr1.charCodeAt(sum6)) {
                      let sum7 = num18 + 1;
                      let sum8 = tmp17 + sum7;
                      num17 = sum7;
                      while (sum8 < substr1.length) {
                        num18 = sum7;
                        num17 = sum7;
                        if (96 !== substr1.charCodeAt(sum8)) {
                          break;
                        }
                      }
                    }
                  }
                  num16 = tmp17;
                  if (num17 === num15) {
                    break;
                  } else {
                    sum9 = tmp17 + num17;
                  }
                } else {
                  sum9 = tmp17 + 1;
                }
                tmp17 = sum9;
                num16 = -1;
                if (sum9 >= substr1.length) {
                  break;
                }
              }
            }
            if (-1 !== num16) {
              let sum10 = num16 + num15;
              let str5 = substr1.slice(num13, sum10);
              str4 = str2 + str5.replace(/\\\|/g, "|");
              sum2 = sum10;
              flag4 = tmp7;
            } else {
              str4 = str2 + substr1.slice(num13, sum2);
              flag4 = tmp7;
            }
          }
        }
      }
      items.push(str3.trim());
      let tmp27 = null;
      if (tmp8) {
        if (flag) {
          tmp27 = items;
        } else {
          tmp27 = null;
        }
      }
      return tmp27;
    }
  }
  return null;
}
function parseDelimiterRow(substr1, length) {
  if (substr1.includes("|")) {
    if (substr1.includes("-")) {
      const arr = splitMarkdownTableRow(substr1, true);
      if (null != arr) {
        if (arr.length === length) {
          const items = [];
          const iter = arr[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let obj = nextResult;
            if (re2.test(nextResult)) {
              let startsWithResult = obj.startsWith(":");
              let tmp10 = startsWithResult;
              let endsWithResult = obj.endsWith(":");
              if (startsWithResult) {
                let tmp12 = endsWithResult;
                if (tmp12) {
                  let arr2 = items.push("center");
                  continue;
                }
              }
              if (tmp10) {
                let arr6 = items.push("left");
              } else {
                let push = items.push;
                if (endsWithResult) {
                  let arr7 = push("right");
                } else {
                  let arr8 = push(null);
                }
              }
            } else {
              iter.return();
              return null;
            }
          }
          return items;
        }
      }
      return null;
    }
  }
  return null;
}
function parseMarkdownTableAt(parts, arg1) {
  let length;
  if (arg1 + 1 >= parts.length) {
    return null;
  } else {
    if (parts[arg1].includes("|")) {
      if (!re3.test(parts[arg1])) {
        const arr = splitMarkdownTableRow(parts[arg1], false);
        if (null != arr) {
          if (0 !== arr.length) {
            const tmp21 = parseDelimiterRow(parts[arg1 + 1], arr.length);
            if (null == tmp21) {
              return null;
            } else {
              const items = [];
              let sum = arg1 + 2;
              let tmp6 = sum;
              if (sum < parts.length) {
                tmp6 = sum;
                const str2 = parts[sum].replace(/\r$/, "");
                while ("" !== str2.trim()) {
                  tmp6 = sum;
                  if (re3.test(str)) {
                    break;
                  } else {
                    let arr2 = splitMarkdownTableRow(str, true);
                    tmp6 = sum;
                    if (null == arr2) {
                      break;
                    } else {
                      let substr;
                      let length2 = arr.length;
                      let push = items.push;
                      if (arr2.length === length2) {
                        let items1 = [];
                        let arraySpreadResult = HermesBuiltin.arraySpread(items1, arr2, 0);
                        substr = items1;
                      } else if (arr2.length > length2) {
                        substr = arr2.slice(0, length2);
                      } else {
                        let items2 = [];
                        let arraySpreadResult2 = HermesBuiltin.arraySpread(items2, arr2, 0);
                        substr = items2;
                        if (items2.length < length2) {
                          do {
                            let arr3 = items2.push("");
                            substr = items2;
                            length = items2.length;
                          } while (length < length2);
                        }
                      }
                      let arr4 = push(substr);
                      sum = sum + 1;
                      tmp6 = sum;
                      if (sum >= parts.length) {
                        break;
                      }
                    }
                  }
                }
              }
              const obj = { table: obj2, endIndex: tmp6 };
              return obj;
            }
          }
        }
        return null;
      }
    }
    return null;
  }
}
function matchTablePrefix(arr) {
  let length;
  let lineEnd;
  let nextStart;
  let obj;
  const index = arr.indexOf("\n", 0);
  if (-1 === index) {
    const obj3 = { lineEnd: null, nextStart: null };
    ({ length: obj2.lineEnd, length: obj2.nextStart } = arr);
    obj = obj3;
  } else {
    obj = { lineEnd: index, nextStart: index + 1 };
  }
  if (obj.nextStart >= arr.length) {
    return null;
  } else {
    const substr = arr.slice(0, obj.lineEnd);
    if (substr.includes("|")) {
      if (!re3.test(substr)) {
        let obj6;
        const index1 = arr.indexOf("\n", obj.nextStart);
        if (-1 === index1) {
          const obj5 = { lineEnd: null, nextStart: null };
          ({ length: obj4.lineEnd, length: obj4.nextStart } = arr);
          obj6 = obj5;
        } else {
          obj6 = { lineEnd: index1, nextStart: index1 + 1 };
        }
        const substr1 = arr.slice(obj.nextStart, obj6.lineEnd);
        if (substr1.includes("|")) {
          if (substr1.includes("-")) {
            arr = splitMarkdownTableRow(substr, false);
            if (null != arr) {
              if (0 !== arr.length) {
                const tmp31 = parseDelimiterRow(substr1, arr.length);
                if (null == tmp31) {
                  return null;
                } else {
                  const items = [];
                  ({ nextStart, lineEnd } = obj6);
                  let tmp11 = lineEnd;
                  if (nextStart < arr.length) {
                    while (true) {
                      let obj9;
                      let index2 = arr.indexOf("\n", nextStart);
                      if (-1 === index2) {
                        let obj8 = { lineEnd: null, nextStart: null };
                        ({ length: obj7.lineEnd, length: obj7.nextStart } = arr);
                        obj9 = obj8;
                      } else {
                        obj9 = { lineEnd: index2, nextStart: index2 + 1 };
                      }
                      let str2 = arr.slice(nextStart, obj9.lineEnd);
                      let str3 = str2.replace(/\r$/, "");
                      tmp11 = lineEnd;
                      if ("" === str3.trim()) {
                        break;
                      } else {
                        tmp11 = lineEnd;
                        if (re3.test(str2)) {
                          break;
                        } else {
                          let arr2 = splitMarkdownTableRow(str2, true);
                          tmp11 = lineEnd;
                          if (null == arr2) {
                            break;
                          } else {
                            let substr2;
                            let length2 = arr.length;
                            let push = items.push;
                            if (arr2.length === length2) {
                              let items1 = [];
                              let arraySpreadResult = HermesBuiltin.arraySpread(items1, arr2, 0);
                              substr2 = items1;
                            } else if (arr2.length > length2) {
                              substr2 = arr2.slice(0, length2);
                            } else {
                              let items2 = [];
                              let arraySpreadResult2 = HermesBuiltin.arraySpread(items2, arr2, 0);
                              substr2 = items2;
                              if (items2.length < length2) {
                                do {
                                  let arr3 = items2.push("");
                                  substr2 = items2;
                                  length = items2.length;
                                } while (length < length2);
                              }
                            }
                            let arr4 = push(substr2);
                            ({ lineEnd, nextStart } = obj9);
                            tmp11 = lineEnd;
                            if (nextStart >= arr.length) {
                              break;
                            }
                          }
                        }
                      }
                    }
                  }
                  let tmp22 = tmp11;
                  let num7 = 0;
                  let tmp23 = tmp11;
                  if (tmp11 < arr.length) {
                    while (true) {
                      let sum;
                      let sum1;
                      if (arr.startsWith("\r\n", tmp22)) {
                        sum = tmp22 + 2;
                        sum1 = num7 + 1;
                        tmp23 = sum;
                        if (sum1 >= 2) {
                          break;
                        } else {
                          num7 = sum1;
                          tmp22 = sum;
                          tmp23 = sum;
                          if (sum >= arr.length) {
                            break;
                          }
                        }
                      } else {
                        tmp23 = tmp22;
                        if (10 !== arr.charCodeAt(tmp22)) {
                          break;
                        } else {
                          sum = tmp22 + 1;
                          sum1 = num7 + 1;
                        }
                      }
                      break;
                    }
                  }
                  const obj10 = { table: obj17, consumedLength: tmp23 };
                  return obj10;
                }
              }
            }
            return null;
          }
        }
        return null;
      }
    }
    return null;
  }
}
function visibleTableCellLength(item) {
  const str = item.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
  const str2 = str.replace(/<file:[^>]+>/g, "attachment");
  const str3 = str2.replace(/`([^`]+)`/g, "$1");
  const str4 = str3.replace(/(\*\*|__|~~|\*|_)/g, "");
  return str4.trim().length;
}
const re2 = /^:?-+:?$/;
const re3 = /^\s*(?:```|~~~|>|#{1,6}\s)/;
const re4 = /^\s*(`{3,}|~{3,})/;
const re5 = /\n *$/;
const result = size.fileFinishedImporting("modules/conjure/chat/conjureMarkdownTables.tsx");

export { splitMarkdownTableRow };
export { parseMarkdownTableAt };
export function openingCodeFence(arr) {
  const match = re4.exec(arr);
  if (null == match) {
    return null;
  } else {
    const str = arr.slice(match.index + match[0].length);
    const replaced = str.replace(/\r$/, "");
    let tmp3 = null;
    if (!replaced.includes(match[1])) {
      tmp3 = tmp2;
    }
    return tmp3;
  }
}
export function closesCodeFence(str, arg1) {
  str = str.replace(/\r$/, "");
  const trimmed = str.trim();
  if (trimmed.length < arg1.length) {
    return false;
  } else {
    if ("`" === arg1[0]) {
      if (trimmed.endsWith(arg1)) {
        return true;
      }
    }
    let num = 0;
    if (0 < trimmed.length) {
      while (trimmed[num] === tmp) {
        num = num + 1;
      }
      return false;
    }
    return true;
  }
}
export function hasConjureMarkdownTable(arr) {
  if (arr.includes("|")) {
    if (arr.includes("-")) {
      if (arr.includes("\n")) {
        const parts = arr.split("\n");
        let num3 = 0;
        let tmp2 = null;
        if (0 < parts.length) {
          while (true) {
            let tmp8;
            let arr2 = parts[num3];
            if (null == tmp2) {
              let match = re4.exec(arr2);
              let tmp11 = null;
              if (null != match) {
                let tmp12 = match[1];
                let str5 = arr2.slice(match.index + match[0].length);
                let replaced = str5.replace(/\r$/, "");
                let tmp13 = null;
                if (!replaced.includes(tmp12)) {
                  tmp13 = tmp12;
                }
                tmp11 = tmp13;
              }
              tmp8 = tmp11;
              if (null == tmp11) {
                tmp8 = tmp2;
                if (null != parseMarkdownTableAt(parts, num3)) {
                  break;
                }
              }
            } else {
              let str6 = arr2.replace(/\r$/, "");
              let trimmed = str6.trim();
              let flag3 = false;
              if (trimmed.length >= tmp2.length) {
                if ("`" !== tmp2[0]) {
                  let num4 = 0;
                  flag3 = true;
                  if (0 < trimmed.length) {
                    flag3 = false;
                    while (trimmed[num4] === tmp5) {
                      let sum = num4 + 1;
                      num4 = sum;
                      flag3 = true;
                      if (sum >= trimmed.length) {
                        break;
                      }
                    }
                  }
                } else {
                  flag3 = true;
                }
              }
              tmp8 = tmp2;
              if (flag3) {
                tmp8 = null;
              }
            }
            num3 = num3 + 1;
            tmp2 = tmp8;
          }
          return true;
        }
        return false;
      }
    }
  }
  return false;
}
export const CONJURE_TEXT_REGEXP = /^[\s\S]+?(?=[^0-9A-Za-z\s\u00c0-\uffff]|\n\n| {2,}\n|\w+:\S|[0-9]+\.|\n(?=[^\n]*\|)|$)/;
export function createConjureTableRule(arg0) {
  let regex;
  importDefault = arg0;
  let obj = {
    order: _modDef2077.defaultRules.table.order,
    match(str, formatInline) {
      if (true !== formatInline.formatInline) {
        if (true !== formatInline.inTable) {
          let num2;
          str = "";
          if (null != formatInline.prevCapture) {
            str = formatInline.prevCapture[0];
          }
          if (!str.startsWith("\n")) {
            if (!str.startsWith("\r\n")) {
              if ("" !== str) {
                if (!regex.test(str)) {
                  return null;
                }
              }
              const tmp4 = matchTablePrefix(str);
              let merged = null;
              if (null != tmp4) {
                const _Object = Object;
                const items = [str.slice(0, tmp4.consumedLength)];
                const obj = { table: tmp4.table };
                merged = Object.assign(items, obj);
              }
              return merged;
            }
          }
          if ("" === str) {
            num2 = 1;
          } else {
            num2 = 2;
          }
          let num7 = 0;
          let num8 = 0;
          let num9 = 0;
          if (0 < num2) {
            while (true) {
              let sum;
              let sum1;
              if (str.startsWith("\r\n", num8)) {
                sum = num8 + 2;
                sum1 = num7 + 1;
                num7 = sum1;
                num8 = sum;
                num9 = sum;
                if (sum1 >= num2) {
                  break;
                }
              } else {
                num9 = num8;
                if (10 !== str.charCodeAt(num8)) {
                  break;
                } else {
                  sum = num8 + 1;
                  sum1 = num7 + 1;
                }
              }
              break;
            }
          }
          if (0 === num9) {
            return null;
          } else {
            const tmp13 = matchTablePrefix(str.slice(num9));
            let merged1 = null;
            if (null != tmp13) {
              const _Object2 = Object;
              const items1 = [str.slice(0, num9 + tmp13.consumedLength)];
              const obj2 = { table: tmp13.table };
              merged1 = Object.assign(items1, obj2);
            }
            return merged1;
          }
        }
      }
      return null;
    },
    parse(table, arg1, arg2) {
      let headers;
      let obj3;
      let rows;
      closure_0 = arg1;
      table = table.table;
      const obj = { inline: true, inTable: true, allowHeading: false, allowList: false };
      const merged = Object.assign(arg2);
      const obj2 = { table: obj3 };
      obj3 = {
        headers: headers.map((item) => {
          let items;
          if ("" === item) {
            items = [];
          } else {
            items = closure_0(item, obj);
          }
          return items;
        }),
        alignments: table.alignments,
        rows: rows.map((arr) => arr.map((item) => {
          let items;
          if ("" === item) {
            items = [];
          } else {
            items = closure_1_0(item, obj);
          }
          return items;
        }))
      };
      headers = table.headers;
      rows = table.rows;
      return obj2;
    },
    react(table, arg1, arg2) {
      return closure_0(table.table, arg1, arg2);
    }
  };
  return obj;
}
export { visibleTableCellLength };
export function estimateMarkdownTableColumnWidths(table) {
  let closure_0 = table;
  const headers = table.headers;
  return headers.map((item, index) => {
    let tmp = visibleTableCellLength(item);
    const tmp2 = table.rows[Symbol.iterator]();
    while (tmp2 !== undefined) {
      let str = tmp3[index];
      let tmp4 = visibleTableCellLength;
      if (str == null) {
        str = "";
      }
      let tmp4Result = tmp4(str);
      if (tmp4Result > tmp) {
        tmp = tmp4Result;
      }
      continue;
    }
    return Math.min(220, Math.max(64, Math.ceil(8 * tmp) + 24));
  });
}
