// Module ID: 18263
// Function ID: 18264
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5755, 18264, 2124, 2]
// Exports: default

// Module 18263 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18264, dependencyMap.paths), obj2);
};
