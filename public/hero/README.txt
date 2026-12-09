Background loop for the landing-page hero (components/sections/HeroVideo.tsx).
Not part of the /media gallery — that one lives in public/media/videos.

  video-hero-wide.mp4     1920x816, desktop / landscape
  video-hero-square.mp4   720x720 centre crop, portrait phones
  video-hero-poster.jpg   first frame, shown until the video plays

Current clip: "Submit" music video, only the shots that show the whole
band, spliced at the video's own cuts (14.3 s):
  178.25-182.10, 192.50-193.93, 198.50-201.57, 208.50-214.43
The 3840x2160 source is
cropped to 2.35:1 *above* centre (crop=3840:1632:0:100) so the band logo
burned into the bottom-right corner falls outside the frame, then scaled
to 1920x816 before the commands below.

Nothing here is transcoded at build time. To replace the clip, export a
10-20 s cut at 1920x816 and encode all three from it:

  ffmpeg -i in.mp4 -map 0:v:0 -an -map_metadata -1 -vf format=yuv420p \
    -c:v libx264 -crf 32 -preset veryslow -movflags +faststart video-hero-wide.mp4

  ffmpeg -i in.mp4 -map 0:v:0 -an -map_metadata -1 \
    -vf "crop=816:816,scale=720:720,format=yuv420p" \
    -c:v libx264 -crf 31 -preset veryslow -movflags +faststart video-hero-square.mp4

  ffmpeg -i in.mp4 -frames:v 1 -vf scale=1280:-2 -q:v 6 video-hero-poster.jpg

The high CRF is deliberate: the hero lays a 45-92 % dark gradient and a
halftone over the footage, which hides the compression.
