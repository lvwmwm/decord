// Module ID: 9837
// Function ID: 9838
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6944, 21, 8857, 9827, 5810, 9838, 9763, 9840, 9842, 7814, 9844, 9846, 9848, 9850, 9696, 2]

// Module 9837 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5810 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6944 */;
import GameControllerIcon from "GameControllerIcon" /* 7814 */;
import TrophyIcon from "TrophyIcon" /* 8857 */;
import NitroWheelIcon from "NitroWheelIcon" /* 9696 */;
import ReactionIcon from "ReactionIcon" /* 9763 */;
import StarIcon from "StarIcon" /* 9827 */;
import LightbulbIcon from "LightbulbIcon" /* 9838 */;
import NatureIcon from "NatureIcon" /* 9840 */;
import FoodIcon from "FoodIcon" /* 9842 */;
import BicycleIcon from "BicycleIcon" /* 9844 */;
import ObjectIcon from "ObjectIcon" /* 9846 */;
import HeartIcon from "HeartIcon" /* 9848 */;
import FlagIcon from "FlagIcon" /* 9850 */;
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
