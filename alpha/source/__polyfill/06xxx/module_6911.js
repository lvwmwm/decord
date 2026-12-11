// Module ID: 6911
// Function ID: 6912
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6911

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
