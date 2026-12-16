// Module ID: 6879
// Function ID: 6880
// Dependencies: []
// Exports: getLabel

// Module 6879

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
