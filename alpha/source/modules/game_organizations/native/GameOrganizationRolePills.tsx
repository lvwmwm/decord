// Module ID: 21020
// Function ID: 21021
// Name: GameOrganizationRolePills
// Dependencies: [19, 17, 21, 5299, 2]
// Exports: default

// Module 21020 (GameOrganizationRolePills)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const View = react_native.View;
const jsx = Fragment.jsx;
let closure_2 = createStyles.createStyles({ roles: { flexDirection: "row", flexWrap: "wrap" } });
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationRolePills.tsx");

export default function GameOrganizationRolePills(children) {
  return <View style={closure_2().roles} accessibilityRole="list">{arg0.children}</View>;
};
