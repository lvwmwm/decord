// Module ID: 11455
// Function ID: 11456
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6188, 21, 9528, 9968, 6045, 11456, 9605, 11458, 11460, 7998, 11462, 11464, 8859, 11466, 8837, 2]

// Module 11455 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 6045 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6188 */;
import GameControllerIcon from "GameControllerIcon" /* 7998 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8837 */;
import HeartIcon from "HeartIcon" /* 8859 */;
import TrophyIcon from "TrophyIcon" /* 9528 */;
import ReactionIcon from "ReactionIcon" /* 9605 */;
import StarIcon from "StarIcon" /* 9968 */;
import LightbulbIcon from "LightbulbIcon" /* 11456 */;
import NatureIcon from "NatureIcon" /* 11458 */;
import FoodIcon from "FoodIcon" /* 11460 */;
import BicycleIcon from "BicycleIcon" /* 11462 */;
import ObjectIcon from "ObjectIcon" /* 11464 */;
import FlagIcon from "FlagIcon" /* 11466 */;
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
