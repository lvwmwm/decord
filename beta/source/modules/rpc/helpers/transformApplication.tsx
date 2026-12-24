// Module ID: 16932
// Function ID: 16933
// Name: transformApplication
// Dependencies: [2]
// Exports: default

// Module 16932 (transformApplication)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/rpc/helpers/transformApplication.tsx");

export default function transformApplication(name) {
  return { name: name.name, id: name.id, icon: name.icon, cover_image: name.coverImage, type: name.type };
};
