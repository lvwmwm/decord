// Module ID: 6906
// Function ID: 6907
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6906

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
