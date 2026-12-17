// Module ID: 6997
// Function ID: 6998
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6997

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
