// Module ID: 18858
// Function ID: 18859
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5973, 18859, 2128, 2]
// Exports: default

// Module 18858 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18859, dependencyMap.paths), obj2);
};
