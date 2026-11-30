// Module ID: 7221
// Function ID: 7222
// Dependencies: []
// Exports: getHeaderTitle

// Module 7221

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
