// Module ID: 19271
// Function ID: 19272
// Name: useGuildFeedBannerContentWidth
// Dependencies: [19270, 12029, 2]
// Exports: default

// Module 19271 (useGuildFeedBannerContentWidth)
import useChatWidthDefault from "useChatWidth" /* 12029 */;
import GuildFeedConstants from "GuildFeedConstants" /* 19270 */;
import size from "module_2" /* 2 */;

let closure_2 = GuildFeedConstants.GUILD_FEED_CARD_MARGIN_HORIZONTAL;
const result = size.fileFinishedImporting("modules/guild_home/native/useGuildFeedBannerContentWidth.tsx");

export default function useGuildFeedBannerContentWidth() {
  return useChatWidthDefault() - 2 * closure_2;
};
