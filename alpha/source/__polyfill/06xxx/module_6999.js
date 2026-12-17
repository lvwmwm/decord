// Module ID: 6999
// Function ID: 7000
// Dependencies: []
// Exports: getHeaderTitle

// Module 6999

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
