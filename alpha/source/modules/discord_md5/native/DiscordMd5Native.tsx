// Module ID: 6765
// Function ID: 6766
// Name: DiscordMd5Native
// Dependencies: [6766, 1150, 2]

// Module 6765 (DiscordMd5Native)
import react_nativeDefault from "react-native" /* 1150 */;
import DiscordMd5 from "DiscordMd5" /* 6766 */;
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
