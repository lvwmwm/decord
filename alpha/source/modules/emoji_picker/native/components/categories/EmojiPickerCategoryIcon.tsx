// Module ID: 11161
// Function ID: 11162
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6121, 21, 9446, 9884, 5980, 11162, 9523, 11164, 11166, 7919, 11168, 11170, 8781, 11172, 8759, 2]

// Module 11161 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5980 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6121 */;
import GameControllerIcon from "GameControllerIcon" /* 7919 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8759 */;
import HeartIcon from "HeartIcon" /* 8781 */;
import TrophyIcon from "TrophyIcon" /* 9446 */;
import ReactionIcon from "ReactionIcon" /* 9523 */;
import StarIcon from "StarIcon" /* 9884 */;
import LightbulbIcon from "LightbulbIcon" /* 11162 */;
import NatureIcon from "NatureIcon" /* 11164 */;
import FoodIcon from "FoodIcon" /* 11166 */;
import BicycleIcon from "BicycleIcon" /* 11168 */;
import ObjectIcon from "ObjectIcon" /* 11170 */;
import FlagIcon from "FlagIcon" /* 11172 */;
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
