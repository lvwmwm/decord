// Module ID: 18278
// Function ID: 18279
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5758, 18279, 2124, 2]
// Exports: default

// Module 18278 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18279, dependencyMap.paths), obj2);
};
