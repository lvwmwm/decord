// Module ID: 11290
// Function ID: 11291
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6216, 21, 9556, 9996, 6073, 11291, 9633, 11293, 11295, 8026, 11297, 11299, 8887, 11301, 8865, 2]

// Module 11290 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 6073 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6216 */;
import GameControllerIcon from "GameControllerIcon" /* 8026 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8865 */;
import HeartIcon from "HeartIcon" /* 8887 */;
import TrophyIcon from "TrophyIcon" /* 9556 */;
import ReactionIcon from "ReactionIcon" /* 9633 */;
import StarIcon from "StarIcon" /* 9996 */;
import LightbulbIcon from "LightbulbIcon" /* 11291 */;
import NatureIcon from "NatureIcon" /* 11293 */;
import FoodIcon from "FoodIcon" /* 11295 */;
import BicycleIcon from "BicycleIcon" /* 11297 */;
import ObjectIcon from "ObjectIcon" /* 11299 */;
import FlagIcon from "FlagIcon" /* 11301 */;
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
