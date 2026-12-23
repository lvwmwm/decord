// Module ID: 13455
// Function ID: 13456
// Name: CustomTypingIndicatorAnalytics
// Dependencies: [1405, 2]
// Exports: getTypingIndicatorStyleAnalytics

// Module 13455 (CustomTypingIndicatorAnalytics)
import user from "user" /* 1405 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/CustomTypingIndicatorAnalytics.tsx");

export function getTypingIndicatorStyleAnalytics(emojis) {
  let emojis1;
  const obj = { emoji_names: emojis.map((name) => name.name), animation_name: user.TypingIndicatorAnimation[emojis.animation], typing_suggestion: user.TypingSuggestion[emojis.typingSuggestion], custom_emoji_count: emojis1.filter((id) => null != id.id).length };
  emojis = emojis.emojis;
  emojis1 = emojis.emojis;
  return obj;
}
