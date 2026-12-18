// Module ID: 7007
// Function ID: 7008
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 7007

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
