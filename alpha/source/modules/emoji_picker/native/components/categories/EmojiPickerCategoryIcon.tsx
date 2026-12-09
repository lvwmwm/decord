// Module ID: 11112
// Function ID: 11113
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6084, 21, 9399, 9838, 5943, 11113, 9476, 11115, 11117, 7878, 11119, 11121, 8734, 11123, 8712, 2]

// Module 11112 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5943 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6084 */;
import GameControllerIcon from "GameControllerIcon" /* 7878 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8712 */;
import HeartIcon from "HeartIcon" /* 8734 */;
import TrophyIcon from "TrophyIcon" /* 9399 */;
import ReactionIcon from "ReactionIcon" /* 9476 */;
import StarIcon from "StarIcon" /* 9838 */;
import LightbulbIcon from "LightbulbIcon" /* 11113 */;
import NatureIcon from "NatureIcon" /* 11115 */;
import FoodIcon from "FoodIcon" /* 11117 */;
import BicycleIcon from "BicycleIcon" /* 11119 */;
import ObjectIcon from "ObjectIcon" /* 11121 */;
import FlagIcon from "FlagIcon" /* 11123 */;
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
