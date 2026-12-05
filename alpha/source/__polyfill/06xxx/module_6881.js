// Module ID: 6881
// Function ID: 6882
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6881

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
