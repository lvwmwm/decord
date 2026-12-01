// Module ID: 17854
// Function ID: 17855
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [6131, 17855, 2121, 2]
// Exports: default

// Module 17854 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(17855, dependencyMap.paths), obj2);
};
