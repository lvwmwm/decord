// Module ID: 6879
// Function ID: 6880
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6879

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
