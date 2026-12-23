// Module ID: 5627
// Function ID: 5628
// Name: Video
// Dependencies: [5628, 2]

// Module 5627 (Video)
import DirectVideoDefault from "DirectVideo" /* 5628 */;
import size from "module_2" /* 2 */;

class Video {
  constructor(arg0) {
    return DirectVideoDefault(arg0, Video.onContainerResized);
  }
}
Video.onContainerResized = () => {

};
const result = size.fileFinishedImporting("../discord_common/js/packages/media-engine/native/ui/Video.tsx");

export default Video;
