// Module ID: 1411
// Function ID: 1412
// Name: CustomTypingIndicatorTypes
// Dependencies: [1402, 1412, 2]
// Exports: getCustomTypingIndicatorConfigToSave, getCustomTypingIndicatorEmojisKey, getEffectiveCustomTypingIndicatorAnimation, hasCustomTypingIndicatorEmojis, isSameCustomTypingIndicatorStyle, isValidCustomTypingIndicatorEmojiSelection, parseServerTypingIndicatorStyle, serializeTypingIndicatorStyle, toCustomTypingIndicatorEmoji

// Module 1411 (CustomTypingIndicatorTypes)
import user from "user" /* 1402 */;
import isEqualDefault from "isEqual" /* 1412 */;
import size from "module_2" /* 2 */;

const f82973 = (id) => {
  let obj;
  if (null != id.id) {
    obj = { custom_emoji_id: id.id };
    const obj2 = { custom_emoji_id: id.id };
  } else {
    obj = { unicode_emoji: id.name };
  }
  return obj;
};
const EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG = { emojis: [], typingSuggestion: user.TypingSuggestion.UNSPECIFIED, animation: user.TypingIndicatorAnimation.UNSPECIFIED };
const result = size.fileFinishedImporting("modules/custom_typing_indicator/CustomTypingIndicatorTypes.tsx");

export const CUSTOM_TYPING_INDICATOR_EMOJI_COUNT = 3;
export function toCustomTypingIndicatorEmoji(id) {
  let str2;
  id = id.id;
  const obj = { id, name: null, animated: null };
  if (null == id.id) {
    if (null != id.optionallyDiverseSequence) {
      if ("" !== id.optionallyDiverseSequence) {
        str2 = id.optionallyDiverseSequence;
      }
      obj.name = str2;
      obj.animated = id.animated;
      return obj;
    }
  }
  str2 = id.name;
  if (str2 == null) {
    str2 = "";
  }
}
export { EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG };
export function getCustomTypingIndicatorConfigToSave(arg0) {
  let tmp = null;
  if (!isEqualDefault(arg0, obj)) {
    tmp = arg0;
  }
  return tmp;
}
export function isSameCustomTypingIndicatorStyle(arg0, arg1) {
  let emojis;
  let emojis1;
  let obj;
  let tmp = null;
  if (null != arg0) {
    let tmp5 = null;
    if (!isEqualDefault(arg0, obj)) {
      tmp5 = arg0;
    }
    tmp = tmp5;
  }
  let tmp6 = null;
  if (null != arg1) {
    let tmp10 = null;
    if (!isEqualDefault(arg1, obj)) {
      tmp10 = arg1;
    }
    tmp6 = tmp10;
  }
  if (null != tmp) {
    let tmp15Result;
    if (null != tmp6) {
      obj = { emojis: emojis.map(f82973), animation: null, typing_suggestion: null };
      emojis = tmp.emojis;
      ({ animation: obj.animation, typingSuggestion: obj.typing_suggestion } = tmp);
      const tmp15 = isEqualDefault;
      const obj3 = { emojis: emojis1.map(f82973), animation: null, typing_suggestion: null };
      emojis1 = tmp6.emojis;
      ({ animation: obj2.animation, typingSuggestion: obj2.typing_suggestion } = tmp6);
      tmp15Result = tmp15(obj, obj3);
    }
    return tmp15Result;
  }
  tmp15Result = null == tmp && null == tmp6;
}
export function hasCustomTypingIndicatorEmojis(emojis) {
  return 3 === emojis.length;
}
export function isValidCustomTypingIndicatorEmojiSelection(arg0) {
  return 0 === arg0.length || 3 === arg0.length;
}
export function getCustomTypingIndicatorEmojisKey(emojis) {
  const mapped = emojis.map((id) => {
    let str;
    if (id != null) {
      str = id.id;
    }
    if (str == null) {
      let name;
      if (id != null) {
        name = id.name;
      }
      str = name;
    }
    if (str == null) {
      str = "";
    }
    return str;
  });
  return mapped.join(":");
}
export function getEffectiveCustomTypingIndicatorAnimation(config) {
  let UNSPECIFIED;
  if (3 === config.emojis.length) {
    UNSPECIFIED = config.animation;
  } else {
    UNSPECIFIED = user.TypingIndicatorAnimation.UNSPECIFIED;
  }
  return UNSPECIFIED;
}
export function serializeTypingIndicatorStyle(typingIndicatorStyle) {
  let emojis;
  const obj = { emojis: emojis.map(f82973), animation: typingIndicatorStyle.animation, typing_suggestion: typingIndicatorStyle.typingSuggestion };
  emojis = typingIndicatorStyle.emojis;
  return obj;
}
export function parseServerTypingIndicatorStyle(typing_indicator_style) {
  let UNSPECIFIED;
  let UNSPECIFIED2;
  let tmp = null;
  if (null != typing_indicator_style) {
    let emojis = typing_indicator_style.emojis;
    if (emojis == null) {
      emojis = [];
    }
    let obj = {
      emojis: emojis.map((custom_emoji_id) => {
          let animated;
          let obj;
          if (null != custom_emoji_id.custom_emoji_id) {
            const obj3 = { id: null, name: "", animated };
            ({ custom_emoji_id: obj2.id, animated } = custom_emoji_id);
            if (animated == null) {
              animated = false;
            }
            obj = obj3;
          } else {
            let str = custom_emoji_id.unicode_emoji;
            if (str == null) {
              str = "";
            }
            obj = { name: str };
          }
          return obj;
        }),
      typingSuggestion: UNSPECIFIED,
      animation: UNSPECIFIED2
    };
    UNSPECIFIED = typing_indicator_style.typing_suggestion;
    if (UNSPECIFIED == null) {
      UNSPECIFIED = user.TypingSuggestion.UNSPECIFIED;
    }
    UNSPECIFIED2 = typing_indicator_style.animation;
    if (UNSPECIFIED2 == null) {
      UNSPECIFIED2 = user.TypingIndicatorAnimation.UNSPECIFIED;
    }
    tmp = obj;
  }
  return tmp;
}
