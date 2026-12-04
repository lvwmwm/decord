// Module ID: 5455
// Function ID: 5456
// Name: Video
// Dependencies: [5456, 2]

// Module 5455 (Video)
import DirectVideoDefault from "DirectVideo" /* 5456 */;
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
