// Module ID: 18265
// Function ID: 18266
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5757, 18266, 2124, 2]
// Exports: default

// Module 18265 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18266, dependencyMap.paths), obj2);
};
