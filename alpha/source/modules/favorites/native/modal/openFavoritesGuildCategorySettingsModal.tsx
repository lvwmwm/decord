// Module ID: 18514
// Function ID: 18515
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5878, 18515, 2126, 2]
// Exports: default

// Module 18514 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18515, dependencyMap.paths), obj2);
};
