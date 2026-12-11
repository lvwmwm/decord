// Module ID: 9606
// Function ID: 9607
// Name: GameProfileGameClaimCta
// Dependencies: [5, 19, 1071, 21, 9408, 9607, 9611, 2123, 5776, 1113, 2]
// Exports: default

// Module 9606 (GameProfileGameClaimCta)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c1;

const RelativeMarketingURLs = Constants.RelativeMarketingURLs;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileGameClaimCta.tsx");

export default function GameProfileGameClaimCta(trackAction) {
  let game;
  let hideClaim;
  trackAction = trackAction.trackAction;
  ({ game, hideClaim } = trackAction);
  const items = [trackAction];
  const linkedApplications = game.linkedApplications;
  let flag;
  const callback = react.useCallback(_asyncToGenerator(async (arg0, value) => {
    let v1;
    let v3;
    if (trackAction === 2) {
      trackAction = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        trackAction = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            trackAction = 3;
            throw value;
          } else if (arg0 === 2) {
            trackAction = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            trackAction(trackAction(dependencyMap[4]).GameProfileTrackActionActions.ClaimGame);
            const obj5 = c1(dependencyMap[5]);
            c1 = 1;
            trackAction = 1;
            const obj4 = { value: obj5.redirectDeveloperPortalWithHandoffToken(constants.DEVELOPER_PORTAL_APPLICATIONS_GAME_IDENTITY, trackAction(dependencyMap[6]).LoginHandoffSource.GAME_CLAIM), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          trackAction = 3;
          throw value;
        } else if (arg0 === 2) {
          trackAction = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          trackAction = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp4) {
        trackAction = 3;
        throw tmp4;
      }
    }
  }), items);
  if (linkedApplications != null) {
    flag = linkedApplications.some((type) => type.type === trackAction(dependencyMap[7]).GameLinkTypes.OFFICIAL);
  }
  if (flag == null) {
    flag = false;
  }
  let tmp2 = null;
  if (!hideClaim) {
    tmp2 = null;
    if (!flag) {
      const tmp4 = trackAction;
      const Button = trackAction(5776).Button;
      const intl = trackAction(1113).intl;
      tmp2 = <Button variant="secondary" size="md" text={intl.string(trackAction(1113).t["mqg+to"])} onPress={callback} />;
    }
  }
  return tmp2;
};
