// Module ID: 18368
// Function ID: 18369
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5809, 18369, 2125, 2]
// Exports: default

// Module 18368 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18369, dependencyMap.paths), obj2);
};
