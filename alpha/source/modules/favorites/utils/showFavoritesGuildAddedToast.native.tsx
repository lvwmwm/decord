// Module ID: 11013
// Function ID: 11014
// Name: showFavoritesGuildAddedToast
// Dependencies: [6117, 1114, 10086, 2]
// Exports: default

// Module 11013 (showFavoritesGuildAddedToast)
import intl2 from "intl" /* 1114 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import StarIcon from "StarIcon" /* 10086 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/showFavoritesGuildAddedToast.native.tsx");

export default function showFavoritesGuildAddedToast() {
  let intl;
  const obj = { text: intl.string(intl2.t["4tSWQg"]), icon: StarIcon.StarIcon };
  const open = ToastActionCreatorsDefault.open;
  ToastActionCreatorsDefault;
  intl = intl2.intl;
  open("FAVORITE_ADDED", obj);
};
