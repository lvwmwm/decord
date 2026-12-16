// Module ID: 11259
// Function ID: 11260
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6191, 21, 9530, 9970, 6049, 11260, 9607, 11262, 11264, 7996, 11266, 11268, 8862, 11270, 8840, 2]

// Module 11259 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 6049 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6191 */;
import GameControllerIcon from "GameControllerIcon" /* 7996 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8840 */;
import HeartIcon from "HeartIcon" /* 8862 */;
import TrophyIcon from "TrophyIcon" /* 9530 */;
import ReactionIcon from "ReactionIcon" /* 9607 */;
import StarIcon from "StarIcon" /* 9970 */;
import LightbulbIcon from "LightbulbIcon" /* 11260 */;
import NatureIcon from "NatureIcon" /* 11262 */;
import FoodIcon from "FoodIcon" /* 11264 */;
import BicycleIcon from "BicycleIcon" /* 11266 */;
import ObjectIcon from "ObjectIcon" /* 11268 */;
import FlagIcon from "FlagIcon" /* 11270 */;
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
