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
    },
    {
      // Added 7 Dec 2026 from the Double Scape Creative portfolio (Mus'ab made them). Edited with AI tools, finished by hand.
      // `vertical: true` shows the group as tall 9:16 reels.
      id: 'motion-graphics',
      title: 'Motion graphics',
      vertical: true,
      videos: [
        { src: 'assets/multimedia/video/amzah-pet-care-ad.mp4', poster: 'assets/multimedia/video/amzah-pet-care-ad.webp', title: 'Amzah Pet Care: "Siapa Nak Jaga?"', note: 'Client ad with motion text and chat bubbles' },
        { src: 'assets/multimedia/video/intisari-bisnes-platform-fees.mp4', poster: 'assets/multimedia/video/intisari-bisnes-platform-fees.webp', title: 'Intisari Bisnes: platform fees', note: 'Animated explainer with charts' },
        { src: 'assets/multimedia/video/intisari-islamik-check-before-forward.mp4', poster: 'assets/multimedia/video/intisari-islamik-check-before-forward.webp', title: 'Intisari Islamik: check before you forward', note: 'Animated chat-style video' },
        { src: 'assets/multimedia/video/intisari-islamik-calm-heart.mp4', poster: 'assets/multimedia/video/intisari-islamik-calm-heart.webp', title: 'Intisari Islamik: a calm heart', note: 'Kinetic captions' }
      ]
    },
    {
      // AI video generation, edited into a story with captions. (The "cats playing Goolee" AI clip is already in Top picks.)
      id: 'ai-video-ads',
      title: 'AI video ad',
      vertical: true,
      videos: [
        { src: 'assets/multimedia/video/b-goolee-ai-ad.mp4', poster: 'assets/multimedia/video/b-goolee-ai-ad.webp', title: 'B-Goolee product ad', note: 'Made with AI video, edited into a story' }
      ]
    },
    {
      // BuyWithAbe: Mus'ab's own TikTok shop brand. Each video is made with AI clips, an AI voiceover in Malay and
      // automatic editing. Newest first (posted 11 to 29 Nov 2026).
      id: 'ai-product-videos',
      title: 'AI product videos · BuyWithAbe',
      vertical: true,
      videos: [
        { src: 'assets/multimedia/video/buywithabe-led-display-fan.mp4', poster: 'assets/multimedia/video/buywithabe-led-display-fan.webp', title: 'LED Display Fan', note: 'TikTok · 29 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-foldable-wireless-headphones.mp4', poster: 'assets/multimedia/video/buywithabe-foldable-wireless-headphones.webp', title: 'Foldable Wireless Headphones', note: 'TikTok · 28 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-3-in-1-selfie-stick.mp4', poster: 'assets/multimedia/video/buywithabe-3-in-1-selfie-stick.webp', title: '3-in-1 Selfie Stick', note: 'TikTok · 27 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-2-in-1-camera-fan.mp4', poster: 'assets/multimedia/video/buywithabe-2-in-1-camera-fan.webp', title: '2-in-1 Camera Fan', note: 'TikTok · 26 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-bluetooth-earbuds.mp4', poster: 'assets/multimedia/video/buywithabe-bluetooth-earbuds.webp', title: 'Bluetooth Earbuds', note: 'TikTok · 25 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-ai-tracking-tripod.mp4', poster: 'assets/multimedia/video/buywithabe-ai-tracking-tripod.webp', title: 'AI Tracking Tripod', note: 'TikTok · 24 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-mini-fan-6000mah.mp4', poster: 'assets/multimedia/video/buywithabe-mini-fan-6000mah.webp', title: 'Mini Fan 6000mAh', note: 'TikTok · 23 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-clip-on-phone-holder.mp4', poster: 'assets/multimedia/video/buywithabe-clip-on-phone-holder.webp', title: 'Clip-on Phone Holder', note: 'TikTok · 18 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-universal-travel-adapter.mp4', poster: 'assets/multimedia/video/buywithabe-universal-travel-adapter.webp', title: 'Universal Travel Adapter', note: 'TikTok · 17 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-neck-phone-holder.mp4', poster: 'assets/multimedia/video/buywithabe-neck-phone-holder.webp', title: 'Neck Phone Holder', note: 'TikTok · 16 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-pocket-mini-fan.mp4', poster: 'assets/multimedia/video/buywithabe-pocket-mini-fan.webp', title: 'Pocket Mini Fan', note: 'TikTok · 15 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-octopus-phone-grip.mp4', poster: 'assets/multimedia/video/buywithabe-octopus-phone-grip.webp', title: 'Octopus Phone Grip', note: 'TikTok · 14 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-silent-wireless-mouse.mp4', poster: 'assets/multimedia/video/buywithabe-silent-wireless-mouse.webp', title: 'Silent Wireless Mouse', note: 'TikTok · 13 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-rotating-phone-stand.mp4', poster: 'assets/multimedia/video/buywithabe-rotating-phone-stand.webp', title: 'Rotating Phone Stand', note: 'TikTok · 12 Nov 2026' },
        { src: 'assets/multimedia/video/buywithabe-mini-power-bank.mp4', poster: 'assets/multimedia/video/buywithabe-mini-power-bank.webp', title: 'Mini Power Bank', note: 'TikTok · 11 Nov 2026' }
      ]
    }
  ]
};

window.MULTIMEDIA_DESIGNS = {
  credit: 'Designed by Mus’ab for Goolee',
  designs: [
    {
      // Added 7 Dec 2026. Mus'ab made this one himself in Canva, no AI. Portrait version first, then the landscape one
      // (its thumbnail is letterboxed on navy so the tile does not crop it).
      id: 'appsgoolee-promo-poster',
      title: 'AppsGoolee promo poster',
      note: 'Made in Canva',
      pages: [
        { src: 'assets/multimedia/design/appsgoolee-promo-poster-1.webp', thumb: 'assets/multimedia/design/appsgoolee-promo-poster-1-thumb.webp', caption: 'Portrait version', alt: 'Goolee promo poster: Train Your Mind Through Play, with the app on a tablet and two phones and Google Play and App Store buttons' },
        { src: 'assets/multimedia/design/appsgoolee-promo-poster-2.webp', thumb: 'assets/multimedia/design/appsgoolee-promo-poster-2-thumb.webp', caption: 'Landscape version', alt: 'Wide Goolee promo poster with the app icon, four skill icons and the game on a tablet and two phones' }
      ]
    },
    {
      // Added 7 Dec 2026. The next three were designed with AI image tools (Mus'ab's note: "guna AI").
      id: 'unikl-unity-training-bunting',
      title: 'UniKL Unity Training bunting',
      note: 'Made with AI',
      pages: [
        { src: 'assets/multimedia/design/unikl-unity-training-bunting.webp', thumb: 'assets/multimedia/design/unikl-unity-training-bunting-thumb.webp', alt: 'UniKL Unity Training bunting for a two-day course on 27 and 28 June 2026 at UniKL MIIT, with UniKL and Goolee logos' }
      ]
    },
    {
      id: 'menangi-hati-si-dia',
      title: 'Menangi Hati Si Dia workshop poster',
      note: 'Made with AI · 3 versions',
      pages: [
        { src: 'assets/multimedia/design/menangi-hati-si-dia-1.webp', thumb: 'assets/multimedia/design/menangi-hati-si-dia-1-thumb.webp', caption: 'Version 1', alt: 'Red and white workshop poster: Kenali dan fahami cara memenangi Hati Si Dia, Solusi Ziemans, RM95' },
        { src: 'assets/multimedia/design/menangi-hati-si-dia-2.webp', thumb: 'assets/multimedia/design/menangi-hati-si-dia-2-thumb.webp', caption: 'Version 2', alt: 'Navy and red workshop poster: Hati Si Dia, Menangilah hati mereka bukan perangi mereka, RM95' },
        { src: 'assets/multimedia/design/menangi-hati-si-dia-3.webp', thumb: 'assets/multimedia/design/menangi-hati-si-dia-3-thumb.webp', caption: 'Version 3', alt: 'Cream and maroon workshop poster: Hati Si Dia, Solusi Ziemans, one-day workshop at Goolee Academy' }
      ]
    },
    {
      id: 'kemas-young-thinkers',
      title: 'Raising KEMAS Young Thinkers poster',
      note: 'Made with AI',
      pages: [
        { src: 'assets/multimedia/design/kemas-young-thinkers.webp', thumb: 'assets/multimedia/design/kemas-young-thinkers-thumb.webp', alt: 'Raising KEMAS Young Thinkers: The Fun Way with B-Goolee, a programme poster for KEMAS Perak kindergartens' }
      ]
    },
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
