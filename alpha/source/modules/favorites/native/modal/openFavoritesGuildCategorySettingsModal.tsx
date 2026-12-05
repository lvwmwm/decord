// Module ID: 18141
// Function ID: 18142
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5783, 18142, 2124, 2]
// Exports: default

// Module 18141 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18142, dependencyMap.paths), obj2);
};
