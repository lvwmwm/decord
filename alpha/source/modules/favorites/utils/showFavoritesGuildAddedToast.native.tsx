// Module ID: 10896
// Function ID: 10897
// Name: showFavoritesGuildAddedToast
// Dependencies: [6018, 1114, 9968, 2]
// Exports: default

// Module 10896 (showFavoritesGuildAddedToast)
import intl2 from "intl" /* 1114 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6018 */;
import StarIcon from "StarIcon" /* 9968 */;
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
