// Module ID: 11618
// Function ID: 11619
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6286, 21, 9648, 10088, 6143, 11619, 9725, 11621, 11623, 8101, 11625, 11627, 8978, 11629, 8919, 2]

// Module 11618 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 6143 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6286 */;
import GameControllerIcon from "GameControllerIcon" /* 8101 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8919 */;
import HeartIcon from "HeartIcon" /* 8978 */;
import TrophyIcon from "TrophyIcon" /* 9648 */;
import ReactionIcon from "ReactionIcon" /* 9725 */;
import StarIcon from "StarIcon" /* 10088 */;
import LightbulbIcon from "LightbulbIcon" /* 11619 */;
import NatureIcon from "NatureIcon" /* 11621 */;
import FoodIcon from "FoodIcon" /* 11623 */;
import BicycleIcon from "BicycleIcon" /* 11625 */;
import ObjectIcon from "ObjectIcon" /* 11627 */;
import FlagIcon from "FlagIcon" /* 11629 */;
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
