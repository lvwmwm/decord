// Module ID: 12926
// Function ID: 12927
// Name: ChatInputContentLength
// Dependencies: [12924, 12923, 8828, 12927, 6915, 2]
// Exports: getCharCounterWarningThreshold, getComposerContentLengthAndOverflow, parseComposerText, selectComposerOverflow

// Module 12926 (ChatInputContentLength)
import TimestampUtils from "TimestampUtils" /* 6915 */;
import MessageParserDefault from "MessageParser" /* 8828 */;
import ChatInputCommandOptionParser from "ChatInputCommandOptionParser" /* 12923 */;
import ChatInputParser from "ChatInputParser" /* 12924 */;
import CharacterLimit from "CharacterLimit" /* 12927 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const items = [ChatInputParser.ChatInputNodeType.EMOJI_HIGHLIGHT, ChatInputParser.ChatInputNodeType.USER_HIGHLIGHT, ChatInputParser.ChatInputNodeType.ROLE_HIGHLIGHT, ChatInputParser.ChatInputNodeType.CHANNEL_HIGHLIGHT, ChatInputParser.ChatInputNodeType.SILENT_HIGHLIGHT, ChatInputParser.ChatInputNodeType.GAME_HIGHLIGHT, ChatInputParser.ChatInputNodeType.TIMESTAMP_HIGHLIGHT];
const set = new Set(items);
let result = size.fileFinishedImporting("modules/chat_input/native/accessories/ChatInputContentLength.tsx");

export function getCharCounterWarningThreshold(maxMessageLength) {
  return maxMessageLength / 10;
}
export function parseComposerText(channel, text, applicationCommandManager) {
  let mentionTimestamps;
  if (applicationCommandManager != null) {
    mentionTimestamps = applicationCommandManager.getMentionTimestamps();
  }
  let result = text;
  if (null != mentionTimestamps) {
    result = text;
    if (mentionTimestamps.size > 0) {
      const obj = ChatInputCommandOptionParser;
      result = obj.serializeComposerTimestampMentions(text, mentionTimestamps);
    }
  }
  let mentionGames;
  const parse = MessageParserDefault.parse;
  MessageParserDefault;
  if (applicationCommandManager != null) {
    mentionGames = applicationCommandManager.getMentionGames();
  }
  return parse(channel, result, undefined, mentionGames);
}
export function getComposerContentLengthAndOverflow(channel, arr, applicationCommandManager, maxMessageLength, parserState) {
  let contentLength;
  let overflow;
  let sorted;
  _require = arr;
  if (parserState == null) {
    let tmp2 = _require;
    let tmp3 = sorted;
    let tmp4 = require("MessageParser");
    let mentionGames;
    const createParserState = tmp4.createParserState;
    if (applicationCommandManager != null) {
      mentionGames = applicationCommandManager.getMentionGames();
    }
    const tmp6 = channel;
    parserState = createParserState(channel, mentionGames);
  }
  let mentionTimestamps;
  if (applicationCommandManager != null) {
    mentionTimestamps = applicationCommandManager.getMentionTimestamps();
  }
  if (null != mentionTimestamps) {
    let tmp8 = _require;
    let tmp9 = sorted;
    const obj = require("ChatInputCommandOptionParser");
    const result = obj.findAllTimestampPillMatches(mentionTimestamps, arr);
    sorted = result.sort((location, location2) => location.location - location2.location);
  } else {
    sorted = [];
  }
  let result1 = arr;
  if (null != mentionTimestamps) {
    let tmp11 = _require;
    let tmp12 = sorted;
    let obj3 = require("ChatInputCommandOptionParser");
    result1 = obj3.serializeComposerTimestampMentions(arr, mentionTimestamps);
  }
  const obj4 = require("MessageParser");
  const result2 = obj4.parseMessageContentSegments(result1, parserState);
  const obj5 = require("CharacterLimit");
  const result3 = obj5.measureCharacterLimit(result2.map((content) => ({ content: content.content, isAtomic: content.source !== content.content })), maxMessageLength);
  ({ contentLength, overflow } = result3);
  if (null == overflow) {
    let obj2 = { contentLength, overflowStart: null };
    return obj2;
  } else {
    function toComposerBoundary(arg0) {
      let mention;
      let pillText;
      let tmp = arg0;
      let num = 0;
      for (const item10011 of sorted) {
        ({ pillText, mention } = item10011);
        let _location = item10011.location;
        let obj2 = TimestampUtils;
        let length = obj2.unparseTimestamp(mention.timestamp, mention.format).length;
        let sum = _location + num;
        if (tmp <= sum) {
          obj.return();
          break;
        } else {
          if (tmp < tmp6 + length) {
            tmp = sum;
            obj.return();
            break;
          } else {
            num = num + (length - pillText.length);
            continue;
          }
          break;
        }
        let _location2 = tmp - num;
        let chatInputNodes;
        if (applicationCommandManager != null) {
          chatInputNodes = applicationCommandManager.chatInputNodes;
        }
        if (chatInputNodes == null) {
          chatInputNodes = [];
        }
        for (const item10050 of chatInputNodes) {
          let arr2 = item10050;
          let hasItem = set.has(item10050.type);
          if (hasItem) {
            hasItem = arr2.location < _location2;
          }
          if (hasItem) {
            hasItem = _location2 < arr2.location + arr2.length;
          }
          if (hasItem) {
            _location2 = arr2.location;
          }
          continue;
        }
        let obj3 = CharacterLimit;
        return obj3.getSafeCharacterLimitBoundary(arr, _location2);
      }
    }
    let index = overflow.index;
    let toComposerBoundaryResult = toComposerBoundary(result2[index].sourceOffsets[overflow.offset]);
    let tmp24 = globalThis;
    let num = 0;
    while (true) {
      let substr = arr.slice(0, toComposerBoundaryResult);
      let tmp15 = num;
      let tmp16 = toComposerBoundaryResult;
      let tmp17 = index;
      let result4 = substr;
      if (null != mentionTimestamps) {
        let tmp19 = _require;
        let tmp20 = sorted;
        let obj6 = require("ChatInputCommandOptionParser");
        result4 = obj6.serializeComposerTimestampMentions(substr, mentionTimestamps);
      }
      let tmp22 = sorted;
      let obj7 = require("MessageParser");
      let result5 = obj7.parseMessageContentSegments(result4, parserState);
      if (result5.reduce((acc, content) => acc + content.content.length, 0) <= maxMessageLength) {
        break;
      } else {
        if (index >= 0) {
          let _Math = Math;
          toComposerBoundaryResult = Math.min(toComposerBoundaryResult, toComposerBoundary(result2[index].sourceOffsets[0]));
          index = index - 1;
          num = num + 1;
        }
        let obj8 = { contentLength, overflowStart: null };
        return obj8;
      }
    }
    return { contentLength, overflowStart: toComposerBoundaryResult };
  }
}
export function selectComposerOverflow(current, current2, start) {
  if (Number.isFinite(start.start)) {
    const _Number = Number;
    if (Number.isFinite(start.end)) {
      const _Math = Math;
      const _Math2 = Math;
      const _Math3 = Math;
      const bound = Math.max(0, Math.min(Math.trunc(start.start), current.text.length));
      const _Math4 = Math;
      const _Math5 = Math;
      const _Math6 = Math;
      const bound1 = Math.max(bound, Math.min(Math.trunc(start.end), current.text.length));
      let tmp4 = bound !== bound1;
      if (tmp4) {
        current = current.current;
        const isFocusedResult = current.isFocused();
        let flag = !isFocusedResult;
        if (isFocusedResult) {
          flag = current.selectionStart !== bound;
        }
        if (!flag) {
          flag = current.selectionEnd !== bound1;
        }
        if (flag) {
          current2 = current.current;
          current2.focus();
          const current3 = current.current;
          current3.setSelectedRange(bound, bound1 - bound);
          flag = true;
        }
        tmp4 = flag;
      }
      return tmp4;
    }
  }
  return false;
}
