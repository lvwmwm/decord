// Module ID: 13079
// Function ID: 13080
// Name: useSenderFalsePositiveSelection
// Dependencies: [32, 19, 2]
// Exports: getInitialSelection, getReportedAttachments, getSubmittedAttachments, useSenderFalsePositiveSelection

// Module 13079 (useSenderFalsePositiveSelection)
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

const f107333 = (id) => id.id;
const f107334 = (filename) => filename.filename;
const f107335 = (id) => id.id;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const result = size.fileFinishedImporting("modules/explicit_media_redaction/hooks/useSenderFalsePositiveSelection.tsx");

export function getReportedAttachments(arr, arg1) {
  let closure_0 = arg1;
  const found = arr.filter((id) => mapped.includes(id.id));
  const obj = { attachmentIds: found.map(f107333), filenames: found.map(f107334) };
  return obj;
}
export function getInitialSelection(arg0) {
  let items1;
  if (1 === arg0.length) {
    const items = [arg0[0].id];
    items1 = items;
  } else {
    items1 = [];
  }
  return items1;
}
export function getSubmittedAttachments(arr, arg1, arg2) {
  let mapped = arg1;
  const tmp2 = arg2;
  if (!tmp2) {
    mapped = arr.map(f107335);
  }
  const found = arr.filter((id) => mapped.includes(id.id));
  const obj = { attachmentIds: found.map(f107333), filenames: found.map(f107334) };
  return obj;
}
export function useSenderFalsePositiveSelection(attachments, requiresSelection) {
  let selectedIds;
  let tmp3;
  _slicedToArray = attachments;
  react = requiresSelection;
  [selectedIds, tmp3] = react.useState(() => {
    let items1;
    if (1 === attachments.length) {
      const items = [attachments[0].id];
      items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  });
  let items = [attachments, requiresSelection, selectedIds];
  const memo = react.useMemo(() => {
    let mapped = first;
    const tmp2 = requiresSelection;
    if (!tmp2) {
      mapped = arr.map(f107335);
    }
    const found = arr.filter((id) => mapped.includes(id.id));
    const obj = { attachmentIds: found.map(f107333), filenames: found.map(f107334) };
    return obj;
  }, items);
  let obj = { selectedIds, setSelectedIds: tmp3, reported: memo, needsSelection: requiresSelection, hasSelection: memo.attachmentIds.length > 0 };
  return obj;
}
