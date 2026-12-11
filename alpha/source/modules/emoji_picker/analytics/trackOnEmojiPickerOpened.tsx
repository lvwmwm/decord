// Module ID: 11089
// Function ID: 11090
// Name: trackOnEmojiPickerOpened
// Dependencies: [19, 6118, 5091, 5145, 1071, 1392, 1229, 11090, 11091, 11092, 5621, 5192, 2]
// Exports: useTrackOnEmojiPickerOpenedForReactions

// Module 11089 (trackOnEmojiPickerOpened)
import Constants from "Constants" /* 1071 */;
import ExpressionPickerConstants from "ExpressionPickerConstants" /* 1229 */;
import EmojiConstants from "EmojiConstants" /* 1392 */;
import EmojiUtilsDefault from "EmojiUtils" /* 5192 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5621 */;
import ExpressionPickerSession from "ExpressionPickerSession" /* 11090 */;
import useTopAndNewlyAddedEmojis from "useTopAndNewlyAddedEmojis" /* 11091 */;
import react from "react" /* 19 */;
import EmojiStore from "EmojiStore" /* 6118 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5145 */;
import size from "module_2" /* 2 */;

let animated;

let tmp6;
const useEmojiHotrail = tmp6(11092);
function trackOnEmojiPickerOpened(current) {
  let EXPRESSION_PICKER_OPENED;
  let analyticsObject;
  let containerWidth;
  let extraProperties;
  let guildEmoji;
  let intention;
  let isBurstReaction;
  let newlyAddedEmojis;
  let numFrequentlyItems;
  let obj2;
  let prop;
  let rowSize;
  let substr;
  let topEmojis;
  let visibleNewlyAddedEmojis;
  let visibleTopEmojis;
  ({ intention, analyticsObject, extraProperties } = current);
  ({ containerWidth, rowSize, isBurstReaction } = current);
  const channel = ChannelStore.getChannel(SelectedChannelStore.getChannelId());
  let guildId;
  if (channel != null) {
    guildId = channel.getGuildId();
  }
  if (intention === EmojiIntention.REACTION) {
    const frequently = EmojiStore.emojiReactionFrecencyWithoutFetchingLatest.frequently;
    substr = frequently.slice();
    obj2 = EmojiStore;
  } else {
    obj2 = EmojiStore;
    const frequently1 = EmojiStore.emojiFrecencyWithoutFetchingLatest.frequently;
    substr = frequently1.slice();
  }
  if (null != channel) {
    prop = obj2.getDisambiguatedEmojiContext(channel.getGuildId()).favoriteEmojisWithoutFetchingLatest;
  } else {
    prop = [];
  }
  if (intention === EmojiIntention.REACTION) {
    numFrequentlyItems = obj2.emojiReactionFrecencyWithoutFetchingLatest.numFrequentlyItems;
  } else {
    numFrequentlyItems = obj2.emojiFrecencyWithoutFetchingLatest.numFrequentlyItems;
  }
  const substr1 = substr.slice(0, numFrequentlyItems);
  if (null != guildId) {
    guildEmoji = obj2.getGuildEmoji(guildId);
  } else {
    guildEmoji = [];
  }
  let guildId1;
  const getDisambiguatedEmojiContext = obj2.getDisambiguatedEmojiContext;
  if (channel != null) {
    guildId1 = channel.getGuildId();
  }
  const disambiguatedEmojiContext = getDisambiguatedEmojiContext(guildId1);
  const customEmoji = disambiguatedEmojiContext.getCustomEmoji();
  let guildId2;
  const getTopAndNewlyAddedEmojis = useTopAndNewlyAddedEmojis.getTopAndNewlyAddedEmojis;
  useTopAndNewlyAddedEmojis;
  if (channel != null) {
    guildId2 = channel.getGuildId();
  }
  const topAndNewlyAddedEmojis = getTopAndNewlyAddedEmojis({ guildId: guildId2, pickerIntention: intention });
  ({ topEmojis, newlyAddedEmojis } = topAndNewlyAddedEmojis);
  const tmp6Result = useEmojiHotrail;
  const emojiHotrail = tmp6Result.getEmojiHotrail({ topEmojis, newlyAddedEmojis, rowSize });
  ({ visibleTopEmojis, visibleNewlyAddedEmojis } = emojiHotrail);
  const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
  AppAnalyticsUtilsDefault;
  if (intention === EmojiIntention.REACTION) {
    EXPRESSION_PICKER_OPENED = AnalyticEvents.REACTION_PICKER_OPENED;
  } else {
    EXPRESSION_PICKER_OPENED = AnalyticEvents.EXPRESSION_PICKER_OPENED;
  }
  let tmp16 = intention === tmp2.REACTION;
  const obj = {
    width: containerWidth,
    tab: ExpressionPickerViewType.EMOJI,
    badged: false,
    num_expressions_favorites: prop.length,
    num_animated_expressions_favorites: prop.filter((animated) => {
      animated = undefined;
      if (animated != null) {
        animated = animated.animated;
      }
      return animated;
    }).length,
    num_custom_expressions_favorites: prop.filter(EmojiUtilsDefault.isCustomEmoji).length,
    num_standard_expressions_favorites: prop.filter((id) => null == id.id).length,
    num_expressions_frecent: substr1.length,
    num_animated_expressions_frecent: substr1.filter((animated) => {
      animated = undefined;
      if (animated != null) {
        animated = animated.animated;
      }
      return animated;
    }).length,
    num_custom_expressions_frecent: substr1.filter(EmojiUtilsDefault.isCustomEmoji).length,
    num_standard_expressions_frecent: substr1.filter((id) => null == id.id).length,
    num_current_guild_expressions: guildEmoji.length,
    num_custom_expressions_total: customEmoji.size,
    num_expressions_top_server: visibleTopEmojis.length,
    num_animated_expressions_top_server: visibleTopEmojis.filter((animated) => animated.animated).length,
    num_expressions_newly_added: visibleNewlyAddedEmojis.length,
    num_animated_expressions_newly_added: visibleNewlyAddedEmojis.filter((animated) => animated.animated).length
  };
  if (tmp16) {
    tmp16 = { is_burst: isBurstReaction };
    const obj3 = { is_burst: isBurstReaction };
  }
  const merged = Object.assign(tmp16);
  let tmp18 = null != analyticsObject;
  if (tmp18) {
    tmp18 = { location_object: analyticsObject };
    const obj4 = { location_object: analyticsObject };
  }
  const merged1 = Object.assign(tmp18);
  const merged2 = Object.assign(extraProperties);
  trackWithMetadata(EXPRESSION_PICKER_OPENED, obj);
}
const AnalyticEvents = Constants.AnalyticEvents;
const EmojiIntention = EmojiConstants.EmojiIntention;
const ExpressionPickerViewType = ExpressionPickerConstants.ExpressionPickerViewType;
let result = size.fileFinishedImporting("modules/emoji_picker/analytics/trackOnEmojiPickerOpened.tsx");

export default trackOnEmojiPickerOpened;
export function useTrackOnEmojiPickerOpenedForReactions(set) {
  const ref = react.useRef(set);
  const effect = react.useEffect(() => {
    if (ref.current.intention === EmojiIntention.REACTION) {
      trackOnEmojiPickerOpened(tmp.current);
      const obj = { location: ExpressionPickerSession.REACTION_PICKER_SESSION_LOCATION, locationObject: tmp2 };
      const beginExpressionPickerSession = ExpressionPickerSession.beginExpressionPickerSession;
      const EMOJI = ExpressionPickerViewType.EMOJI;
      ExpressionPickerSession;
      const result = beginExpressionPickerSession(EMOJI, obj);
      return ExpressionPickerSession.endExpressionPickerSession;
    }
  }, []);
}
