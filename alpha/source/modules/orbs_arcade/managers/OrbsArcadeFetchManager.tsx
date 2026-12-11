// Module ID: 20965
// Function ID: 20966
// Name: OrbsArcadeFetchManager
// Dependencies: [5436, 502, 17154, 5437, 1088, 17155, 7619, 17160, 17156, 2]

// Module 20965 (OrbsArcadeFetchManager)
import DurationsDefault from "Durations" /* 1088 */;
import OrbsArcadeTypes from "OrbsArcadeTypes" /* 17156 */;
import OrbsArcadeActionCreators from "OrbsArcadeActionCreators" /* 17160 */;
import FramesStore from "FramesStore" /* 5436 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import OrbsArcadeStore from "OrbsArcadeStore" /* 17154 */;
import FramesConstants from "FramesConstants" /* 5437 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7619 */;
import size from "module_2" /* 2 */;

let applicationId, frame, gameStateForGame, map;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let tmp;
const OrbsArcadeRewardUtils = tmp(17155);
({ getFrameLaunchParams: hasOwnProperty, MAIN_SURFACE: metroRequire, makeFrameId: metroImportDefault } = FramesConstants);
const MINUTE = DurationsDefault.Millis.MINUTE;
let closure_9 = 5 * DurationsDefault.Millis.MINUTE;
let closure_10 = 5 * DurationsDefault.Millis.MINUTE;
const DAY = DurationsDefault.Millis.DAY;
class OrbsArcadeFetchManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    require = applyArgumentsResult;
    applyArgumentsResult.reconnectRefetchTimerId = null;
    applyArgumentsResult.refetchTimerId = null;
    applyArgumentsResult.scheduledBoundaryAt = null;
    applyArgumentsResult.lastLocaleRefetchAt = 0;
    applyArgumentsResult.isRefetchOwed = false;
    applyArgumentsResult.isPlaying = false;
    applyArgumentsResult.handlePostConnectionOpen = function handlePostConnectionOpen() {
      window.clearTimeout(require.reconnectRefetchTimerId);
      const tmp = require;
      if (require.hasFetched()) {
        const _window = window;
        const _Math = Math;
        const _Math2 = Math;
        tmp.reconnectRefetchTimerId = window.setTimeout(() => closure_1_0.refetch(), Math.floor(Math.random() * MINUTE));
      }
    };
    applyArgumentsResult.handleUserSettingsProtoUpdate = function handleUserSettingsProtoUpdate(settings) {
      let tmp = !("localization" in settings.settings.proto);
      const wasSaved = settings.wasSaved;
      if (!tmp) {
        tmp = !settings.partial;
      }
      if (!tmp) {
        tmp = wasSaved;
      }
      if (!tmp) {
        tmp = !require.hasFetched();
      }
      if (!tmp) {
        const _Date = Date;
        tmp = Date.now() - require.lastLocaleRefetchAt <= closure_9;
      }
      if (!tmp) {
        const _Date2 = Date;
        require.lastLocaleRefetchAt = Date.now();
        require.refetch();
      }
    };
    applyArgumentsResult.handleGameStateUpdate = function handleGameStateUpdate(arg0) {
      let game_id;
      let game_state;
      ({ game_id, game_state } = arg0);
      const obj = OrbsArcadeTypes;
      const result = obj.orbsArcadeGameStateFromServer(game_state);
      const game = OrbsArcadeStore.getGame(game_id);
      let flag = false;
      if (null != game) {
        let tmp5 = null != game.endsAt;
        const versionId = game.versionId;
        const gameVersionId = result.gameVersionId;
        if (tmp5) {
          const _Date = Date;
          const _Date2 = Date;
          const parsed = Date.parse(game.endsAt);
          tmp5 = parsed <= Date.now();
        }
        let tmp8 = versionId !== gameVersionId;
        if (!tmp8) {
          let result1 = !tmp5;
          if (result1) {
            const tmpResult = OrbsArcadeRewardUtils;
            result1 = tmpResult.isOrbsArcadeEnrollmentOver(result);
          }
          tmp8 = result1;
        }
        flag = tmp8;
      }
      if (flag) {
        require.refetch();
      }
    };
    applyArgumentsResult.handleClaimRewardsSuccess = function handleClaimRewardsSuccess(gameState) {
      let gameId;
      let userId;
      gameState = gameState.gameState;
      ({ userId, gameId } = gameState);
      let tmp = userId === AuthenticationStore.getId();
      if (tmp) {
        const game = OrbsArcadeStore.getGame(gameId);
        let flag = false;
        if (null != game) {
          let tmp5 = null != game.endsAt;
          const versionId = game.versionId;
          const gameVersionId = gameState.gameVersionId;
          if (tmp5) {
            const _Date = Date;
            const _Date2 = Date;
            const parsed = Date.parse(game.endsAt);
            tmp5 = parsed <= Date.now();
          }
          let tmp8 = versionId !== gameVersionId;
          if (!tmp8) {
            let result = !tmp5;
            if (result) {
              const obj = OrbsArcadeRewardUtils;
              result = obj.isOrbsArcadeEnrollmentOver(gameState);
            }
            tmp8 = result;
          }
          flag = tmp8;
        }
        tmp = flag;
      }
      if (tmp) {
        require.refetch();
      }
    };
    applyArgumentsResult.handleFetchGamesSuccess = function handleFetchGamesSuccess(userId) {
      if (userId.userId === AuthenticationStore.getId()) {
        require.isRefetchOwed = false;
      }
    };
    applyArgumentsResult.handleFetchGamesFailure = function handleFetchGamesFailure(retryAt) {
      retryAt = retryAt.retryAt;
      let isRefetchOwed = retryAt.userId === AuthenticationStore.getId() && require.isRefetchOwed && null != retryAt;
      if (isRefetchOwed) {
        const orbsArcadeGames = OrbsArcadeStore.orbsArcadeGames;
        isRefetchOwed = !orbsArcadeGames.some((applicationId) => {
          applicationId = applicationId.applicationId;
          if (null == applicationId) {
            return false;
          } else {
            frame = frame.getFrame(closure_1_7(applicationId, closure_1_6));
            let tmp6 = null != frame;
            if (tmp6) {
              const tmp8 = closure_1_5(frame);
              let customId;
              if (tmp8 != null) {
                customId = tmp8.customId;
              }
              tmp6 = customId === tmp;
            }
            return tmp6;
          }
        });
      }
      if (isRefetchOwed) {
        const _window = window;
        window.clearTimeout(require.refetchTimerId);
        const _window2 = window;
        const _Math = Math;
        const _Date = Date;
        require.refetchTimerId = window.setTimeout(() => closure_1_0.refetch(), Math.max(retryAt - Date.now(), 0));
      }
    };
    applyArgumentsResult.handleFramesStoreChange = function handleFramesStoreChange() {
      let isPlaying = require.isPlaying;
      const orbsArcadeGames = OrbsArcadeStore.orbsArcadeGames;
      require.isPlaying = orbsArcadeGames.some((applicationId) => {
        applicationId = applicationId.applicationId;
        if (null == applicationId) {
          return false;
        } else {
          frame = frame.getFrame(closure_1_7(applicationId, closure_1_6));
          let tmp6 = null != frame;
          if (tmp6) {
            const tmp8 = closure_1_5(frame);
            let customId;
            if (tmp8 != null) {
              customId = tmp8.customId;
            }
            tmp6 = customId === tmp;
          }
          return tmp6;
        }
      });
      if (isPlaying) {
        isPlaying = !obj.isPlaying;
      }
      if (isPlaying) {
        const tmp = obj.isRefetchOwed || obj.hasPassedScheduledBoundary();
        isPlaying = tmp;
      }
      if (isPlaying) {
        require.refetch();
      }
    };
    applyArgumentsResult.handleLogout = function handleLogout() {
      require.clearTimers();
      require.lastLocaleRefetchAt = 0;
      require.isRefetchOwed = false;
      require.isPlaying = false;
    };
    applyArgumentsResult.handleStoreChange = function handleStoreChange() {
      if (!require.isRefetchOwed) {
        let tmp3 = null;
        if (require.hasFetched()) {
          const tmp4 = globalThis;
          let _Date = Date;
          let closure_0 = Date.now();
          const orbsArcadeGames = OrbsArcadeStore.orbsArcadeGames;
          const flatMapResult = orbsArcadeGames.flatMap((id) => {
            let items3;
            const items = [, , ];
            ({ startsAt: arr[0], endsAt: arr[1] } = id);
            gameStateForGame = gameStateForGame.getGameStateForGame(id.id);
            let expiresAt;
            if (gameStateForGame != null) {
              expiresAt = gameStateForGame.expiresAt;
            }
            items[2] = expiresAt;
            const found = items.filter((item) => null != item);
            const mapped = found.map((item) => Date.parse(item));
            const items1 = [...mapped.filter((item) => item > closure_1_0)];
            if (null != id.windowEndsAt) {
              const _Date = Date;
              const items2 = [Date.parse(id.windowEndsAt)];
              items3 = items2;
            } else {
              items3 = [];
            }
            HermesBuiltin.arraySpread(items1, items3, tmp4);
            return items1;
          });
          let applyResult = null;
          if (flatMapResult.length > 0) {
            const _Math = Math;
            let items = [];
            HermesBuiltin.arraySpread(items, flatMapResult, 0);
            const _Math2 = Math;
            applyResult = HermesBuiltin.apply(min, items, Math);
          }
          tmp3 = applyResult;
        }
        if (tmp3 !== require.scheduledBoundaryAt) {
          if (!require.hasPassedScheduledBoundary()) {
            const _window = window;
            window.clearTimeout(require.refetchTimerId);
            require.refetchTimerId = null;
            require.scheduledBoundaryAt = tmp3;
            if (null != tmp3) {
              const _Math3 = Math;
              const _Math4 = Math;
              const _Date2 = Date;
              const min2 = Math.min;
              const _Math5 = Math;
              const _Math6 = Math;
              const bound = Math.max(tmp3 - Date.now(), 0);
              const _window2 = window;
              require.refetchTimerId = window.setTimeout(() => closure_1_0.refetch(), min2(bound + Math.floor(Math.random() * closure_10), DAY));
            }
          }
        }
      }
    };
    applyArgumentsResult.actions = { POST_CONNECTION_OPEN: applyArgumentsResult.handlePostConnectionOpen, USER_SETTINGS_PROTO_UPDATE: applyArgumentsResult.handleUserSettingsProtoUpdate, ORBS_ARCADE_GAME_STATE_UPDATE: applyArgumentsResult.handleGameStateUpdate, ORBS_ARCADE_CLAIM_REWARDS_SUCCESS: applyArgumentsResult.handleClaimRewardsSuccess, ORBS_ARCADE_FETCH_GAMES_SUCCESS: applyArgumentsResult.handleFetchGamesSuccess, ORBS_ARCADE_FETCH_GAMES_FAILURE: applyArgumentsResult.handleFetchGamesFailure, LOGOUT: applyArgumentsResult.handleLogout };
    map = new Map();
    let result = map.set(OrbsArcadeStore, applyArgumentsResult.handleStoreChange);
    applyArgumentsResult.stores = result.set(FramesStore, applyArgumentsResult.handleFramesStoreChange);
    return applyArgumentsResult;
  }
  hasFetched() {
    return null != OrbsArcadeStore.lastFetchedOrbsArcadeGamesAt;
  }
  refetch() {
    const self = this;
    this.isRefetchOwed = true;
    const orbsArcadeGames = OrbsArcadeStore.orbsArcadeGames;
    if (!orbsArcadeGames.some((applicationId) => {
      applicationId = applicationId.applicationId;
      if (null == applicationId) {
        return false;
      } else {
        frame = frame.getFrame(closure_1_7(applicationId, closure_1_6));
        let tmp6 = null != frame;
        if (tmp6) {
          const tmp8 = closure_1_5(frame);
          let customId;
          if (tmp8 != null) {
            customId = tmp8.customId;
          }
          tmp6 = customId === tmp;
        }
        return tmp6;
      }
    })) {
      const _window = window;
      window.clearTimeout(self.refetchTimerId);
      self.refetchTimerId = null;
      self.scheduledBoundaryAt = null;
      const obj = OrbsArcadeActionCreators;
      const orbsArcadeGames1 = obj.fetchOrbsArcadeGames();
    }
  }
  hasPassedScheduledBoundary() {
    let tmp = null != this.scheduledBoundaryAt;
    if (tmp) {
      const _Date = Date;
      tmp = this.scheduledBoundaryAt <= Date.now();
    }
    return tmp;
  }
  clearTimers() {
    window.clearTimeout(this.reconnectRefetchTimerId);
    window.clearTimeout(this.refetchTimerId);
    this.reconnectRefetchTimerId = null;
    this.refetchTimerId = null;
    this.scheduledBoundaryAt = null;
  }
}
const prototype = OrbsArcadeFetchManager.prototype;
const orbsArcadeFetchManager = new OrbsArcadeFetchManager();
let result = size.fileFinishedImporting("modules/orbs_arcade/managers/OrbsArcadeFetchManager.tsx");

export default orbsArcadeFetchManager;
