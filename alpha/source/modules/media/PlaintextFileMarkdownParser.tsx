// Module ID: 12046
// Function ID: 12047
// Name: PlaintextFileMarkdownParser
// Dependencies: [12047, 12052, 5834, 5808, 6678, 2]
// Exports: parseMarkdownPreview

// Module 12046 (PlaintextFileMarkdownParser)
import findCodedLinks from "findCodedLinks" /* 5808 */;
import UnicodeSanitizationUtils from "UnicodeSanitizationUtils" /* 5834 */;
import MarkupLinkRule from "MarkupLinkRule" /* 6678 */;
import _modDef12047 from "module_12047" /* 12047 */;
import dollarmathPlugin from "dollarmathPlugin" /* 12052 */;
import size from "module_2" /* 2 */;

function unmaskedLink(arr) {
  let attrs;
  let children;
  let markup;
  ({ attrs, children, markup } = arr);
  if ("autolink" === markup) {
    const items = ["<"];
    items[HermesBuiltin.arraySpread(items, children, 1)] = ">";
    const element = { type: "element", tag: "span", attrs: {}, children: items };
    return element;
  } else {
    let str = "";
    if (null != attrs.title) {
      str = "";
      if ("" !== attrs.title) {
        str = "";
        if (attrs.title.length <= c3) {
          const _HermesInternal = HermesInternal;
          str = " \"" + attrs.title + "\"";
        }
      }
    }
    let str4 = attrs.href;
    if (str4 == null) {
      str4 = "";
    }
    const _HermesInternal2 = HermesInternal;
    let str7 = "[";
    const combined = "](" + str4 + str + ")";
    if ("image" === markup) {
      str7 = "![";
    }
    const items1 = [str7, ];
    items1[HermesBuiltin.arraySpread(items1, children, 1)] = combined;
    const element1 = { type: "element", tag: "span", attrs: {}, children: items1 };
    return element1;
  }
}
function createLinkNode(arr, destinationLength) {
  let attrs;
  let children;
  let items;
  let tmp10;
  ({ attrs, children } = arr);
  let str = attrs.href;
  if (str == null) {
    str = "";
  }
  destinationLength.destinationLength = destinationLength.destinationLength - str.length;
  if (destinationLength.destinationLength < 0) {
    destinationLength.remaining = 0;
    const element = { type: "element", tag: "span", attrs: {}, children };
    return element;
  } else {
    const obj8 = MarkupLinkRule;
    const punycodeLinkResult = obj8.punycodeLink(str);
    if ("autolink" === arr.markup) {
      let element1;
      if (null == punycodeLinkResult) {
        element1 = unmaskedLink(arr);
      } else {
        element1 = { type: "link", href: null, title: null, children: items };
        ({ target: obj6.href, displayTarget: obj6.title } = punycodeLinkResult);
        items = [punycodeLinkResult.displayTarget];
      }
      return element1;
    } else {
      if (arr.text.length <= c3) {
        const title = attrs.title;
        let num;
        if (title != null) {
          num = title.length;
        }
        if (num == null) {
          num = 0;
        }
        if (num <= tmp17) {
          const tmp14Result = UnicodeSanitizationUtils;
          const str7 = tmp14Result.sanitizeWhitespace(arr.text);
          let displayTarget = str7.trim();
          let str2 = attrs.title;
          const sanitizeWhitespace = UnicodeSanitizationUtils.sanitizeWhitespace;
          UnicodeSanitizationUtils;
          if (str2 == null) {
            str2 = "";
          }
          const str3 = sanitizeWhitespace(str2);
          let trimmed = str3.trim();
          if (null != punycodeLinkResult) {
            if (true !== arr.hasMath) {
              if (children.length <= 0) {
                const linkTextChecks = destinationLength.linkTextChecks;
                let value = linkTextChecks.get(displayTarget);
                if (null == value) {
                  const test = re5.test;
                  const tmp14Result7 = UnicodeSanitizationUtils;
                  let isMatch = test(tmp14Result7.sanitizeUnicodeConfusables(displayTarget));
                  if (!isMatch) {
                    const tmp14Result8 = findCodedLinks;
                    isMatch = tmp14Result8.containsCodedLink(displayTarget);
                  }
                  const linkTextChecks2 = destinationLength.linkTextChecks;
                  const result = linkTextChecks2.set(displayTarget, isMatch);
                  value = isMatch;
                }
                if (!value) {
                  const linkTextChecks3 = destinationLength.linkTextChecks;
                  let value2 = linkTextChecks3.get(trimmed);
                  if (null == value2) {
                    const test2 = re5.test;
                    const tmp14Result9 = UnicodeSanitizationUtils;
                    let test2Result = test2(tmp14Result9.sanitizeUnicodeConfusables(trimmed));
                    if (!test2Result) {
                      const tmp14Result10 = findCodedLinks;
                      test2Result = tmp14Result10.containsCodedLink(trimmed);
                    }
                    const linkTextChecks4 = destinationLength.linkTextChecks;
                    const result1 = linkTextChecks4.set(trimmed, test2Result);
                    value2 = test2Result;
                  }
                  if (!value2) {
                    if ("" === trimmed) {
                      if ("" === displayTarget) {
                        displayTarget = punycodeLinkResult.displayTarget;
                      }
                      trimmed = displayTarget;
                    }
                    const element2 = { type: "link", href: punycodeLinkResult.target, title: trimmed, children: tmp10 };
                    tmp10 = children;
                    if (children.length <= 0) {
                      const items1 = [punycodeLinkResult.displayTarget];
                      tmp10 = items1;
                    }
                    return element2;
                  }
                }
              }
            }
          }
          return unmaskedLink(arr);
        }
      }
      return unmaskedLink(arr);
    }
  }
}
function closeMarkdownFrame(items, remaining) {
  const arr = items.pop();
  items[items.length - 1].text = items[items.length - 1].text + arr.text;
  if (true === arr.hasMath) {
    items[items.length - 1].hasMath = true;
  }
  const children = tmp3.children;
  const push = children.push;
  if (arr.hidden) {
    items = [];
    HermesBuiltin.arraySpread(items, arr.children, 0);
    HermesBuiltin.apply(push, items, children);
  } else {
    let element1;
    if ("a" === arr.tag) {
      element1 = createLinkNode(arr, remaining);
    } else if (set.has(arr.tag)) {
      const element = { type: "element", tag: null, attrs: null, children: null, loose: null, align: null };
      ({ tag: obj2.tag, attrs: obj2.attrs, children: obj2.children, loose: obj2.loose, align: obj2.align } = arr);
      element1 = element;
    } else {
      element1 = { type: "element", tag: "span", attrs: {}, children: arr.children };
    }
    push(element1);
  }
}
function parseMarkdownTokens(parsed, remaining) {
  let _String2;
  let attrs;
  let fromEntries;
  let items3;
  let length;
  let str3;
  let tmp21;
  let tmp5;
  let num = arg2;
  if (arg2 === undefined) {
    num = 0;
  }
  let items = [{ tag: "", attrs: {}, children: [], text: "", markup: "" }];
  if (0 < parsed.length) {
    let num3 = 0;
    if (remaining.remaining > 0) {
      while (true) {
        remaining.remaining = remaining.remaining - 1;
        let element = parsed[num3];
        let tmp2 = items[items.length - 1];
        if (1 !== element.nesting) {
          if (-1 !== element.nesting) {
            let children2;
            let sum;
            let children4;
            let obj3;
            let sum1;
            let children5;
            let push3;
            let str4;
            let str5;
            let tmp16;
            let parts;
            let first;
            let tmp19;
            let obj4;
            switch (element.type) {
              case "inline":
              {
                let children = tmp2.children;
                let push4 = children.push;
                let children1 = element.children;
                let tmp27 = parseMarkdownTokens;
                if (children1 == null) {
                  children1 = [];
                }
                let items1 = [];
                let arraySpreadResult = HermesBuiltin.arraySpread(items1, tmp27(children1, remaining, num + items.length - 1), 0);
                let applyResult = HermesBuiltin.apply(push4, items1, children);
                break;
              }
              case "text":
              {
                children2 = tmp2.children;
                let arr = children2.push(element.content);
                sum = tmp2.text + element.content;
                tmp2.text = sum;
                break;
              }
              case "text_special":
              {
                children2 = tmp2.children;
                let arr = children2.push(element.content);
                sum = tmp2.text + element.content;
                tmp2.text = sum;
                break;
              }
              case "code_inline":
              {
                let children3 = tmp2.children;
                let obj2 = { type: "inlineCode", content: element.content };
                let arr2 = children3.push(obj2);
                tmp2.text = tmp2.text + element.content;
                break;
              }
              case "math_inline":
              {
                children4 = tmp2.children;
                obj3 = { type: "inlineMath", content: element.content, display: tmp21 };
                tmp21 = "math_inline_double" === element.type;
                let arr3 = children4.push(obj3);
                sum1 = tmp2.text + element.content;
                tmp2.text = sum1;
                tmp2.hasMath = true;
                break;
              }
              case "math_inline_double":
              {
                children4 = tmp2.children;
                obj3 = { type: "inlineMath", content: element.content, display: tmp21 };
                tmp21 = "math_inline_double" === element.type;
                let arr3 = children4.push(obj3);
                sum1 = tmp2.text + element.content;
                tmp2.text = sum1;
                tmp2.hasMath = true;
                break;
              }
              case "fence":
              {
                children5 = tmp2.children;
                push3 = children5.push;
                str4 = element.info;
                str5 = str4.trim();
                tmp16 = /\s+/;
                parts = str5.split(tmp16);
                first = parts[0];
                tmp19 = undefined;
                if ("" !== first) {
                  tmp19 = first;
                }
                obj4 = { type: "codeBlock", language: tmp19, content: element.content };
                let push3Result = push3(obj4);
                break;
              }
              case "code_block":
              {
                children5 = tmp2.children;
                push3 = children5.push;
                str4 = element.info;
                str5 = str4.trim();
                tmp16 = /\s+/;
                parts = str5.split(tmp16);
                first = parts[0];
                tmp19 = undefined;
                if ("" !== first) {
                  tmp19 = first;
                }
                obj4 = { type: "codeBlock", language: tmp19, content: element.content };
                let push3Result = push3(obj4);
                break;
              }
              case "math_block":
              {
                let children6 = tmp2.children;
                let obj5 = { type: "mathBlock", content: element.content };
                let arr4 = children6.push(obj5);
                break;
              }
              case "softbreak":
              {
                let children7 = tmp2.children;
                let arr5 = children7.push(" ");
                tmp2.text = tmp2.text + " ";
                break;
              }
              case "hardbreak":
              {
                let children8 = tmp2.children;
                let arr6 = children8.push({ type: "br" });
                tmp2.text = tmp2.text + " ";
                break;
              }
              case "hr":
              {
                let children9 = tmp2.children;
                let arr7 = children9.push({ type: "hr" });
                break;
              }
              case "image":
              {
                let content = element.content;
                let children10 = tmp2.children;
                let push2 = children10.push;
                if (items.some((tag) => "a" === tag.tag)) {
                  let push2Result = push2(content);
                  tmp2.text = tmp2.text + content;
                } else {
                  let tmp9 = createLinkNode;
                  let _String = String;
                  let str2 = element.attrGet("src") ?? "";
                  let obj6 = { href: _String(str2), title: _String2(str3) };
                  _String2 = String;
                  str3 = element.attrGet("title") ?? "";
                  let obj7 = { tag: "a", attrs: obj6, children: items3, text: content, markup: "image" };
                  if ("" !== content) {
                    let items2 = [content];
                    items3 = items2;
                  } else {
                    items3 = [];
                  }
                  let push2Result1 = push2(tmp9(obj7, remaining));
                }
                break;
              }
              default:
              {
                if ("" !== element.content) {
                  let children11 = tmp2.children;
                  let arr8 = children11.push(element.content);
                  tmp2.text = tmp2.text + element.content;
                }
                break;
              }
            }
          } else if (items.length > 1) {
            let tmp42 = closeMarkdownFrame(items, remaining);
          }
          let sum2 = num3 + 1;
          if (sum2 >= parsed.length) {
            break;
          } else {
            num3 = sum2;
            if (remaining.remaining <= 0) {
              break;
            }
          }
        } else {
          if (num + items.length >= 99) {
            remaining.remaining = 0;
            break;
          } else {
            let tmp4 = "p" === element.tag && !element.hidden && "li" === tmp2.tag && items.length >= 2;
            if (tmp4) {
              items[items.length - 2].loose = true;
            }
            let obj = {
              tag: null,
              attrs: fromEntries(attrs.map((item) => {
                          let tmp;
                          let tmp2;
                          [tmp, tmp2] = item;
                          const items = [tmp, String(tmp2)];
                          return items;
                        })),
              children: [],
              text: "",
              markup: element.markup,
              align: tmp5,
              hidden: element.hidden
            };
            ({ tag: obj.tag, attrs } = element);
            let push = items.push;
            let _Object = Object;
            fromEntries = Object.fromEntries;
            if (attrs == null) {
              attrs = [];
            }
            if ("th" === element.tag) {
              let str = element.attrGet("style");
              let match = null;
              if (typeof str === "string") {
                match = str.match(/text-align:\s*(left|center|right)/);
              }
              let tmp7;
              if (null != match) {
                tmp7 = match[1];
              }
              tmp5 = tmp7;
            }
            let arr9 = push(obj);
          }
          break;
        }
        break;
      }
    }
  }
  if (items.length > 1) {
    do {
      let tmp37 = closeMarkdownFrame(items, remaining);
      length = items.length;
    } while (length > 1);
  }
  if (remaining.remaining <= 0) {
    const children12 = items[0].children;
    children12.push("\u2026");
  }
  return items[0].children;
}
function limitMarkdownText(children, remaining) {
  let num = 0;
  if (0 < children.length) {
    while (remaining.remaining > 0) {
      let element = children[num];
      if (typeof element !== "string") {
        if ("link" === element.type) {
          let sum = element.href.length + element.title.length;
          if (sum >= remaining.remaining) {
            children[num] = "\u2026";
            children.length = num + 1;
            remaining.remaining = 0;
          } else {
            remaining.remaining = remaining.remaining - sum;
          }
        }
      }
      if (typeof element === "string") {
        let arr = element;
        if (typeof element !== "string") {
          let str = "";
          if ("content" in element) {
            str = element.content;
          }
          arr = str;
        }
        let text = arr;
        if (arr.length > remaining.remaining) {
          text = `${arr.slice(0, remaining.remaining - 1)}…`;
        }
        remaining.remaining = remaining.remaining - text.length;
        if (typeof element === "string") {
          children[num] = text;
        } else if ("content" in element) {
          element.content = text;
        }
      } else if ("element" === element.type) {
        let tmp4 = limitMarkdownText(element.children, remaining);
      }
      num = num + 1;
    }
    children.length = num;
  }
}
let obj = new _modDef12047({ html: false, linkify: false, typographer: false });
let closure_2 = obj.use(dollarmathPlugin.dollarmathPlugin, { allow_space: false, allow_digits: false, allow_labels: false });
let c3 = 1024;
const set = new Set(["h1", "h2", "h3", "h4", "h5", "h6", "p", "ul", "ol", "li", "em", "strong", "s", "blockquote", "table", "thead", "tbody", "tr", "th", "td"]);
const re5 = /(?:https?|steam):\/\/[^\s<]/i;
let result = size.fileFinishedImporting("modules/media/PlaintextFileMarkdownParser.tsx");

export function parseMarkdownPreview(text) {
  const obj = { remaining: 5000, linkTextChecks: new Map(), destinationLength: 65536 };
  const parsed = closure_2.parse(text, {});
  new Map();
  const tmp3 = parseMarkdownTokens(parsed, obj);
  limitMarkdownText(tmp3, { remaining: 65536 });
  return tmp3;
}
