// Module ID: 18347
// Function ID: 18348
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5806, 18348, 2125, 2]
// Exports: default

// Module 18347 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18348, dependencyMap.paths), obj2);
};
