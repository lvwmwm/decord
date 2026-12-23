// Module ID: 11612
// Function ID: 11613
// Name: EmojiPickerCategoryIcon
// Dependencies: [19, 6284, 21, 9642, 10082, 6141, 11613, 9719, 11615, 11617, 8096, 11619, 11621, 8973, 11623, 8914, 2]

// Module 11612 (EmojiPickerCategoryIcon)
import Fragment from "Fragment" /* 21 */;
import ClockIcon from "ClockIcon" /* 6141 */;
import EmojiPickerConstants from "EmojiPickerConstants" /* 6284 */;
import GameControllerIcon from "GameControllerIcon" /* 8096 */;
import NitroWheelIcon from "NitroWheelIcon" /* 8914 */;
import HeartIcon from "HeartIcon" /* 8973 */;
import TrophyIcon from "TrophyIcon" /* 9642 */;
import ReactionIcon from "ReactionIcon" /* 9719 */;
import StarIcon from "StarIcon" /* 10082 */;
import LightbulbIcon from "LightbulbIcon" /* 11613 */;
import NatureIcon from "NatureIcon" /* 11615 */;
import FoodIcon from "FoodIcon" /* 11617 */;
import BicycleIcon from "BicycleIcon" /* 11619 */;
import ObjectIcon from "ObjectIcon" /* 11621 */;
import FlagIcon from "FlagIcon" /* 11623 */;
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
