// Module ID: 14927
// Function ID: 14928
// Name: UserProfileGameCoverGrid
// Dependencies: [19, 17, 21, 5188, 14871, 14926, 2]
// Exports: default

// Module 14927 (UserProfileGameCoverGrid)
import react_native from "react-native" /* 17 */;
import UserProfileGameWidgetConstants from "UserProfileGameWidgetConstants" /* 14871 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5188 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let react = react_mod;
const View = react_native.View;
({ jsx: closure_4, Fragment: hasOwnProperty, jsxs: metroRequire } = Fragment);
let obj = { grid: obj2, cover: { flexGrow: 1 } };
obj2 = { flexDirection: "row", flexWrap: "wrap", gap: UserProfileGameWidgetConstants.GAME_COVER_GRID_GAP };
let closure_7 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileGameCoverGrid.tsx");

export default function UserProfileGameCoverGrid(coverWidth) {
  let columns;
  let cover;
  let disableInteraction;
  let expanded;
  let games;
  let hiddenCount;
  let toggleExpanded;
  coverWidth = coverWidth.coverWidth;
  ({ renderCover: dependencyMap, disableInteraction } = coverWidth);
  ({ games, columns } = coverWidth);
  const tmp = closure_7();
  react = tmp;
  let obj = coverWidth(14926);
  const expandableItems = obj.useExpandableItems(games, 2 * columns);
  const visibleItems = expandableItems.visibleItems;
  let items = [tmp.cover, coverWidth];
  ({ hiddenCount, expanded, toggleExpanded } = expandableItems);
  const style = react.useMemo(() => {
    const items = [cover.cover, ];
    const obj = { flexBasis: coverWidth - 1, maxWidth: coverWidth };
    items[1] = obj;
    return items;
  }, items);
  const children = [, ];
  const obj2 = {
    style: tmp.grid,
    children: visibleItems.map((gameId) => {
      const obj = { style, children: dependencyMap(gameId) };
      return React3(View, obj, gameId.gameId);
    })
  };
  children[0] = closure_4(style, obj2);
  let tmp7Result = !disableInteraction;
  const tmp2 = coverWidth;
  const tmp5 = closure_6;
  const tmp6 = closure_5;
  const tmp7 = closure_4;
  if (tmp7Result) {
    const obj3 = { expanded, hiddenCount, onPress: toggleExpanded };
    tmp7Result = tmp7(tmp2(14926).WidgetViewMoreButton, obj3);
  }
  children[1] = tmp7Result;
  return tmp5(tmp6, { children });
};
