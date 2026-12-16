// Module ID: 14003
// Function ID: 14004
// Name: conjureSharingMode
// Dependencies: [5490, 14004, 2]
// Exports: conjureSharingChange, conjureSharingMode

// Module 14003 (conjureSharingMode)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5490 */;
import conjureSharingFlags from "conjureSharingFlags" /* 14004 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/share/conjureSharingMode.tsx");

export function conjureSharingMode(stateFromStores, shareLinksEnabled) {
  let str = "public";
  const obj = ConjureProjectTypes;
  if (!obj.isProjectPublic(stateFromStores)) {
    let tmp2 = null;
    if (null != shareLinksEnabled) {
      let str2 = "collaborators";
      if (shareLinksEnabled) {
        str2 = "link";
      }
      tmp2 = str2;
    }
    str = tmp2;
  }
  return str;
}
export function conjureSharingChange(flags, c3, first1) {
  const obj = conjureSharingFlags;
  const conjureSharingFlagsResult = obj.conjureSharingFlags(flags, "public" === first1);
  if (null == conjureSharingFlagsResult) {
    return null;
  } else {
    const obj2 = {};
    if (conjureSharingFlagsResult !== flags.flags) {
      obj2.flags = conjureSharingFlagsResult;
    }
    const tmp3 = "link" === first1 && true !== c3;
    if (tmp3) {
      obj2.share_links_enabled = true;
    }
    const tmp4 = "collaborators" === first1 && false !== c3;
    if (tmp4) {
      obj2.share_links_enabled = false;
    }
    return obj2;
  }
}
