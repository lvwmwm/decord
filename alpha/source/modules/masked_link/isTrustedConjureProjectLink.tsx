// Module ID: 15392
// Function ID: 15393
// Name: isTrustedConjureProjectLink
// Dependencies: [5950, 2]
// Exports: default

// Module 15392 (isTrustedConjureProjectLink)
import conjureProjectLink from "conjureProjectLink" /* 5950 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/masked_link/isTrustedConjureProjectLink.tsx");

export default function isTrustedConjureProjectLink(arg0) {
  try {
    const _URL = URL;
    const self = this;
    const self2 = this;
    const uRL = new URL(arg0);
    const user = uRL;
    let tmp5 = "https:" === user.protocol && "conjure.city" === user.host && "" === user.username && "" === user.password;
    if (tmp5) {
      const obj = conjureProjectLink;
      tmp5 = null != obj.parseConjureProjectLink(uRL);
    }
    return tmp5;
  } catch (err) {
    return false;
  }
};
