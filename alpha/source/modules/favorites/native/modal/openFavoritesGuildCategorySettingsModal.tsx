// Module ID: 18728
// Function ID: 18729
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5875, 18729, 2127, 2]
// Exports: default

// Module 18728 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18729, dependencyMap.paths), obj2);
};
