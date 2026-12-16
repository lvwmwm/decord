// Module ID: 6982
// Function ID: 6983
// Dependencies: []
// Exports: getDefaultSidebarWidth

// Module 6982

export const getDefaultSidebarWidth = (width) => {
  width = width.width;
  let num = 360;
  if (width - 56 <= 360) {
    num = width - 56;
  }
  return num;
};
