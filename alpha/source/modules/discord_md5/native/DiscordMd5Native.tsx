// Module ID: 6670
// Function ID: 6671
// Name: DiscordMd5Native
// Dependencies: [6671, 1150, 2]

// Module 6670 (DiscordMd5Native)
import react_nativeDefault from "react-native" /* 1150 */;
import DiscordMd5 from "DiscordMd5" /* 6671 */;
import size from "module_2" /* 2 */;

class DiscordMd5Native extends DiscordMd5 {
  static fromFileUri(uri) {
    let num = arg1;
    if (arg1 === undefined) {
      num = 4096;
    }
    const obj = react_nativeDefault;
    return obj.getFileHash(uri, "md5", num);
  }
}
const result = size.fileFinishedImporting("modules/discord_md5/native/DiscordMd5Native.tsx");

export default DiscordMd5Native;
