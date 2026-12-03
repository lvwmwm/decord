// Module ID: 10586
// Function ID: 10587
// Name: showFavoritesGuildAddedToast
// Dependencies: [5861, 1112, 9780, 2]
// Exports: default

// Module 10586 (showFavoritesGuildAddedToast)
import intl2 from "intl" /* 1112 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5861 */;
import StarIcon from "StarIcon" /* 9780 */;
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
