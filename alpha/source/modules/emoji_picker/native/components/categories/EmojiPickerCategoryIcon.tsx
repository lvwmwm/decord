// Module ID: 10996
// Function ID: 10997
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6093, 21, 9402, 9844, 5952, 10997, 9479, 10999, 11001, 7890, 11003, 11005, 8738, 11007, 8716, 2]

// Module 10996 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5952 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6093 */;
import GameControllerIcon from "GameControllerIcon" /* 7890 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8716 */;
import HeartIcon from "HeartIcon" /* 8738 */;
import TrophyIcon from "TrophyIcon" /* 9402 */;
import ReactionIcon from "ReactionIcon" /* 9479 */;
import StarIcon from "StarIcon" /* 9844 */;
import LightbulbIcon from "LightbulbIcon" /* 10997 */;
import NatureIcon from "NatureIcon" /* 10999 */;
import FoodIcon from "FoodIcon" /* 11001 */;
import BicycleIcon from "BicycleIcon" /* 11003 */;
import ObjectIcon from "ObjectIcon" /* 11005 */;
import FlagIcon from "FlagIcon" /* 11007 */;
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
