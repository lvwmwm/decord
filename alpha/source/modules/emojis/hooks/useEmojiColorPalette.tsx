// Module ID: 11871
// Function ID: 11872
// Name: useEmojiColorPalette
// Dependencies: [5300, 1194, 504, 5306, 8541, 2]
// Exports: useEmojiColorPalette

// Module 11871 (useEmojiColorPalette)
import get_initialized from "get initialized" /* 504 */;
import shared from "shared" /* 5306 */;
import EmojiColorUtils from "EmojiColorUtils" /* 8541 */;
import AccessibilityStore from "AccessibilityStore" /* 5300 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/emojis/hooks/useEmojiColorPalette.tsx");

export function useEmojiColorPalette(burst_colors) {
  let saturation;
  let theme;
  let obj = get_initialized;
  const items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => saturation.saturation);
  const items1 = [ThemeStore];
  const obj2 = get_initialized;
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    const obj = shared;
    return obj.isThemeDark(theme.theme);
  });
  const obj3 = EmojiColorUtils;
  return obj3.buildEmojiColorPalette(burst_colors, stateFromStores, stateFromStores1);
}
