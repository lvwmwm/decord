// Module ID: 18264
// Function ID: 18265
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5755, 18265, 2124, 2]
// Exports: default

// Module 18264 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18265, dependencyMap.paths), obj2);
};
