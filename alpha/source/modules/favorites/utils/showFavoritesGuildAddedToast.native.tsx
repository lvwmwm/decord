// Module ID: 10893
// Function ID: 10894
// Name: showFavoritesGuildAddedToast
// Dependencies: [6022, 1114, 9968, 2]
// Exports: default

// Module 10893 (showFavoritesGuildAddedToast)
import intl2 from "intl" /* 1114 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6022 */;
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
