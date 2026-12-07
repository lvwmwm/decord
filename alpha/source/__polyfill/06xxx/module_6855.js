// Module ID: 6855
// Function ID: 6856
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6855

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
