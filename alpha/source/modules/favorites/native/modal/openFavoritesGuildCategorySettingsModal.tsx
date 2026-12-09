// Module ID: 18302
// Function ID: 18303
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5772, 18303, 2125, 2]
// Exports: default

// Module 18302 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18303, dependencyMap.paths), obj2);
};
