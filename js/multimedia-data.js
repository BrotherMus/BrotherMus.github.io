/*
 * Multimedia showcase on the homepage (#video-work and #design-work).
 * Videos: use a YouTube id (thumbnail and player load from YouTube), or a local `src` + `poster`
 * under assets/multimedia/video/. Players only load when clicked.
 * Designs: each design lists its page images under assets/multimedia/design/ (full size + thumbnail).
 * A page may have a `caption` (shown in the full-size viewer instead of "page n of m").
 * Empty groups are not rendered. Add onsite event videos to the 'events' group when ready.
 * The Goolee YouTube videos were removed on 24 Nov 2026 (kept in _archive/2026-11-24-goolee-youtube-videos/);
 * The VR Goolee launch video was removed on 4 Dec 2026 (entry kept in _archive/2026-12-04-vr-goolee-video/;
 * the video files stay in assets/multimedia/video/). Video work now shows only the playlist.
 * `moreUrl` points to Mus'ab's "VIDEO EDITING" playlist (videos edited without AI).
 * `moreThumb` is the YouTube id of the video whose thumbnail is the playlist cover (its first video,
 * "VIDEO EDIT CAPCUT EVENT", as of 4 Dec 2026). Change it if the playlist order changes.
 */
window.MULTIMEDIA_VIDEOS = {
  moreUrl: 'https://www.youtube.com/playlist?list=PLH0OThhNIQqc',
  moreThumb: '-jVLgLBBqIQ',
  moreLabel: 'Watch the playlist',
  moreTitle: 'All my video editing in one playlist',
  moreText: 'The videos I edited myself, without AI, collected in one YouTube playlist.',
  groups: [
    {
      // Mus'ab's top picks from the playlist (4 Dec 2026). Titles are his descriptions; the YouTube titles are
      // "VIDEO EDIT CAPCUT EVENT", "KUIH KESUKAAN (EDISI RAYA MEME)" and "kucing main goolee".
      id: 'top-picks',
      title: 'Top picks',
      videos: [
        { youtube: '-jVLgLBBqIQ', title: 'CapCut template edit' },
        { youtube: '99TGbADH3Rg', title: 'Raya video, edited by hand' },
        { youtube: 'jLLHyRMHGlg', title: 'AI video with hand editing' }
      ]
    },
    {
      id: 'events',
      title: 'Onsite events',
      videos: []
    }
  ]
};

window.MULTIMEDIA_DESIGNS = {
  credit: 'Designed by Mus’ab for Goolee',
  designs: [
    {
      // Added 4 Dec 2026. Mus'ab traced the board by hand in Adobe Illustrator from a photo of the real board.
      // On the Unseen Mind Quest bunting only the board illustration is his; the rest was designed by others.
      id: 'b-goolee-board-vector',
      title: 'B-Goolee board vector',
      note: 'Traced by hand in Illustrator',
      pages: [
        { src: 'assets/multimedia/design/b-goolee-board-vector.webp', thumb: 'assets/multimedia/design/b-goolee-board-vector-thumb.webp', caption: 'Vector, traced by hand in Adobe Illustrator', alt: 'Vector illustration of the B-Goolee wooden board game with red, yellow, blue and green pieces' },
        { src: 'assets/multimedia/design/b-goolee-board-photo.webp', thumb: 'assets/multimedia/design/b-goolee-board-photo-thumb.webp', caption: 'The photo I traced from', alt: 'Photo of the real B-Goolee wooden board with coloured pieces on a table' },
        { src: 'assets/multimedia/design/unseen-mind-quest-bunting.webp', thumb: 'assets/multimedia/design/unseen-mind-quest-bunting-thumb.webp', caption: 'Unseen Mind Quest event bunting: the board is my work, the rest of the bunting was designed by others', alt: 'Unseen Mind Quest bunting, 5 January 2026 at Perpustakaan Kuala Lumpur, with the B-Goolee board illustration at the bottom' }
      ]
    },
    {
      id: 'appsgoolee-brochure',
      title: 'AppsGoolee brochure',
      note: 'Made for MDEC',
      pages: [
        { src: 'assets/multimedia/design/appsgoolee-brochure-1.webp', thumb: 'assets/multimedia/design/appsgoolee-brochure-1-thumb.webp', alt: 'AppsGoolee brochure cover: Turn Thinking Into Fun' },
        { src: 'assets/multimedia/design/appsgoolee-brochure-2.webp', thumb: 'assets/multimedia/design/appsgoolee-brochure-2-thumb.webp', alt: 'AppsGoolee brochure page: Driven by Innovation, Empowering Thinkers' },
        { src: 'assets/multimedia/design/appsgoolee-brochure-3.webp', thumb: 'assets/multimedia/design/appsgoolee-brochure-3-thumb.webp', alt: 'AppsGoolee brochure page: Recognition and Achievements' },
        { src: 'assets/multimedia/design/appsgoolee-brochure-4.webp', thumb: 'assets/multimedia/design/appsgoolee-brochure-4-thumb.webp', alt: 'AppsGoolee brochure back cover: A World Where Everyone Think Better' }
      ]
    },
    {
      id: 'goolee-bunting',
      title: 'Goolee bunting',
      note: 'Made for MDEC',
      pages: [
        { src: 'assets/multimedia/design/goolee-bunting.webp', thumb: 'assets/multimedia/design/goolee-bunting-thumb.webp', alt: 'Goolee bunting: Level Up Your Strategic Thinking The Fun Way, 180+ levels' }
      ]
    }
  ]
};
