// Module ID: 11083
// Function ID: 11084
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6067, 21, 9375, 9816, 5926, 11084, 9452, 11086, 11088, 7860, 11090, 11092, 8710, 11094, 8688, 2]

// Module 11083 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5926 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6067 */;
import GameControllerIcon from "GameControllerIcon" /* 7860 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8688 */;
import HeartIcon from "HeartIcon" /* 8710 */;
import TrophyIcon from "TrophyIcon" /* 9375 */;
import ReactionIcon from "ReactionIcon" /* 9452 */;
import StarIcon from "StarIcon" /* 9816 */;
import LightbulbIcon from "LightbulbIcon" /* 11084 */;
import NatureIcon from "NatureIcon" /* 11086 */;
import FoodIcon from "FoodIcon" /* 11088 */;
import BicycleIcon from "BicycleIcon" /* 11090 */;
import ObjectIcon from "ObjectIcon" /* 11092 */;
import FlagIcon from "FlagIcon" /* 11094 */;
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
