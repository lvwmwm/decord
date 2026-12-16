// Module ID: 8085
// Function ID: 8086
// Name: ForumPlatformUtils
// Dependencies: [1114, 2]

// Module 8085 (ForumPlatformUtils)
import intl2 from "intl" /* 1114 */;
import size from "module_2" /* 2 */;

const obj = {
  getForumChannelPermissionText() {
    const intl = intl2.intl;
    return intl.string(intl2.t.LG9VAi);
  }
};
const result = size.fileFinishedImporting("modules/forums/ForumPlatformUtils.native.tsx");

export default obj;
