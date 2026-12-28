// Module ID: 11015
// Function ID: 11016
// Name: showFavoritesGuildAddedToast
// Dependencies: [6116, 1114, 10088, 2]
// Exports: default

// Module 11015 (showFavoritesGuildAddedToast)
import intl2 from "intl" /* 1114 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import StarIcon from "StarIcon" /* 10088 */;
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
