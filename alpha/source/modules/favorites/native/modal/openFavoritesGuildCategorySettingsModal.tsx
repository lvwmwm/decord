// Module ID: 18843
// Function ID: 18844
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5971, 18844, 2128, 2]
// Exports: default

// Module 18843 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18844, dependencyMap.paths), obj2);
};
