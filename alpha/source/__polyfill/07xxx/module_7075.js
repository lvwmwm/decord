// Module ID: 7075
// Function ID: 7076
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 7075

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
