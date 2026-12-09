// Module ID: 7278
// Function ID: 7279
// Dependencies: []
// Exports: getHeaderTitle

// Module 7278

export function getHeaderTitle(options, name) {
  let title;
  if (typeof options.headerTitle === "string") {
    title = options.headerTitle;
  } else {
    title = name;
    if (undefined !== options.title) {
      title = options.title;
    }
  }
  return title;
}
