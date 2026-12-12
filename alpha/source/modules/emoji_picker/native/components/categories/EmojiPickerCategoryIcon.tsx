// Module ID: 11174
// Function ID: 11175
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6121, 21, 9451, 9891, 5980, 11175, 9528, 11177, 11179, 7924, 11181, 11183, 8786, 11185, 8764, 2]

// Module 11174 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5980 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6121 */;
import GameControllerIcon from "GameControllerIcon" /* 7924 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8764 */;
import HeartIcon from "HeartIcon" /* 8786 */;
import TrophyIcon from "TrophyIcon" /* 9451 */;
import ReactionIcon from "ReactionIcon" /* 9528 */;
import StarIcon from "StarIcon" /* 9891 */;
import LightbulbIcon from "LightbulbIcon" /* 11175 */;
import NatureIcon from "NatureIcon" /* 11177 */;
import FoodIcon from "FoodIcon" /* 11179 */;
import BicycleIcon from "BicycleIcon" /* 11181 */;
import ObjectIcon from "ObjectIcon" /* 11183 */;
import FlagIcon from "FlagIcon" /* 11185 */;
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
