// Module ID: 6979
// Function ID: 6980
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6979

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
