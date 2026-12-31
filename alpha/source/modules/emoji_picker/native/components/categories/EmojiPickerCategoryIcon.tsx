// Module ID: 11800
// Function ID: 11801
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6287, 21, 9646, 10086, 6144, 11801, 9723, 11803, 11805, 8098, 11807, 11809, 8975, 11811, 8916, 2]

// Module 11800 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 6144 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6287 */;
import GameControllerIcon from "GameControllerIcon" /* 8098 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8916 */;
import HeartIcon from "HeartIcon" /* 8975 */;
import TrophyIcon from "TrophyIcon" /* 9646 */;
import ReactionIcon from "ReactionIcon" /* 9723 */;
import StarIcon from "StarIcon" /* 10086 */;
import LightbulbIcon from "LightbulbIcon" /* 11801 */;
import NatureIcon from "NatureIcon" /* 11803 */;
import FoodIcon from "FoodIcon" /* 11805 */;
import BicycleIcon from "BicycleIcon" /* 11807 */;
import ObjectIcon from "ObjectIcon" /* 11809 */;
import FlagIcon from "FlagIcon" /* 11811 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const EmojiCategories = EmojiPickerConstants.EmojiCategories;
const jsx = Fragment.jsx;
const memoResult = react.memo(function EmojiPickerCategoryIcon(id) {
  id = id.id;
  if (EmojiCategories.TOP_GUILD_EMOJI === id) {
    return jsx(TrophyIcon.TrophyIcon, {});
  } else if (EmojiCategories.FAVORITES === id) {
    return jsx(StarIcon.StarIcon, {});
  } else if (EmojiCategories.RECENT === id) {
    return jsx(ClockIcon.ClockIcon, {});
  } else if (EmojiCategories.SUGGESTED === id) {
    return jsx(LightbulbIcon.LightbulbIcon, {});
  } else if (EmojiCategories.PEOPLE === id) {
    return jsx(ReactionIcon.ReactionIcon, {});
  } else if (EmojiCategories.NATURE === id) {
    return jsx(NatureIcon.NatureIcon, {});
  } else if (EmojiCategories.FOOD === id) {
    return jsx(FoodIcon.FoodIcon, {});
  } else if (EmojiCategories.ACTIVITY === id) {
    return jsx(GameControllerIcon.GameControllerIcon, {});
  } else if (EmojiCategories.TRAVEL === id) {
    return jsx(BicycleIcon.BicycleIcon, {});
  } else if (EmojiCategories.OBJECTS === id) {
    return jsx(ObjectIcon.ObjectIcon, {});
  } else if (EmojiCategories.SYMBOLS === id) {
    return jsx(HeartIcon.HeartIcon, {});
  } else if (EmojiCategories.FLAGS === id) {
    return jsx(FlagIcon.FlagIcon, {});
  } else {
    if (EmojiCategories.CUSTOM !== id) {
      const PREMIUM_UPSELL = tmp.PREMIUM_UPSELL;
    }
    return jsx(NitroWheelIcon.NitroWheelIcon, {});
  }
});
const result = size.fileFinishedImporting("modules/emoji_picker/native/components/categories/EmojiPickerCategoryIcon.tsx");

export default memoResult;
