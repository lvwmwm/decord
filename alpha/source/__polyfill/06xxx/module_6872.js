// Module ID: 6872
// Function ID: 6873
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6872

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
