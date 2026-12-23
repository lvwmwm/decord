// Module ID: 11614
// Function ID: 11615
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6286, 21, 9644, 10084, 6143, 11615, 9721, 11617, 11619, 8098, 11621, 11623, 8975, 11625, 8916, 2]

// Module 11614 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 6143 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6286 */;
import GameControllerIcon from "GameControllerIcon" /* 8098 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8916 */;
import HeartIcon from "HeartIcon" /* 8975 */;
import TrophyIcon from "TrophyIcon" /* 9644 */;
import ReactionIcon from "ReactionIcon" /* 9721 */;
import StarIcon from "StarIcon" /* 10084 */;
import LightbulbIcon from "LightbulbIcon" /* 11615 */;
import NatureIcon from "NatureIcon" /* 11617 */;
import FoodIcon from "FoodIcon" /* 11619 */;
import BicycleIcon from "BicycleIcon" /* 11621 */;
import ObjectIcon from "ObjectIcon" /* 11623 */;
import FlagIcon from "FlagIcon" /* 11625 */;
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
