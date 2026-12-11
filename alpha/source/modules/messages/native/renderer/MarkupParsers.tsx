// Module ID: 8562
// Function ID: 8563
// Name: MarkupParsers
// Dependencies: [1071, 1088, 1457, 6723, 6850, 8563, 8567, 8572, 8573, 8587, 8591, 1244, 2]
// Exports: parseEmbedDescriptionMarkup, parseEmbedTitleMarkup, parseEmbedTitleMarkupWithoutLinks, parseMessageMarkup, parsePollMarkup

// Module 8562 (MarkupParsers)
import Constants from "Constants" /* 1071 */;
import DurationsDefault from "Durations" /* 1088 */;
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import MarkupUtilsDefault from "MarkupUtils" /* 6723 */;
import markup_MarkupParser from "markup/MarkupParser" /* 6850 */;
import NativeMarkdownExperiment from "NativeMarkdownExperiment" /* 8563 */;
import MobileCodeHighlighter from "MobileCodeHighlighter" /* 8567 */;
import LinearSyntaxHighlightingExperiment2 from "LinearSyntaxHighlightingExperiment" /* 8572 */;
import ChangeLogStandardTemplate from "ChangeLogStandardTemplate" /* 8573 */;
import renderMessageMarkup from "renderMessageMarkup" /* 8587 */;
import parseNativeMarkupDefault from "parseNativeMarkup" /* 8591 */;
import LRUCache_mod from "LRUCache" /* 1457 */;
import size from "module_2" /* 2 */;

let LRUCache;
function parseMessageContentToAST(arg0, arg1, arg2) {
  const tmp = arg2;
  if (!tmp) {
    const obj3 = renderMessageMarkup;
    return obj3.renderMessageMarkupToAST(arg0, arg1);
  } else {
    try {
      const obj = renderMessageMarkup;
      return obj.renderMessageMarkupToASTWithParser(parseNativeMarkupDefault, arg0, arg1);
    } catch (tmp5) {
      const obj2 = SentryUtilsDefault;
      obj2.captureException(tmp5);
    }
  }
}
const MessageTypes = Constants.MessageTypes;
let obj = { max: Infinity, maxAge: 15 * DurationsDefault.Millis.MINUTE, updateAgeOnGet: true };
let closure_4 = new LRUCache(obj);
const tmp2 = new LRUCache(obj);
let closure_5 = new LRUCache(obj);
const tmp3 = new LRUCache(obj);
let tmp4 = new LRUCache(obj);
let closure_6 = tmp4;
let obj2 = { updateAgeOnGet: false };
LRUCache = LRUCache_mod;
let merged = Object.assign(obj);
const importDefaultResult1 = new LRUCache(obj2);
let tmp8 = new LRUCache(obj);
let closure_8 = tmp8;
let result = size.fileFinishedImporting("modules/messages/native/renderer/MarkupParsers.tsx");

export function parseEmbedTitleMarkup(rawName, channelId) {
  const combined = "" + rawName + "-" + channelId;
  let value = closure_4.get(combined);
  const obj = closure_4;
  if (null == value) {
    const obj3 = { channelId };
    const obj2 = MarkupUtilsDefault;
    const parseEmbedTitleToASTResult = obj2.parseEmbedTitleToAST(rawName, true, obj3);
    const result = obj.set(combined, parseEmbedTitleToASTResult);
    value = parseEmbedTitleToASTResult;
  }
  return value;
}
export function parseEmbedTitleMarkupWithoutLinks(arg0, channelId) {
  const combined = "" + arg0 + "-" + channelId + "-nolinks";
  let value = closure_5.get(combined);
  const obj = closure_5;
  if (null == value) {
    const obj3 = { channelId };
    const obj2 = MarkupUtilsDefault;
    const result = obj2.parseEmbedTitleWithoutLinksToAST(arg0, true, obj3);
    const result1 = obj.set(combined, result);
    value = result;
  }
  return value;
}
export function parsePollMarkup(text, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  if (null != text) {
    const _HermesInternal = HermesInternal;
    const combined = "" + text + "-" + flag;
    let value = closure_6.get(combined);
    const obj = closure_6;
    if (null == value) {
      const obj2 = MarkupUtilsDefault;
      const parsePollToASTResult = obj2.parsePollToAST(text, true);
      if (!flag) {
        const obj3 = markup_MarkupParser;
        obj3.walkAst(parsePollToASTResult, (type) => {
          if ("timestamp" === type.type) {
            type.interactive = false;
          }
        });
      }
      const result = obj.set(combined, parsePollToASTResult);
      value = parsePollToASTResult;
    }
    return value;
  }
}
export function parseEmbedDescriptionMarkup(arg0) {
  let channelId;
  let description;
  let ignoreCache;
  let isField;
  let replaceMap;
  let showListsAndHeaders;
  let showMaskedLinks;
  let tmp9;
  ({ description, channelId, isField, replaceMap, showListsAndHeaders } = arg0);
  ({ ignoreCache, showMaskedLinks } = arg0);
  const combined = "" + description + "-" + channelId;
  const value = importDefaultResult1.get(combined);
  if (null != value) {
    if (!ignoreCache) {
      return value;
    }
  }
  let replaced = description;
  let tmp4 = description;
  const keys = Object.keys();
  if (keys !== undefined) {
    tmp4 = replaced;
    while (keys[tmp] !== undefined) {
      replaced = replaced.replaceAll(tmp7, replaceMap[tmp7]);
      continue;
    }
  }
  const obj = { channelId, allowGameMentions: true, allowLinks: true, allowEmojiLinks: true, allowHeading: tmp9, allowList: showListsAndHeaders, previewLinkTarget: showMaskedLinks };
  tmp9 = !isField;
  const parseToAST = MarkupUtilsDefault.parseToAST;
  MarkupUtilsDefault;
  if (!isField) {
    tmp9 = showListsAndHeaders;
  }
  const parseToASTResult = parseToAST(tmp4, true, obj);
  const result = importDefaultResult1.set(combined, parseToASTResult);
  return parseToASTResult;
}
export function parseMessageMarkup(message, message2, forceHideSimpleEmbedContent, isInlineReplyPreview, arg4, result, result2) {
  let tmp14;
  let tmp8;
  let tmp9;
  let tmpResult4;
  let flag = isInlineReplyPreview;
  if (isInlineReplyPreview === undefined) {
    flag = false;
  }
  let flag2 = arg4;
  if (arg4 === undefined) {
    flag2 = false;
  }
  let flag3 = result;
  if (result === undefined) {
    flag3 = false;
  }
  let flag4 = result2;
  if (result2 === undefined) {
    flag4 = false;
  }
  const obj = NativeMarkdownExperiment;
  result = obj.isNativeMarkdownEnabled({ location: "parseMessageMarkup" });
  const getLinearHighlightState = MobileCodeHighlighter.getLinearHighlightState;
  MobileCodeHighlighter;
  const LinearSyntaxHighlightingExperiment = LinearSyntaxHighlightingExperiment2.LinearSyntaxHighlightingExperiment;
  const enabled = LinearSyntaxHighlightingExperiment.getConfig({ location: "parseMessageMarkup" }, { autoTrackExposure: false }).enabled;
  const obj2 = MobileCodeHighlighter;
  const linearHighlightState = getLinearHighlightState(enabled, obj2.hasMobileGrammars());
  const value = closure_8.get(message);
  const obj3 = closure_8;
  if (null != value) {
    if (value.isInlineReplyPreview === flag) {
      if (value.nativeMarkdownEnabled === result) {
        const hasHighlightableCodeBlock = value.hasHighlightableCodeBlock && "loading" === linearHighlightState;
        if (hasHighlightableCodeBlock) {
          const tmpResult = MobileCodeHighlighter;
          const mobileGrammars = tmpResult.loadMobileGrammars();
        }
        return value;
      }
    }
  }
  if (message.type === MessageTypes.CHANGELOG) {
    let obj8;
    if (null != message.changelogId) {
      const astParserFor = MarkupUtilsDefault.astParserFor;
      MarkupUtilsDefault;
      const obj4 = { hideSimpleEmbedContent: forceHideSimpleEmbedContent, formatInline: flag, allowHeading: tmp14, allowList: flag2, allowLinks: flag4, previewLinkTarget: flag4 };
      tmp14 = flag2;
      const content = message.content;
      const tmpResult3 = ChangeLogStandardTemplate;
      const astParserForResult = astParserFor(tmpResult3.changelogRules(message.changelogId, true));
      if (!flag2) {
        tmp14 = flag3;
      }
      if (!flag2) {
        flag2 = flag3;
      }
      obj8 = { content: astParserForResult(content, false, obj4), isInlineReplyPreview: false, hasSpoilerEmbeds: false, hasBailedAst: false };
      const obj5 = { content: astParserForResult(content, false, obj4), isInlineReplyPreview: false, hasSpoilerEmbeds: false, hasBailedAst: false };
    }
    const obj6 = { nativeMarkdownEnabled: result, syntaxHighlighting: linearHighlightState, hasHighlightableCodeBlock: tmpResult4.highlightMessageCodeBlocks(obj8.content) };
    const merged = Object.assign(obj8);
    tmpResult4 = MobileCodeHighlighter;
    const result1 = obj3.set(message, obj6);
    return obj6;
  }
  const obj7 = { contentMessage: message2, hideSimpleEmbedContent: forceHideSimpleEmbedContent, formatInline: flag, allowGameMentions: true, allowHeading: tmp8, allowList: tmp9, allowLinks: flag4, previewLinkTarget: flag4 };
  tmp8 = flag2;
  const tmp7 = parseMessageContentToAST;
  if (!flag2) {
    tmp8 = flag3;
  }
  obj8 = { isInlineReplyPreview: flag };
  tmp9 = flag2 || flag3;
  const merged1 = Object.assign(tmp7(message, obj7, result));
}
