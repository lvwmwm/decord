// Module ID: 12259
// Function ID: 12260
// Name: useEmojisForReactionRow
// Dependencies: [19, 1393, 11192, 1501, 5260, 2]
// Exports: useEmojisForReactionRow

// Module 12259 (useEmojisForReactionRow)
import EmojiConstants from "EmojiConstants" /* 1393 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const EmojiIntention = EmojiConstants.EmojiIntention;
const result = size.fileFinishedImporting("modules/reactions/native/useEmojisForReactionRow.tsx");

export function useEmojisForReactionRow(channel, arg1, arg2) {
  let constants;
  let rounded;
  _require = channel;
  const guildId = channel.getGuildId();
  let obj = require("EmojiPickerUtils");
  const frequentlyUsedReactionEmojis = obj.useFrequentlyUsedReactionEmojis(guildId);
  rounded = Math.floor(Math.min(frequentlyUsedReactionEmojis(rounded[3])().width, arg1) / arg2);
  const items = [frequentlyUsedReactionEmojis, channel, rounded];
  const memo = react.useMemo(() => {
    let length;
    const found = frequentlyUsedReactionEmojis.filter((emoji) => {
      const obj = frequentlyUsedReactionEmojis(rounded[4]);
      const obj2 = { emoji, channel, intention: constants.REACTION };
      return !obj.isEmojiFilteredOrLocked(obj2);
    });
    if (found.length < rounded) {
      do {
        let arr = found.push(null);
        length = found.length;
      } while (length < rounded);
    }
    return found;
  }, items);
  return memo.slice(0, rounded - 1);
}
