// Module ID: 17855
// Function ID: 17856
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [6131, 17856, 2121, 2]
// Exports: default

// Module 17855 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(17856, dependencyMap.paths), obj2);
};
