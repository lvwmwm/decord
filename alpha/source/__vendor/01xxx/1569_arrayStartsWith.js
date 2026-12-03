// Module ID: 1569
// Function ID: 1570
// Name: arrayStartsWith
// Dependencies: []
// Exports: arrayStartsWith

// Module 1569 (arrayStartsWith)

export function arrayStartsWith(routeNames, routeNames2) {
  const tmp = routeNames2.length <= routeNames.length && routeNames2.every((item, index) => item === routeNames[index]);
  return tmp;
}
