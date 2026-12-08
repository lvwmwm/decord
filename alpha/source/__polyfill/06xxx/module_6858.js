// Module ID: 6858
// Function ID: 6859
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6858

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
