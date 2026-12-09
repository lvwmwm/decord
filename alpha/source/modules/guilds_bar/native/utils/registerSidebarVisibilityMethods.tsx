// Module ID: 18365
// Function ID: 18366
// Name: registerSidebarVisibilityMethods
// Dependencies: [9687, 5075, 6060, 2]
// Exports: registerFastListChannelVisibilityMethod, registerGuildVisibilityMethod

// Module 18365 (registerSidebarVisibilityMethods)
import SortedGuildStore2 from "SortedGuildStore" /* 6060 */;
import SidebarVisibilityMethodStore from "SidebarVisibilityMethodStore" /* 9687 */;
import GuildStore from "GuildStore" /* 5075 */;
import size from "module_2" /* 2 */;

const SortedGuildStore = SortedGuildStore2;
let set;

let _window;
let map;
({ setGetVisibleChannelIds: _window, setGetVisibleGuildIds: map } = SidebarVisibilityMethodStore);
const GuildsNodeType = SortedGuildStore2.GuildsNodeType;
const result = size.fileFinishedImporting("modules/guilds_bar/native/utils/registerSidebarVisibilityMethods.tsx");

export function registerGuildVisibilityMethod(fastListRef) {
  const current = fastListRef.current;
  if (null != current) {
    let tmp = closure_1;
    let tmp2 = closure_1(function getVisibleGuildIds() {
      let constants;
      if (null == current) {
        return [];
      } else {
        let num;
        const items = obj.getItems();
        const scrollPosition = obj.getScrollPosition();
        if (current.containerSize > 0) {
          num = obj.containerSize;
        } else {
          num = obj.props.chunkBase;
          if (num == null) {
            num = 0;
          }
        }
        let tmp = GuildStore;
        const guilds = GuildStore.getGuilds();
        let tmp2 = SortedGuildStore;
        const guildsTree = SortedGuildStore.getGuildsTree();
        const tmp3 = globalThis;
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set();
        let item = items.forEach((recyclerKey) => {
          let tmp;
          const element = node.getNode(recyclerKey.recyclerKey);
          if (undefined !== element) {
            const layoutStart = recyclerKey.layoutStart;
            let tmp2 = layoutStart + recyclerKey.layoutSize >= closure_0;
            if (tmp2) {
              tmp2 = layoutStart <= tmp + num;
            }
            if (tmp2) {
              let children;
              if (element.type === constants.FOLDER) {
                children = element.children;
              } else {
                children = [element];
              }
              const item = children.forEach((type) => {
                const tmp = type.type === set.GUILD && type.id in closure_1_2;
                if (tmp) {
                  set.add(type.id);
                }
              });
            }
          }
        });
        const _Array = Array;
        return Array.from(set);
      }
    });
  }
}
export function registerFastListChannelVisibilityMethod(ref, guildChannels) {
  const _window = guildChannels;
  const current = ref.current;
  if (null != current) {
    const tmp = React;
    React(function getVisibleChannelIds() {
      let containerSize;
      if (null == containerSize) {
        return [];
      } else {
        const items = obj.getItems();
        let channelFromSectionRow = obj.getScrollPosition();
        containerSize = obj.containerSize;
        const items1 = [];
        const item = items.forEach((section) => {
          try {
            try {
              channelFromSectionRow = channelFromSectionRow.getChannelFromSectionRow(section.section, section.item);
              let channel;
              if (channelFromSectionRow != null) {
                channel = channelFromSectionRow.channel;
              }
            } catch (err) {
            }
            if (null != tmp) {
              const layoutStart = section.layoutStart;
              const tmp10 = layoutStart + section.layoutSize >= channelFromSectionRow && layoutStart <= tmp9 + containerSize;
              if (tmp10) {
                items1.push(tmp.id);
              }
            }
          } catch (tmp15) {
            if (null != tmp) {
              throw tmp15;
            }
          }
        });
        return items1;
      }
    });
  }
}
