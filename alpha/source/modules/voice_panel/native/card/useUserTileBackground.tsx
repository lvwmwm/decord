// Module ID: 19955
// Function ID: 19956
// Name: useUserTileBackground
// Dependencies: [8757, 8784, 2]
// Exports: default

// Module 19955 (useUserTileBackground)
import DominantColorUtils from "DominantColorUtils" /* 8757 */;
import useProfileTileGradientDefault from "useProfileTileGradient" /* 8784 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/voice_panel/native/card/useUserTileBackground.tsx");

export default function useUserTileBackground(arg0) {
  let _location;
  let avatarURI;
  let guildId;
  let str;
  let userId;
  ({ userId, guildId, avatarURI, location: _location } = arg0);
  const obj = DominantColorUtils;
  const dominantColorFromImage = obj.useDominantColorFromImage(avatarURI);
  const tmp2 = useProfileTileGradientDefault({ userId, guildId, location: _location });
  const obj2 = { gradientStops: tmp2, backgroundColor: str };
  str = "transparent";
  if (null == tmp2) {
    str = dominantColorFromImage;
  }
  return obj2;
};
