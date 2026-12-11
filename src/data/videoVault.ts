export interface VideoSiteRaw {
  name: string;
  url: string;
  starred: boolean;
  description: string;
}

export interface VideoSite extends VideoSiteRaw {
  id: string;
  category: string;
  subcategory: string;
  superstar: boolean;
  tags: string[];
  domain: string;
}

export interface RawCategoryBlock {
  category: string;
  sites?: VideoSiteRaw[];
  subcategories?: Array<{
    subcategory: string;
    sites: VideoSiteRaw[];
  }>;
}

export const RAW_FMHY_VIDEO_CATEGORIES: RawCategoryBlock[] = [
  {
    category: 'Streaming Sites',
    subcategories: [
      {
        subcategory: 'Stream Aggregators',
        sites: [
          { name: 'Moviexo', url: 'https://moviexo.vercel.app/', starred: true, description: '4K / Movies & TV / Multi-Server / Fast UI / Superstar' },
          { name: 'Vumeto', url: 'https://vumeto.live/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Superstar' },
          { name: '7Movies', url: 'https://7movies.mn/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Mirrors / Discord / Telegram / Superstar' },
          { name: 'Catflix', url: 'https://catflix.mov/', starred: true, description: '4K / External Subs / Ad-Toggle / Discord / Superstar' },
          { name: 'PopcornMovies', url: 'https://popcornmovies.st/', starred: true, description: '4K / External Subs / Ad-Toggle / Superstar' },
          { name: 'Atlantic', url: 'https://atlantic.bz/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Discord / Superstar' },
          { name: 'ShuttleTV', url: 'https://shuttletv.pk/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Discord / Superstar' },
          { name: 'SweetFox', url: 'https://sweetfox.st/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Superstar' },
          { name: 'FlyStream', url: 'https://flystream.net/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Reddit / Discord / Superstar' },
          { name: 'CineLite', url: 'https://cinelite.st/', starred: true, description: '4K / Dual Audio / Ad-Toggle / Status / Discord / Superstar' },
          { name: 'Vivarium', url: 'https://vivarium.st/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Discord / Superstar' },
          { name: 'ArrowTV', url: 'https://arrowtv.net/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Superstar' },
          { name: 'Cinejoy', url: 'https://cinejoy.pk/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Superstar' },
          { name: 'Movy', url: 'https://www.movy.sx/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Superstar' },
          { name: 'moanatv.', url: 'https://moanatv.lfmx.app/beta', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Status / Discord' },
          { name: 'Reelix', url: 'https://reelix.ac/', starred: true, description: '4K / External Subs / Ad-Toggle' },
          { name: 'Rive', url: 'https://www.rivestream.app/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Status' },
          { name: 'Sleepy', url: 'https://sleepy.lat/', starred: true, description: '4K / External Subs / Pop up + Redirect Free / Discord' },
          { name: 'MeowTV', url: 'https://meowtv.ru/', starred: true, description: '1080p / Dual Audio / External Subs / Ad-Toggle' },
          { name: 'Flixer', url: 'https://flixer.gd', starred: true, description: '1080p / Ad-Toggle' },
          { name: 'Nexa', url: 'https://nexa.mov/', starred: true, description: '4K / Popup + Redirect Free / Discord' },
          { name: 'Ghostflix', url: 'https://ghostflix.st/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Status / Invite / Telegram' },
          { name: 'dulo', url: 'https://dulo.mov/', starred: true, description: '4K / External Subs / Ad-Toggle / Discord' },
          { name: 'Spacedom', url: 'https://spacedom.live/', starred: true, description: '4K / Dual Audio / Popup + Redirect Free / Discord' },
          { name: 'BingeBang', url: 'https://bingebang.sx/', starred: true, description: '4K / External Subs / Ad-Toggle / Status / Discord' },
          { name: 'Chillflix', url: 'https://chillflix.lol/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Discord' },
          { name: 'Way2Movies', url: 'https://way2movies.vip/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Telegram / Discord' },
        ],
      },
      {
        subcategory: 'P-Stream Forks',
        sites: [
          { name: 'Basement', url: 'https://basement.rest/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Status / Discord' },
          { name: 'Aether', url: 'https://aether.st/', starred: true, description: '4K / Dual Audio / External Subs / Ad-Toggle / Status / Discord' },
        ],
      },
      {
        subcategory: 'Dedicated-Server',
        sites: [
          { name: 'Cno', url: 'https://cno.to/', starred: true, description: '4K / External Subs / Pop up + Redirect Free' },
          { name: 'LE MOVIE', url: 'https://lemovie.site/', starred: true, description: '4K / Dual Audio / Ad-Toggle' },
          { name: 'Bikiniflix', url: 'https://bikiniflix.xyz/', starred: true, description: '4K / Dual Audio / External Subtitles' },
          { name: 'NEPU', url: 'https://nepu.io/', starred: true, description: '4K / Status / Discord' },
          { name: 'EE3', url: 'https://ee3.me/', starred: true, description: '1080p / Pop up + Redirect Free / Invite Codes / Requires Sign-Up' },
          { name: 'PressPlay', url: 'https://pressplayz.top/', starred: true, description: '1080p / External Subs / Discord' },
          { name: 'arc018', url: 'https://arc018.stream/', starred: true, description: '1080p / Popup + Redirect Free' },
        ],
      },
      {
        subcategory: 'Multi-Server',
        sites: [
          { name: '1Waves', url: 'http://1waves.gd/', starred: true, description: '8 Sources / Popup + Redirect Free' },
          { name: 'AniCine', url: 'https://anicine.live/', starred: true, description: '11 Sources / Popup + Redirect Free / Discord' },
          { name: 'Primeshows', url: 'https://www.primeshows.org/', starred: true, description: '9 Sources / Ad-Toggle / Discord' },
          { name: 'ZetMoon', url: 'https://zetmoon.live/', starred: true, description: '39 Sources / Popup + Redirect Free' },
          { name: 'Fireflix', url: 'https://fireflix4.pages.dev/', starred: true, description: '7 Sources' },
        ],
      },
      {
        subcategory: 'Stream Lounges',
        sites: [
          { name: 'MST3K FOREVER-a-thon', url: 'https://www.youtube.com/@MST3K/streams', starred: true, description: 'Mystery Science Theater 3000 Live Streams / Chat' },
          { name: 'RiffTrax Twitch', url: 'https://www.twitch.tv/rifftrax', starred: true, description: 'RiffTrax Live Streams / Chat' },
        ],
      },
      {
        subcategory: 'Free w/ Ads',
        sites: [
          { name: 'Tubi', url: 'https://tubitv.com', starred: true, description: 'Movies / TV / 720p / Downloader / Available Countries' },
          { name: 'Plex', url: 'https://watch.plex.tv/', starred: true, description: 'Movies / TV / 720p' },
          { name: 'Pluto', url: 'https://pluto.tv/', starred: true, description: 'Movies / TV / 720p' },
        ],
      },
      {
        subcategory: 'Video Streaming',
        sites: [
          { name: 'VK', url: 'https://vkvideo.ru/', starred: true, description: 'Video Streaming / Enhancement Extension' },
          { name: 'OK', url: 'https://ok.ru/video', starred: true, description: 'Video Streaming' },
          { name: 'YouTube', url: 'https://www.youtube.com/', starred: true, description: 'Advanced Search / Players / Resources / Download Tools' },
          { name: 'Dailymotion', url: 'https://www.dailymotion.com/', starred: true, description: 'Video Streaming' },
          { name: 'BiliBili', url: 'https://www.bilibili.com/', starred: true, description: 'MikuInvidious / TypeType / BiliBili.tv / Resources / Tools' },
          { name: 'Nico Nico', url: 'https://www.nicovideo.jp/', starred: true, description: 'Desktop or TypeType / GitHub' },
          { name: 'Video Search CSE', url: 'https://cse.google.com/cse?cx=006516753008110874046:6v9mqdaai6q#gsc.tab=0', starred: true, description: 'Multi-Site Video Search' },
        ],
      },
    ],
  },
  {
    category: 'Specialty Streaming',
    sites: [
      { name: 'Vimeo', url: 'https://vimeo.com/watch', starred: true, description: 'Short Films' },
      { name: 'Ubu', url: 'https://ubu.com/film/', starred: true, description: 'Short Films / Avant-Garde' },
      { name: 'RareFilmm', url: 'https://rarefilmm.com/', starred: true, description: 'Rare Movies' },
      { name: 'Kodasusaka', url: 'https://kodasusaka.com/movies', starred: true, description: 'Rare / Classic Japanese Movies / Some NSFW' },
    ],
    subcategories: [
      {
        subcategory: 'Anime Streaming',
        sites: [
          { name: 'animepahe', url: 'https://animepahe.pw/', starred: true, description: 'Hard Sub / Dub / Some NSFW / Enhancements / Downloader / Superstar' },
          { name: 'KotoPlay', url: 'https://kotoplay.to/', starred: true, description: 'Sub / Dub / Auto-Next / Backups / Reddit / Telegram / Discord / Superstar' },
          { name: 'Re:ANIME', url: 'https://reanime.cz/', starred: true, description: 'Sub / Dub / Auto-Next / Index / Status / Discord / Superstar' },
          { name: 'Miruro', url: 'https://miruro.to', starred: true, description: 'Hard Subs / Soft Subs / Dub / Auto-Next / Status / Reddit / Discord / Superstar' },
          { name: 'Gotaku', url: 'https://gotaku.to/', starred: true, description: 'Sub / Dub / Auto-Next / Mirrors' },
          { name: 'MKissa', url: 'https://mkissa.to/', starred: true, description: 'Sub / Dub / Discord' },
          { name: 'Ani.pm', url: 'https://anipm.pk/', starred: true, description: 'Sub / Dub / Status / Discord' },
          { name: 'AnimeX', url: 'https://animex.one/', starred: true, description: 'Sub / Dub / Auto-Next / Discord' },
          { name: 'AniLight', url: 'https://anilight.live/', starred: true, description: 'Sub / Dub / Auto-Next / Discord' },
          { name: 'NekoWatch', url: 'https://nekowatch.xyz/', starred: true, description: 'Sub / Dub / Auto-Next / Discord' },
          { name: 'Anidap', url: 'https://anidap.lol', starred: true, description: 'Sub / Dub / Auto-Next / Discord' },
          { name: 'AniXo', url: 'https://anixo.live/', starred: true, description: 'Sub / Dub / Auto-Next / Discord' },
          { name: 'Anistream', url: 'https://anistream.one/', starred: true, description: 'Sub / Dub / Auto-Next / Discord' },
          { name: 'WeebTube', url: 'https://weebtube.cc/', starred: true, description: 'Sub / Dub / Auto-Next / Status / Discord' },
        ],
      },
      {
        subcategory: 'Cartoon Streaming',
        sites: [
          { name: 'WCO', url: 'https://www.wco.tv/', starred: true, description: 'TV / Movies / Anime / Status' },
        ],
      },
      {
        subcategory: 'TV Streaming',
        sites: [
          { name: 'PrimeWire', url: 'https://www.primewire.mov/', starred: true, description: 'TV / Anime / Mostly 3rd Party Hosts / Status / Mirrors' },
          { name: 'Best Series', url: 'https://bstsrs.in/', starred: true, description: 'TV / 3rd Party Hosts' },
          { name: 'NOXX', url: 'https://noxx.gg/', starred: true, description: 'TV / 3rd Party Hosts' },
        ],
      },
      {
        subcategory: 'Drama Streaming',
        sites: [
          { name: 'GoPlay', url: 'https://goplay.su/', starred: true, description: 'Asian Drama / TV / Movies / Discord' },
        ],
      },
      {
        subcategory: 'Classics / Public Domain',
        sites: [
          { name: 'Internet Archive', url: 'https://archive.org/details/moviesandfilms', starred: true, description: 'Classic / Silent Films / Spreadsheet' },
          { name: 'Danish Silent Film', url: 'https://www.stumfilm.dk/en/stumfilm', starred: true, description: 'Danish Silent Film Archive' },
        ],
      },
      {
        subcategory: 'Film Archives',
        sites: [
          { name: 'The Library of Congress', url: 'https://www.loc.gov/film-and-videos/', starred: true, description: 'Movies / Short Films' },
          { name: 'USNationalArchives', url: 'https://www.youtube.com/@USNationalArchives', starred: true, description: 'Movies / Short Films' },
        ],
      },
    ],
  },
  {
    category: 'Live TV / Sports',
    subcategories: [
      {
        subcategory: 'Live TV',
        sites: [
          { name: 'NTV', url: 'https://ntv.st/', starred: true, description: 'TV / Sports / Aggregator / Mirrors / Discord' },
          { name: 'DaddyLive TV', url: 'https://thedaddy.li/', starred: true, description: 'TV / Sports / Telegram' },
          { name: 'Famelack', url: 'https://famelack.com/', starred: true, description: 'TV / Sports / Globe Style' },
          { name: 'EasyWebTV', url: 'https://zhangboheng.github.io/Easy-Web-TV-M3u8/routes/tv.html', starred: true, description: 'TV / Sports' },
        ],
      },
      {
        subcategory: 'Live Sports',
        sites: [
          { name: 'TimStreams', url: 'https://tim-streams.com/', starred: true, description: 'Live Events / Discord' },
          { name: 'StreamCorner', url: 'https://strmcrnr.st/', starred: true, description: 'Live Sports / Mirrors / Status / Discord' },
          { name: 'StreamFree', url: 'https://strmfree.pk/', starred: true, description: 'Live Sports / Mirrors / Discord' },
          { name: 'PPV.ST', url: 'https://ppv.st/', starred: true, description: 'Live Events / Mirrors / Discord' },
          { name: 'SportsBite', url: 'https://sportsbite.org/', starred: true, description: 'Live Sports / Telegram / Discord' },
          { name: 'DaddyLive', url: 'https://thedaddy.li/', starred: true, description: 'Live Sports / Status / Telegram' },
          { name: 'sports4u', url: 'https://sports4u.st/', starred: true, description: 'Live Sports / New' },
        ],
      },
      {
        subcategory: 'Sports Replays',
        sites: [
          { name: 'Basketball Video', url: 'https://basketball-video.com/', starred: true, description: 'Basketball Replays' },
          { name: 'Footballia', url: 'https://footballia.net/', starred: true, description: 'Classic Football Replays' },
          { name: 'Watch-Wrestling.eu', url: 'https://watch-wrestling.eu/', starred: true, description: 'MMA / Wrestling Replays' },
          { name: '1Max', url: 'https://1max.top/', starred: true, description: 'MMA / Wrestling / Boxing Replays' },
          { name: 'Nascar Classics', url: 'https://classics.nascar.com/', starred: true, description: 'Nascar Replays' },
          { name: 'FullRaces', url: 'https://fullraces.com/', starred: true, description: 'Motorsport Replays' },
          { name: '720pier', url: 'https://720pier.ru/', starred: true, description: 'Sports Replays / Torrents' },
        ],
      },
      {
        subcategory: 'IPTV Tools',
        sites: [
          { name: 'Awesome IPTV', url: 'https://github.com/iptv-org/awesome-iptv', starred: false, description: 'IPTV Resources' },
          { name: 'IPTV Playlists', url: 'https://rentry.co/FMHYB64#iptv-playlists', starred: false, description: 'List of Playlists' },
          { name: 'IPTV Surf', url: 'https://iptv.surf/', starred: false, description: 'IPTV Service Guide / Toolkit' },
          { name: 'StreamCheck', url: 'https://search.streamcheck.pro/', starred: false, description: 'IPTV Provider Channel Checker' },
        ],
      },
      {
        subcategory: 'IPTV Players',
        sites: [
          { name: 'ynoTV', url: 'https://tbeezy.github.io/ynotvdoc/', starred: true, description: 'IPTV Player / Windows / Docs / GitHub' },
          { name: 'IPTVNator', url: 'https://4gray.github.io/iptvnator/', starred: true, description: 'IPTV Player / Windows / macOS / Linux / Telegram / GitHub' },
          { name: 'Open TV', url: 'https://github.com/fredolx/open-tv', starred: true, description: 'IPTV Player / Windows / macOS / Linux' },
        ],
      },
    ],
  },
  {
    category: 'Download Sites',
    sites: [
      { name: '111477', url: 'https://rentry.co/FMHYB64#directory-111477', starred: true, description: 'Movies / TV / Anime / Directory / 4K / HEVC / Discord' },
      { name: 'VegaMovies', url: 'https://1vegamovies.baby/', starred: true, description: 'Movies / TV / Anime / 4K / HEVC / Some NSFW / Telegram' },
      { name: 'downloadeverythingfromeverywhere', url: 'https://rentry.co/FMHYB64#defe', starred: true, description: 'Multi-Site Aggregator / Movies / TV / Anime / 4K / HEVC' },
      { name: 'MKV BASE', url: 'https://mkvbase.site/', starred: true, description: 'Movies / TV / Anime / 4K / HEVC / Remuxes / 3D / Telegram' },
      { name: 'DDLBase', url: 'https://ddlbase.com/', starred: true, description: 'Movies / TV / 4K / HEVC / 3D / Remuxes' },
      { name: '4KHDHub', url: 'https://4khdhub.one/', starred: true, description: 'Movies / TV / 4K / HEVC' },
      { name: 'XDMovies', url: 'https://xdmovies.com/', starred: true, description: 'Movies / TV / 4K / HEVC / Discord' },
      { name: 'MovieParadise', url: 'https://movieparadise.org/', starred: true, description: 'Movies / TV / 4K / HEVC / Sign-Up Required' },
      { name: 'Scloud', url: 'https://rentry.co/FMHYB64#sc', starred: true, description: 'Movies / TV / 4K / HEVC / Signup Required / Telegram' },
    ],
    subcategories: [
      {
        subcategory: 'Telegram Channels',
        sites: [
          { name: 'SearchMoviesBot', url: 'https://t.me/SearchMoviesBot', starred: false, description: 'Movies / TV' },
          { name: 'Cinefy', url: 'https://cinefy.cc/', starred: false, description: 'Movies / TV' },
          { name: 'PhonoFilm', url: 'https://phonofilm.cc/', starred: false, description: 'Movies / TV' },
        ],
      },
      {
        subcategory: 'Specialty Downloading',
        sites: [
          { name: 'r/DownUnderTV', url: 'https://www.reddit.com/r/DownUnderTV/', starred: true, description: 'AU / NZ TV' },
          { name: 'Drama Day', url: 'https://dramaday.me/', starred: true, description: 'Asian Drama' },
          { name: 'MKVDrama', url: 'https://mkvdrama.net/', starred: true, description: 'Asian Drama' },
        ],
      },
      {
        subcategory: 'Anime Downloading',
        sites: [
          { name: 'Tokyo Insider', url: 'https://www.tokyoinsider.com/', starred: true, description: 'Sub / Dub' },
          { name: 'Kayoanime', url: 'https://kayoanime.com/', starred: true, description: 'Sub / Dub / Requires Google Account / Telegram' },
          { name: 'hi10anime', url: 'https://hi10anime.com/', starred: true, description: 'Sub / Requires Sign-Up / Discord' },
          { name: 'Anime Download CSE', url: 'https://cse.google.com/cse?cx=006516753008110874046:osnah6w0yw8', starred: true, description: 'Anime Download Search' },
        ],
      },
    ],
  },
  {
    category: 'Streaming Apps',
    sites: [
      { name: 'VyseTV', url: 'https://vysetv.cc/', starred: true, description: 'Streaming App / Usenet Support / Windows / macOS / Linux / Discord / GitHub' },
      { name: 'Vyla Home', url: 'https://vyla.cc/products/home', starred: true, description: 'Streaming App / Windows / macOS / Linux / Reddit / Discord / GitLab' },
    ],
    subcategories: [
      {
        subcategory: 'Anime Streaming Apps',
        sites: [
          { name: 'Seanime', url: 'https://seanime.app/', starred: false, description: 'Anime Streaming App / Windows / macOS / Linux / Discord / GitHub' },
          { name: 'AnymeX', url: 'https://anymex.vercel.app/', starred: false, description: 'Anime Streaming App / Extension Guide / Windows / macOS / Linux / GitHub' },
          { name: 'Anikin', url: 'https://github.com/jerry08/Anikin', starred: false, description: 'Anime Streaming App / Windows / Discord' },
          { name: 'Mizuki', url: 'http://mizuki.to/', starred: false, description: 'Anime Streaming App / Windows / macOS / Linux / GitHub' },
        ],
      },
    ],
  },
  {
    category: 'Torrent Apps',
    sites: [
      { name: 'Stremio', url: 'https://www.stremio.com/', starred: true, description: 'Torrent Streaming App / WebUI / Tools' },
      { name: 'VyseTV', url: 'https://vysetv.cc/', starred: true, description: 'Torrent Streaming App / Stremio Addon Support / Discord / GitLab / GitHub' },
      { name: 'Prowlarr', url: 'https://prowlarr.com/', starred: true, description: 'Autodownload Torrents' },
      { name: 'Radarr', url: 'https://radarr.video/', starred: true, description: 'Autodownload Movie Torrents / Auto-Subtitles / GitHub' },
      { name: 'Sonarr', url: 'https://sonarr.tv/', starred: true, description: 'Autodownload TV Torrents / Guide / Auto-Subtitles' },
      { name: 'Requestrr', url: 'https://github.com/thomst08/requestrr', starred: true, description: 'Discord Torrent Bots' },
    ],
    subcategories: [
      {
        subcategory: 'Stremio / Nuvio Tools',
        sites: [
          { name: "Viren070's Guides", url: 'https://guides.viren070.me/stremio', starred: true, description: 'Stremio Guides' },
        ],
      },
    ],
  },
  {
    category: 'Torrent Sites',
    sites: [
      { name: '1337x Movies', url: 'https://1337x.to/movie-library/1/', starred: true, description: 'Movies / TV / Anime / Tools' },
      { name: 'RuTracker Movies', url: 'https://rutracker.org/forum/index.php?c=2', starred: true, description: 'Movies / TV / Anime / Tools' },
      { name: 'ExT', url: 'https://ext.to/', starred: true, description: 'Torrents / Proxy' },
      { name: 'Rive', url: 'https://www.rivestream.app/', starred: true, description: 'Movies / TV / Anime / Status' },
      { name: 'EZTV', url: 'https://eztvx.to/', starred: true, description: 'TV / Anime' },
    ],
    subcategories: [
      {
        subcategory: 'Anime Torrenting',
        sites: [
          { name: 'Nyaa', url: 'https://nyaa.si/', starred: true, description: 'Sub / Dub' },
          { name: 'Nyaa-Enhancer (Nyaa Tools)', url: 'https://github.com/Arad119/Nyaa-Enhancer', starred: true, description: 'Add Features / TUI / Batch Download / Python Wrapper / AnimeTosho Metadata / Quality Tags' },
          { name: 'Hayase', url: 'https://hayase.watch/', starred: true, description: 'Torrent Streaming App / Extensions / Wiki' },
          { name: 'Seanime', url: 'https://seanime.app/', starred: true, description: 'Torrent Streaming App / Discord / GitHub' },
          { name: 'SeaDex', url: 'https://seadex.moe/', starred: true, description: 'Anime Video Quality Guide / Docs' },
        ],
      },
    ],
  },
  {
    category: 'Smart TV',
    sites: [
      { name: 'TizenTube', url: 'https://tizentube.app/', starred: true, description: 'Ad-Free Samsung TV YouTube / Setup Guide / App Loader / Discord / GitHub' },
      { name: 'webOS Homebrew', url: 'https://www.webosbrew.org/', starred: true, description: 'LG TV Homebrew / Ad-Free YouTube + Twitch / Guide / Discord / GitHub' },
      { name: 'Nuvio', url: 'https://nuvio.tv/', starred: true, description: 'Streaming App / Stremio Support' },
    ],
    subcategories: [
      {
        subcategory: 'Android TV / Firestick',
        sites: [
          { name: 'NuvioTV', url: 'https://github.com/NuvioMedia/NuvioTV', starred: true, description: 'Streaming App / Stremio Support' },
          { name: 'TiviMate', url: 'https://tivimate.com/', starred: true, description: 'IPTV Players' },
          { name: 'Downloader App', url: 'https://www.aftvnews.com/downloader', starred: true, description: 'Sideloading App / Downloader for Fire TV + Android TV / URL Shortener' },
          { name: 'SmartTube', url: 'https://smarttubeapp.github.io/', starred: true, description: 'Ad-Free Android TV / Firestick YouTube' },
        ],
      },
    ],
  },
  {
    category: 'Tracking / Databases',
    sites: [
      { name: 'Simkl', url: 'https://simkl.com/', starred: true, description: 'Movie / TV / Anime Tracking / Automatic Tracking / Apps / Import Tools' },
      { name: 'Letterboxd', url: 'https://letterboxd.com/', starred: true, description: 'Film Diary / Reviews / Ratings / Curated Lists / Tools' },
      { name: 'IMDb', url: 'https://www.imdb.com/', starred: true, description: 'Movie / TV Database / Ratings / Reviews / Advanced Search / Frontend' },
      { name: 'ICheckMovies', url: 'https://www.icheckmovies.com/', starred: true, description: 'Film Tracking / Curated Lists / Completion Statistics / Enhanced' },
      { name: 'serializd', url: 'https://www.serializd.com/', starred: true, description: 'TV Show Diary / Episode Reviews / Ratings / Lists / Discord' },
      { name: 'RatS', url: 'https://github.com/StegSchreck/RatS', starred: true, description: 'Transfer / Synchronize Ratings Between Services' },
    ],
    subcategories: [
      {
        subcategory: 'Anime Tracking / Databases',
        sites: [
          { name: 'MAL', url: 'https://myanimelist.net/', starred: true, description: 'Anime Ratings / Reviews / Tools / Discord' },
          { name: 'AniList', url: 'https://anilist.co/', starred: true, description: 'Anime Ratings / Reviews / Tools / Discord' },
        ],
      },
      {
        subcategory: 'Recommendation Tools',
        sites: [
          { name: 'They Shoot Pictures', url: 'https://www.theyshootpictures.com/', starred: true, description: "Aggregated Critics' Film Rankings / Greatest 1000 Films / Director Rankings" },
          { name: 'Sight and Sound', url: 'https://www.bfi.org.uk/sight-and-sound/greatest-films-all-time/', starred: true, description: "Decennial Critics' & Directors' Greatest Films Polls" },
          { name: 'MDBList', url: 'https://mdblist.com/', starred: true, description: 'Aggregated Movie / TV Ratings / Advanced Filters' },
          { name: 'The Criterion Closet', url: 'https://thecriterioncloset.com/', starred: true, description: 'Interactive Criterion Collection / Film Discovery / Popular Closet Picks' },
          { name: 'TasteDive', url: 'https://tastedive.com/', starred: true, description: 'Similar Movie / TV Recommendations' },
          { name: 'MovieLens', url: 'https://movielens.org/', starred: true, description: 'Personalized Movie Recommendations / Adjustable Similarity Filters' },
          { name: 'Series Graph', url: 'https://seriesgraph.com/', starred: true, description: 'TV Episode Ratings / Interactive Charts / Community Rankings / Discord' },
        ],
      },
      {
        subcategory: 'Calendar / Upcoming',
        sites: [
          { name: 'Your Countdown To', url: 'https://yourcountdown.to/', starred: true, description: 'Countdown for Movies / TV / Anime / Video Games' },
          { name: 'Movie Countdown', url: 'https://moviescountdown.com/', starred: true, description: 'Countdown for Upcoming Movies / TV / Drama' },
          { name: 'WhereYouWatch', url: 'https://whereyouwatch.com/latest-reports/', starred: true, description: 'Movie Leak Notifications' },
        ],
      },
    ],
  },
  {
    category: 'Subtitle Tools',
    sites: [
      { name: 'Substital', url: 'https://substital.com/', starred: true, description: 'External Subtitle Extensions' },
      { name: 'Subtitle Edit', url: 'https://www.nikse.dk/subtitleedit', starred: true, description: 'Subtitle Editors' },
    ],
    subcategories: [
      {
        subcategory: 'Download Subtitles',
        sites: [
          { name: 'Open Subtitles', url: 'https://opensubtitles.org/', starred: true, description: 'Subtitles' },
          { name: 'Subscene', url: 'https://sub-scene.com/', starred: true, description: 'Subtitles' },
          { name: 'SubSource', url: 'https://subsource.net/', starred: true, description: 'Subtitles' },
          { name: 'SubDL', url: 'https://subdl.com/', starred: true, description: 'Subtitles' },
          { name: 'Addic7ed', url: 'https://www.addic7ed.com/', starred: true, description: 'Subtitles / Frontend' },
          { name: 'Bazarr', url: 'https://www.bazarr.media/', starred: true, description: 'Subtitle Autosearch / Download Tool / Discord / GitHub' },
        ],
      },
    ],
  },
  {
    category: 'Helpful Sites / Tools',
    sites: [
      { name: 'BingeClock', url: 'https://www.bingeclock.com/', starred: true, description: 'TV Show Length Calculators' },
      { name: 'AnimeFillerList', url: 'https://www.animefillerlist.com/', starred: true, description: 'Anime Filler Guides' },
      { name: 'Quality / Release Type Guide', url: 'https://www.reddit.com/r/Piracy/wiki/guides/video_quality_and_types_of_releases', starred: true, description: 'Video Quality / Release Type Guide' },
      { name: 'Release Group Qualities', url: 'https://docs.google.com/spreadsheets/u/0/d/1xz5zqrBumfMtLGA4VMt1VtOyh-47HDTv_swIYktX6AQ/htmlview', starred: true, description: 'Movie / TV Release Group Quality Indexes' },
    ],
  },
];

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export const ALL_VIDEO_SITES: VideoSite[] = (() => {
  const list: VideoSite[] = [];
  let idx = 1;

  for (const cat of RAW_FMHY_VIDEO_CATEGORIES) {
    if (cat.sites) {
      for (const s of cat.sites) {
        const rawTags = s.description.split('/').map((t) => t.trim()).filter(Boolean);
        const superstar = rawTags.some((t) => t.toLowerCase() === 'superstar');
        const tags = rawTags.filter((t) => t.toLowerCase() !== 'superstar');
        list.push({
          ...s,
          id: `site-${idx++}`,
          category: cat.category,
          subcategory: 'Featured',
          superstar,
          tags,
          domain: extractDomain(s.url),
        });
      }
    }
    if (cat.subcategories) {
      for (const sub of cat.subcategories) {
        for (const s of sub.sites) {
          const rawTags = s.description.split('/').map((t) => t.trim()).filter(Boolean);
          const superstar = rawTags.some((t) => t.toLowerCase() === 'superstar');
          const tags = rawTags.filter((t) => t.toLowerCase() !== 'superstar');
          list.push({
            ...s,
            id: `site-${idx++}`,
            category: cat.category,
            subcategory: sub.subcategory,
            superstar,
            tags,
            domain: extractDomain(s.url),
          });
        }
      }
    }
  }

  return list;
})();

export interface CategorySummary {
  name: string;
  count: number;
  superstarCount: number;
}

export const CATEGORY_SUMMARIES: CategorySummary[] = RAW_FMHY_VIDEO_CATEGORIES.map((cat) => {
  const matching = ALL_VIDEO_SITES.filter((s) => s.category === cat.category);
  return {
    name: cat.category,
    count: matching.length,
    superstarCount: matching.filter((s) => s.superstar).length,
  };
});

export const VAULT_STATS = {
  totalSites: ALL_VIDEO_SITES.length,
  totalCategories: CATEGORY_SUMMARIES.length,
  superstarCount: ALL_VIDEO_SITES.filter((s) => s.superstar).length,
  starredCount: ALL_VIDEO_SITES.filter((s) => s.starred).length,
};
