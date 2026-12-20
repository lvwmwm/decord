// Module ID: 14644
// Function ID: 14645
// Name: filterConjureProjectsByName
// Dependencies: [2]
// Exports: filterConjureProjectsByName

// Module 14644 (filterConjureProjectsByName)
import size from "module_2" /* 2 */;

let name;

const result = size.fileFinishedImporting("modules/conjure/projects/filterConjureProjectsByName.tsx");

export function filterConjureProjectsByName(conjureProjectsByActivity, first1) {
  const trimmed = first1.trim();
  let toLocaleLowerCaseResult = trimmed.toLocaleLowerCase();
  let found = conjureProjectsByActivity;
  if ("" !== toLocaleLowerCaseResult) {
    found = conjureProjectsByActivity.filter((name) => {
      name = name.name;
      toLocaleLowerCaseResult = name.toLocaleLowerCase();
      return toLocaleLowerCaseResult.includes(toLocaleLowerCaseResult);
    });
  }
  return found;
}
