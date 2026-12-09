// Module ID: 11085
// Function ID: 11086
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6069, 21, 9377, 9818, 5928, 11086, 9454, 11088, 11090, 7862, 11092, 11094, 8712, 11096, 8690, 2]

// Module 11085 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5928 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6069 */;
import GameControllerIcon from "GameControllerIcon" /* 7862 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8690 */;
import HeartIcon from "HeartIcon" /* 8712 */;
import TrophyIcon from "TrophyIcon" /* 9377 */;
import ReactionIcon from "ReactionIcon" /* 9454 */;
import StarIcon from "StarIcon" /* 9818 */;
import LightbulbIcon from "LightbulbIcon" /* 11086 */;
import NatureIcon from "NatureIcon" /* 11088 */;
import FoodIcon from "FoodIcon" /* 11090 */;
import BicycleIcon from "BicycleIcon" /* 11092 */;
import ObjectIcon from "ObjectIcon" /* 11094 */;
import FlagIcon from "FlagIcon" /* 11096 */;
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
