// Module ID: 1571
// Function ID: 1572
// Name: arrayStartsWith
// Dependencies: []
// Exports: arrayStartsWith

// Module 1571 (arrayStartsWith)

export function arrayStartsWith(routeNames, routeNames2) {
  const tmp = routeNames2.length <= routeNames.length && routeNames2.every((item, index) => item === routeNames[index]);
  return tmp;
}
