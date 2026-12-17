// Module ID: 11269
// Function ID: 11270
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6206, 21, 9540, 9980, 6064, 11270, 9617, 11272, 11274, 8012, 11276, 11278, 8872, 11280, 8850, 2]

// Module 11269 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 6064 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6206 */;
import GameControllerIcon from "GameControllerIcon" /* 8012 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8850 */;
import HeartIcon from "HeartIcon" /* 8872 */;
import TrophyIcon from "TrophyIcon" /* 9540 */;
import ReactionIcon from "ReactionIcon" /* 9617 */;
import StarIcon from "StarIcon" /* 9980 */;
import LightbulbIcon from "LightbulbIcon" /* 11270 */;
import NatureIcon from "NatureIcon" /* 11272 */;
import FoodIcon from "FoodIcon" /* 11274 */;
import BicycleIcon from "BicycleIcon" /* 11276 */;
import ObjectIcon from "ObjectIcon" /* 11278 */;
import FlagIcon from "FlagIcon" /* 11280 */;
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
