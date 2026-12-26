// Module ID: 19603
// Function ID: 19604
// Name: ConjureActiveUsersFacepile
// Dependencies: [19, 21, 19604, 15997, 1189, 5598, 2]
// Exports: default

// Module 19603 (ConjureActiveUsersFacepile)
import Fragment from "Fragment" /* 21 */;
import native from "native" /* 1189 */;
import useConjureOtherActiveUsersDefault from "useConjureOtherActiveUsers" /* 19604 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/conjure/collaborators/native/ConjureActiveUsersFacepile.tsx");

export default function ConjureActiveUsersFacepile(guildId) {
  guildId = guildId.guildId;
  const arr = useConjureOtherActiveUsersDefault(guildId.projectId);
  if (0 === arr.length) {
    return null;
  } else {
    let substr = arr;
    if (arr.length > 3) {
      substr = arr.slice(0, 2);
    }
    const AvatarPile = guildId(15997).AvatarPile;
    return <AvatarPile size={guildId(1189).AvatarSizes.XSMALL} names={arr.map((item) => {
      const obj = guildId(dependencyMap[5]);
      return obj.getName(item);
    })} totalCount={arr.length}>{substr.map((user) => {
      const Avatar = native.Avatar;
      return <Avatar key={arg0.id} size={native.AvatarSizes.XSMALL} user={arg0} guildId={guildId} animate={false} />;
    })}</AvatarPile>;
  }
};
