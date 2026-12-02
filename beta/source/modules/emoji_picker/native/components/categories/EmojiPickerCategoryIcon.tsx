// Module ID: 9836
// Function ID: 9837
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6944, 21, 8857, 9826, 5810, 9837, 9762, 9839, 9841, 7814, 9843, 9845, 9847, 9849, 9695, 2]

// Module 9836 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 5810 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6944 */;
import GameControllerIcon from "GameControllerIcon" /* 7814 */;
import TrophyIcon from "TrophyIcon" /* 8857 */;
import NitroWheelIcon from "NitroWheelIcon" /* 9695 */;
import ReactionIcon from "ReactionIcon" /* 9762 */;
import StarIcon from "StarIcon" /* 9826 */;
import LightbulbIcon from "LightbulbIcon" /* 9837 */;
import NatureIcon from "NatureIcon" /* 9839 */;
import FoodIcon from "FoodIcon" /* 9841 */;
import BicycleIcon from "BicycleIcon" /* 9843 */;
import ObjectIcon from "ObjectIcon" /* 9845 */;
import HeartIcon from "HeartIcon" /* 9847 */;
import FlagIcon from "FlagIcon" /* 9849 */;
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
