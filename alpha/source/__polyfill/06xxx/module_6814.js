// Module ID: 6814
// Function ID: 6815
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6814

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
