// Module ID: 18139
// Function ID: 18140
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5783, 18140, 2124, 2]
// Exports: default

// Module 18139 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18140, dependencyMap.paths), obj2);
};
