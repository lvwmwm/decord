// Module ID: 18407
// Function ID: 18408
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5809, 18408, 2125, 2]
// Exports: default

// Module 18407 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18408, dependencyMap.paths), obj2);
};
