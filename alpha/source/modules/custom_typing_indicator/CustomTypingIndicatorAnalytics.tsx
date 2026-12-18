// Module ID: 13219
// Function ID: 13220
// Name: CustomTypingIndicatorAnalytics
// Dependencies: [1404, 2]
// Exports: getTypingIndicatorStyleAnalytics

// Module 13219 (CustomTypingIndicatorAnalytics)
import user from "user" /* 1404 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/CustomTypingIndicatorAnalytics.tsx");

export function getTypingIndicatorStyleAnalytics(emojis) {
  let emojis1;
  const obj = { emoji_names: emojis.map((name) => name.name), animation_name: user.TypingIndicatorAnimation[emojis.animation], typing_suggestion: user.TypingSuggestion[emojis.typingSuggestion], custom_emoji_count: emojis1.filter((id) => null != id.id).length };
  emojis = emojis.emojis;
  emojis1 = emojis.emojis;
  return obj;
}
