// Module ID: 7078
// Function ID: 7079
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 7078

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
