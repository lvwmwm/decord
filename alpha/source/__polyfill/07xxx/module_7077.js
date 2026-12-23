// Module ID: 7077
// Function ID: 7078
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 7077

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
