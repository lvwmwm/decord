// Module ID: 6856
// Function ID: 6857
// Dependencies: []
// Exports: getHeaderTitle

// Module 6856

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
