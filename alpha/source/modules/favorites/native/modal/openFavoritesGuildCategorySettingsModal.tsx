// Module ID: 18866
// Function ID: 18867
// Name: openFavoritesGuildCategorySettingsModal
// Dependencies: [5973, 18867, 2128, 2]
// Exports: default

// Module 18866 (openFavoritesGuildCategorySettingsModal)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/native/modal/openFavoritesGuildCategorySettingsModal.tsx");

export default function openFavoritesGuildCategorySettingsModal(categoryId) {
  const obj = ModalActionCreatorsDefault;
  const obj2 = { categoryId };
  obj.pushLazy(asyncRequire(18867, dependencyMap.paths), obj2);
};
