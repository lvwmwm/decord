// Module ID: 19503
// Function ID: 19504
// Name: useConjureCollapsedProjects
// Dependencies: [32, 19, 2]
// Exports: default

// Module 19503 (useConjureCollapsedProjects)
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/home/useConjureCollapsedProjects.tsx");

export default function useConjureCollapsedProjects(arr) {
  let expanded;
  let setExpanded;
  [expanded, setExpanded] = react.useState(false);
  const collapsible = arr.length > 5;
  let visibleProjects = arr;
  if (collapsible) {
    visibleProjects = arr;
    if (!expanded) {
      visibleProjects = arr.slice(0, 5);
    }
  }
  return { visibleProjects, collapsible, expanded, setExpanded };
};
export const CONJURE_COLLAPSED_PROJECT_COUNT = 5;
