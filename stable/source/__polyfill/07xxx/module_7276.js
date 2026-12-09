// Module ID: 7276
// Function ID: 7277
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 7276

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
