// Module ID: 15145
// Function ID: 15146
// Name: useGameNameAndCoverImage
// Dependencies: [9468, 1114, 2]
// Exports: default

// Module 15145 (useGameNameAndCoverImage)
import useGame from "useGame" /* 9468 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/games/hooks/useGameNameAndCoverImage.tsx");

export default function useGameNameAndCoverImage(arg0, arg1, PX_24) {
  let iconURL;
  let name;
  let num = PX_24;
  const obj = useGame;
  const game = obj.useGame(arg0);
  const data = game.data;
  let coverURL;
  const isLoading = game.isLoading;
  if (data != null) {
    coverURL = data.getCoverURL(num);
  }
  if (coverURL == null) {
    coverURL = null;
  }
  const obj2 = { coverImageUrl: coverURL, iconImageUrl: iconURL, gameName: name, hasGameData: null != data, isLoading };
  iconURL = undefined;
  if (data != null) {
    const getIconURL = data.getIconURL;
    if (num == null) {
      num = 256;
    }
    iconURL = getIconURL(num);
  }
  if (iconURL == null) {
    iconURL = null;
  }
  name = undefined;
  if (data != null) {
    name = data.name;
  }
  if (name == null) {
    name = arg1;
  }
  if (name == null) {
    const intl = tmp(1114).intl;
    name = intl.string(tmp(1114).t.GIWFlF);
  }
  return obj2;
};
