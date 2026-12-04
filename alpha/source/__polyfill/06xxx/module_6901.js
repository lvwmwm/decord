// Module ID: 6901
// Function ID: 6902
// Dependencies: []
// Exports: getLabel

// Module 6901

export function getLabel(label, arg1) {
  let title;
  if (undefined !== label.label) {
    title = label.label;
  } else {
    title = arg1;
    if (undefined !== label.title) {
      title = label.title;
    }
  }
  return title;
}
