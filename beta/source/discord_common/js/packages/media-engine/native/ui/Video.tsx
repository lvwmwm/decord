// Module ID: 5476
// Function ID: 5477
// Name: Video
// Dependencies: [5477, 2]

// Module 5476 (Video)
import DirectVideoDefault from "DirectVideo" /* 5477 */;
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
