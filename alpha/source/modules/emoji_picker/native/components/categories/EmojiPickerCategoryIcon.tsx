// Module ID: 10995
// Function ID: 10996
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6093, 21, 9401, 9843, 5952, 10996, 9478, 10998, 11000, 7889, 11002, 11004, 8737, 11006, 8715, 2]

// Module 10995 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5952 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6093 */;
import GameControllerIcon from "GameControllerIcon" /* 7889 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8715 */;
import HeartIcon from "HeartIcon" /* 8737 */;
import TrophyIcon from "TrophyIcon" /* 9401 */;
import ReactionIcon from "ReactionIcon" /* 9478 */;
import StarIcon from "StarIcon" /* 9843 */;
import LightbulbIcon from "LightbulbIcon" /* 10996 */;
import NatureIcon from "NatureIcon" /* 10998 */;
import FoodIcon from "FoodIcon" /* 11000 */;
import BicycleIcon from "BicycleIcon" /* 11002 */;
import ObjectIcon from "ObjectIcon" /* 11004 */;
import FlagIcon from "FlagIcon" /* 11006 */;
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
