(() => {
  'use strict';

  /* =========================================================
     GROOM'S FAMILY EDITION — SUMIT PRAKASH & SONA GUPTA
     Uses exact Daltonganj & Dhanbad schedule + printed card
     details + real animated clips & soundtrack from card video
     ========================================================= */
  const GROOM_PROFILE = {
    coverTop: 'Sumit',
    coverBottom: 'Sona',
    coverTagline: 'Our next chapter,\nwith you',
    upperTitle: 'Be a part of our journey.',
    upperName: 'Sumit',
    upperImg: 'assets/groom_portrait.jpg',
    upperLineage: '<strong>Sumit Prakash</strong> · S/o Mr Ashok Prakash &amp; Mrs Neelu Devi<br>Bazar Samiti, Bairiya, Daltonganj, Palamu (Jharkhand)',
    lowerGreeting: 'Love, Sumit & Sona.',
    lowerName: 'Sona',
    lowerImg: 'assets/bride_portrait.jpg',
    lowerLineage: '<strong>Sona Gupta</strong> · D/o Mr Om Prakash Gupta &amp; Mrs Basanti Devi<br>Hirapur, Dhanbad (Jharkhand)',
  };

  const EVENTS = [
    {
      id: 'dhanbati',
      eyebrow: 'LET’S CELEBRATE',
      title: 'Shubh Dhanbati',
      titleHi: 'शुभ धनबट्टी',
      subtitle: 'Auspicious beginnings with family blessings',
      dateLabel: '15 January 2027',
      dayLabel: 'Friday · Auspicious Muhurat',
      venueShort: 'Bairiya, Daltonganj,\nJharkhand',
      venueFull: 'Bazar Samiti, Bairiya, Daltonganj, Palamu, Jharkhand',
      mapQuery: 'Bazar Samiti Bairiya Daltonganj Jharkhand',
      mapUrl: 'https://maps.app.goo.gl/JuQ6HhUMjqKPvVFH8',
      accent: '#8a4b21',
      bgTint: '#fdf6ee',
      borderColor: '#b97b4c',
      art: 'assets/event_dhanbati.jpg',
      clip: null,
      clipBg: '#fdf6ee',
      actionType: 'memory',
      actionLabel: 'Play this memory',
      actionHint: 'Tap for auspicious blessings',
      fxType: 'dhanbati',
      calDay: 15,
      autoMs: 7200,
      icsStart: '20270115T053000Z',
      icsEnd: '20270115T083000Z',
      descriptionEn: 'The auspicious opening ceremony of the wedding festivities — seeking blessings of Lord Ganesha, elders, and prosperity for Sumit & Sona.',
      descriptionHi: 'विवाह उत्सव का शुभ शुभारम्भ — श्री गणेश एवं बड़ों के आशीर्वाद के साथ सुख, समृद्धि एवं मंगल कामनाओं का पावन अवसर।',
    },
    {
      id: 'mocktail',
      eyebrow: 'LET’S CELEBRATE',
      title: 'Mocktail Party',
      titleHi: 'मॉकटेल पार्टी',
      subtitle: '',
      dateLabel: '16 January 2027',
      dayLabel: '7:00 PM onwards · Saturday',
      venueShort: 'Bairiya, Daltonganj,\nJharkhand',
      venueFull: 'Bazar Samiti, Bairiya, Daltonganj, Palamu, Jharkhand',
      mapQuery: 'Bazar Samiti Bairiya Daltonganj Jharkhand',
      mapUrl: 'https://maps.app.goo.gl/JuQ6HhUMjqKPvVFH8',
      accent: '#233044',
      bgTint: '#f1f1f3',
      borderColor: '#b55d72',
      art: 'assets/event_mocktail.jpg',
      clip: 'assets/clip_mocktail.mp4',
      skipBackdropPatch: true,
      clipBg: '#f1f1f3',
      clipWide: true,
      actionType: 'memory',
      actionLabel: 'Play this memory',
      actionHint: 'Their story, brought to life',
      fxType: 'mocktail',
      calDay: 16,
      autoMs: 8000,
      icsStart: '20270116T133000Z',
      icsEnd: '20270116T163000Z',
      descriptionEn: 'An evening of twilight fairy lights, sparkling mocktails, music, and laughter as family and friends kick off Sumit & Sona’s wedding celebrations together.',
      descriptionHi: 'मॉकटेल पार्टी (शनिवार, 16 जनवरी 2027, संध्या 7 बजे से) — रोशनी, संगीत और खुशियों से सजी एक यादगार शाम, अपनों के संग।',
    },
    {
      id: 'haldi',
      eyebrow: 'LET’S CELEBRATE',
      title: 'Haldi & Mandwa',
      titleHi: 'हल्दी एवं मण्डपाच्छादन',
      subtitle: 'Turmeric, marigolds & sacred mandap',
      dateLabel: '17 January 2027',
      dayLabel: '7:00 PM onwards · Sunday',
      venueShort: 'Bairiya, Daltonganj,\nJharkhand',
      venueFull: 'Bazar Samiti, Bairiya, Daltonganj, Palamu, Jharkhand',
      mapQuery: 'Bazar Samiti Bairiya Daltonganj Jharkhand',
      mapUrl: 'https://maps.app.goo.gl/JuQ6HhUMjqKPvVFH8',
      accent: '#9a6400',
      bgTint: '#fffbcd',
      borderColor: '#cf9b2e',
      art: 'assets/event_haldi.jpg',
      clip: 'assets/clip_haldi.mp4',
      clipBg: '#fffbcd',
      clipWide: false,
      actionType: 'rub',
      actionLabel: 'Apply haldi',
      actionHint: '0% · tap or rub',
      actionDoneText: '100% · golden glow!',
      fxType: 'haldi',
      calDay: 17,
      autoMs: 7600,
      icsStart: '20270117T133000Z',
      icsEnd: '20270117T163000Z',
      descriptionEn: 'Join us under the marigold mandwa as family and friends shower Sumit with golden turmeric, laughter, and traditional songs.',
      descriptionHi: 'हल्दी एवं मण्डपाच्छादन (रविवार, 17 जनवरी 2027, संध्या 7 बजे से) — मंगल गीतों और पीले फूलों के बीच स्नेह व आशीर्वाद की शुभ बेला।',
    },
    {
      id: 'mehandi',
      eyebrow: 'LET’S CELEBRATE',
      title: 'Mehandi Ceremony',
      titleHi: 'घृतढारी एवं मेहन्दी समारोह',
      subtitle: 'Ghritdhari & fragrant henna evening',
      dateLabel: '18 January 2027',
      dayLabel: '7:00 PM onwards · Monday',
      venueShort: 'Bairiya, Daltonganj,\nJharkhand',
      venueFull: 'Bazar Samiti, Bairiya, Daltonganj, Palamu, Jharkhand',
      mapQuery: 'Bazar Samiti Bairiya Daltonganj Jharkhand',
      mapUrl: 'https://maps.app.goo.gl/JuQ6HhUMjqKPvVFH8',
      accent: '#1b5d42',
      bgTint: '#ecfdea',
      borderColor: '#2f8462',
      art: 'assets/event_mehandi.jpg',
      clip: 'assets/clip_mehndi.mp4',
      clipBg: '#ecfdea',
      clipWide: true,
      actionType: 'rub',
      actionLabel: 'Apply mehndi',
      actionHint: '0% · tap or rub',
      actionDoneText: '100% · rich henna!',
      fxType: 'mehndi',
      calDay: 18,
      autoMs: 9500,
      icsStart: '20270118T133000Z',
      icsEnd: '20270118T163000Z',
      descriptionEn: 'An intimate family evening of fragrant henna, ghritdhari rituals, folk music, and joyous celebration ahead of the wedding day.',
      descriptionHi: 'घृतढारी एवं मेहन्दी समारोह (सोमवार, 18 जनवरी 2027, संध्या 7 बजे से) — मंगल रीति-रिवाज़, मेहन्दी के रंग और पारंपरिक गीतों की संध्या।',
    },
    {
      id: 'baraat',
      eyebrow: 'LET’S CELEBRATE',
      title: 'Baraat Departure',
      titleHi: 'बारात प्रस्थान',
      subtitle: 'Dhol, dance & departure to Dhanbad',
      dateLabel: '19 January 2027',
      dayLabel: '7:00 AM sharp · Tuesday',
      venueShort: 'Bairiya → Milano Hotel,\nDhanbad',
      venueFull: 'From Residence, Bazar Samiti, Bairiya, Daltonganj to Milano Hotel & Banquet, Near Memco More, Hirak Road, Dhanbad, Jharkhand 826010',
      mapQuery: 'Milano Hotel and Banquet Memco More Hirak Road Dhanbad Jharkhand 826010',
      mapUrl: 'https://share.google/819BWtkJksRR73fox',
      accent: '#9c4221',
      bgTint: '#fff6d9',
      borderColor: '#c97b36',
      art: 'assets/event_baraat.jpg',
      clip: 'assets/clip_baraat.mp4',
      skipBackdropPatch: true,
      clipBg: '#fff6d9',
      clipWide: true,
      clipCompact: true,
      actionType: 'sway',
      actionLabel: 'Dance along',
      actionHint: 'Leaving Bairiya at 7:00 AM',
      baratBadge: 'Safe vehicle departure · 7:00 AM to Milano Hotel, Dhanbad',
      fxType: 'dhanbati',
      calDay: 19,
      autoMs: 10000,
      icsStart: '20270119T013000Z',
      icsEnd: '20270119T073000Z',
      descriptionEn: 'The Baraat departs joyfully from our residence in Bairiya via safe vehicles at 7:00 AM sharp for Milano Hotel & Banquet, Near Memco More, Hirak Road, Dhanbad.',
      descriptionHi: 'बारात हमारे निवास स्थान बैरिया से सुरक्षित वाहन द्वारा प्रातः 7 बजे मिलानो होटल एंड बैंक्वेट, मेमको मोड़, हीरक रोड, धनबाद के लिए प्रस्थान करेगी।',
    },
    {
      id: 'wedding',
      eyebrow: 'LET’S CELEBRATE',
      title: 'Wedding / Phera',
      titleHi: 'शुभ विवाह / फेरे',
      subtitle: 'Milano Hotel & Banquet, Dhanbad',
      dateLabel: '19 January 2027',
      dayLabel: '7:00 PM · Tuesday',
      venueShort: 'Milano Hotel & Banquet,\nMemco More, Dhanbad',
      venueFull: 'Milano Hotel & Banquet, Near Memco More, Hirak Road, Dhanbad, Jharkhand 826010',
      mapQuery: 'Milano Hotel and Banquet Memco More Hirak Road Dhanbad Jharkhand 826010',
      mapUrl: 'https://share.google/819BWtkJksRR73fox',
      accent: '#7c1f3a',
      bgTint: '#fff2e9',
      borderColor: '#b04868',
      art: 'assets/event_wedding.jpg',
      clip: 'assets/clip_wedding.mp4',
      clipBg: '#fff2e9',
      clipWide: false,
      actionType: 'sway',
      actionLabel: 'Shower petals',
      actionHint: 'Watch the varmala moment',
      fxType: 'wedding',
      calDay: 19,
      autoMs: 10500,
      icsStart: '20270119T133000Z',
      icsEnd: '20270119T180000Z',
      descriptionEn: 'Two families unite as Sumit Prakash & Sona Gupta exchange garlands and take sacred Phera vows at Milano Hotel & Banquet, Near Memco More, Hirak Road, Dhanbad, Jharkhand 826010.',
      descriptionHi: 'मंगल वेला में चि० सुमित प्रकाश एवं आयु० सोना गुप्ता का पावन शुभ विवाह एवं फेरे — मिलानो होटल एंड बैंक्वेट, मेमको मोड़ के पास, हीरक रोड, धनबाद, झारखण्ड 826010।',
    },
    {
      id: 'reception',
      eyebrow: 'LET’S CELEBRATE',
      title: 'Reception',
      titleHi: 'प्रीतिभोज',
      subtitle: 'Pritibhoj & evening celebration',
      dateLabel: '21 January 2027',
      dayLabel: '8:00 PM onwards · Thursday',
      venueShort: 'Opposite Bazar Samiti,\nBairiya, Daltonganj',
      venueFull: 'Opposite Bazar Samiti, Bairiya, Daltonganj, Jharkhand',
      mapQuery: 'Bazar Samiti Bairiya Daltonganj Jharkhand',
      mapUrl: 'https://maps.app.goo.gl/JuQ6HhUMjqKPvVFH8',
      accent: '#5d273f',
      bgTint: '#fff3de',
      borderColor: '#9c4c6b',
      art: 'assets/event_reception.jpg',
      clip: 'assets/clip_reception.mp4',
      clipBg: '#fff3de',
      clipWide: true,
      actionType: 'giggle',
      actionLabel: 'Celebrate together',
      actionHint: 'Their story, brought to life',
      fxType: 'reception',
      calDay: 21,
      autoMs: 9000,
      icsStart: '20270121T143000Z',
      icsEnd: '20270121T180000Z',
      descriptionEn: 'Join us for dinner, laughter, and blessings as we celebrate the newlyweds Sumit & Sona at our Reception (Pritibhoj) in Bairiya, Daltonganj.',
      descriptionHi: 'प्रीतिभोज (गुरुवार, 21 जनवरी 2027, रात्रि 8 बजे से) — स्थान: बाजार समिति के सामने, बैरिया, डालटनगंज, झारखण्ड। आपके आगमन की प्रतीक्षा में।',
    }
  ];

  // 0 = Cover, 1 = Couple Intro, 2 = Scratch Card, 3 = Sacred Blessing Arch, 4 = Seven Promises (सात फेरे), 5 = Invitation & Schedule, 6..11 = 6 Events, 12 = Wedding Venue, 13 = Reception Venue, 14 = Our Moments, 15 = January 2027 Calendar, 16 = RSVP, 17 = Thank You & Contact
  const SCRATCH_PAGE_IDX = 2;
  const BLESSING_PAGE_IDX = 3;
  const PHERAS_PAGE_IDX = 4;
  const INVITE_PAGE_IDX = 5;
  const EVENT_START_IDX = 6;
  const VENUE_PAGE_IDX = EVENT_START_IDX + EVENTS.length; // 12
  const RECEPTION_VENUE_PAGE_IDX = VENUE_PAGE_IDX + 1; // 13
  const MOMENTS_PAGE_IDX = RECEPTION_VENUE_PAGE_IDX + 1; // 14
  const CAL_PAGE_IDX = MOMENTS_PAGE_IDX + 1; // 15
  const RSVP_PAGE_IDX = CAL_PAGE_IDX + 1; // 16
  const THANKYOU_PAGE_IDX = RSVP_PAGE_IDX + 1; // 17
  const TOTAL_PAGES = THANKYOU_PAGE_IDX + 1; // 18

  const SEVEN_PROMISES = [
    {
      label: 'PHERA ONE',
      title: 'To provide',
      text: 'That we will keep a home of plenty, and that neither of us will want for food, health or care while the other has it to give.',
      mantra: 'ॐ इषे एकपदी भव',
    },
    {
      label: 'PHERA TWO',
      title: 'To grow strong',
      text: 'That we will keep each other well in body and in mind, and face what comes with our strength pooled rather than counted separately.',
      mantra: 'ॐ ऊर्जे द्विपदी भव',
    },
    {
      label: 'PHERA THREE',
      title: 'To prosper',
      text: 'That we will look after what we build together, and spend it as gladly on others as on ourselves.',
      mantra: 'ॐ रायस्पोषाय त्रिपदी भव',
    },
    {
      label: 'PHERA FOUR',
      title: 'To be happy',
      text: 'That we will make each other laugh, and that our families will always find the door open and the kettle on.',
      mantra: 'ॐ मायोभवाय चतुष्पदी भव',
    },
    {
      label: 'PHERA FIVE',
      title: 'To raise',
      text: 'That we will care for the generations either side of us — those who raised us, and whoever comes after.',
      mantra: 'ॐ प्रजाभ्यः पञ्चपदी भव',
    },
    {
      label: 'PHERA SIX',
      title: 'To keep faith',
      text: 'That through every season, the good years and the thin ones, we will stay at each other’s side.',
      mantra: 'ॐ ऋतुभ्यः षट्पदी भव',
    },
    {
      label: 'PHERA SEVEN',
      title: 'To be friends',
      text: 'That above husband and wife, above every other thing we promise today, we will remain each other’s closest friend.',
      mantra: 'ॐ सखे सप्तपदी भव',
    },
  ];

  const RSVP_STORAGE_KEY = 'sumit_sona_rsvp_v2';
  // Paste your deployed Google Apps Script Web App URL (ends with /exec) to record RSVPs live in Google Sheets:
  // Sheet: https://docs.google.com/spreadsheets/d/19rEx4okfH3yJ4sRHOxiYRsTz9GxD5ZbV76vWiVBGr9g/edit
  const RSVP_SHEET_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzOA6vPs0okD3lcQXaUGjgbVWfiYHg1BqCHvGoB9XgGNle_XkQkeeLTRhksWfHShZXdsQ/exec';
  const RSVP_EVENT_CHIPS = ['Dhanbati', 'Mocktail Party', 'Haldi & Mandwa', 'Mehandi', 'Baraat', 'Wedding / Phera', 'Reception'];

  const WEDDING_VENUE = {
    badge: 'WEDDING / PHERA · TUE 19 JAN · 7:00 PM',
    name: 'Milano Hotel & Banquet',
    address: 'Near Memco More, Hirak Road, Dhanbad, Jharkhand 826010',
    mapUrl: 'https://share.google/819BWtkJksRR73fox',
    photo: 'assets/venue_milano_2.jpg?v=49',
    photos: [
      { src: 'assets/venue_milano_2.jpg?v=49', caption: 'Milano Hotel · Evening View' },
      { src: 'assets/venue_milano_1.jpg?v=49', caption: 'Main Entrance · Full Building' },
      { src: 'assets/venue_milano_3.jpg?v=49', caption: 'Grand Banquet Hall' },
      { src: 'assets/venue_milano_4.jpg?v=49', caption: 'Royal Dining Buffet' },
      { src: 'assets/venue_milano_5.jpg?v=49', caption: 'Guest Suite Room' },
    ],
  };

  const RECEPTION_VENUE = {
    badge: 'RECEPTION / PRITIBHOJ · THU 21 JAN · 8:00 PM',
    name: 'Bairiya, Daltonganj',
    address: 'Opposite Bazar Samiti, Bairiya, Daltonganj, Jharkhand',
    mapUrl: 'https://maps.app.goo.gl/JuQ6HhUMjqKPvVFH8',
    photo: 'assets/venue_reception.jpg?v=50',
  };

  const MOMENTS = [
    { src: 'assets/moment_1.jpg', caption: 'Together in grace' },
    { src: 'assets/moment_2.jpg', caption: 'Forever feels like home' },
    { src: 'assets/moment_3.jpg', caption: 'Twirling into our new chapter' },
    { src: 'assets/moment_4.jpg', caption: 'Hand in hand, always' },
    { src: 'assets/moment_5.jpg', caption: 'Garland of love & promises' },
  ];

  /* =========================================================
     STATE
     ========================================================= */
  let currentPage = 0;
  let modalLang = 'en';
  let isTransitioning = false;
  let activeFxIntervals = {};
  let rubProgress = { haldi: 0, mehandi: 0 };
  let isDragging = false;
  let dragStartY = 0;
  let dragCurrentY = 0;
  let activeDragSheet = null;
  let wheelLock = false;
  let autoPlayActive = false;
  let autoPlayTimer = null;
  let activeMomentIdx = 0;
  let momentTimer = null;
  let activeVenueIdx = 0;
  let venueTimer = null;
  let activePheraIdx = 0;
  let pheraTimer = null;
  let activeLightboxMode = 'moments'; // 'moments' | 'venue' | 'reception'
  let flipToken = 0;
  let videoPlayTimer = null;
  let cdNodes = null;

  /* =========================================================
     DOM REFS
     ========================================================= */
  const primaryMusic = document.getElementById('primaryMusic');
  const musicFabWrap = document.getElementById('musicFabWrap');
  const musicFab = document.getElementById('musicFab');
  const musicPopover = document.getElementById('musicPopover');
  const musicPopToggle = document.getElementById('musicPopToggle');
  const deskCalendar = document.getElementById('deskCalendar');
  const sheetsStage = document.getElementById('sheetsStage');
  const upperSpread = document.getElementById('upperSpread');
  const spiralBinding = document.getElementById('spiralBinding');
  const pageDots = document.getElementById('pageDots');
  const prevBtn = document.getElementById('prevBtn');
  const turnCta = document.getElementById('turnCta');
  const turnCtaLabel = document.getElementById('turnCtaLabel');
  const turnHint = document.getElementById('turnHint');
  const fxLayer = document.getElementById('fxLayer');
  const audioToggle = document.getElementById('audioToggle');
  const autoPlayBtn = document.getElementById('autoPlayBtn');
  const autoPlayIcon = document.getElementById('autoPlayIcon');
  const autoPlayLabel = document.getElementById('autoPlayLabel');
  const detailsModal = document.getElementById('detailsModal');
  const modalBody = document.getElementById('modalBody');
  const modalTitle = document.getElementById('modalTitle');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const closeModal = document.getElementById('closeModal');
  const openCardMini = document.getElementById('openCardMini');
  const coverCountdown = document.getElementById('coverCountdown');
  const rsvpModal = document.getElementById('rsvpModal');
  const rsvpModalInner = document.getElementById('rsvpModalInner');
  const rsvpModalClose = document.getElementById('rsvpModalClose');
  const contactModal = document.getElementById('contactModal');
  const contactModalClose = document.getElementById('contactModalClose');
  const photoLightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxText = document.getElementById('lightboxText');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const toastEl = document.getElementById('toast');

  /* =========================================================
     LIVE WEDDING COUNTDOWN (19 Jan 2027, 7:00 AM IST)
     ========================================================= */
  const WEDDING_TARGET_MS = new Date('2027-01-19T07:00:00+05:30').getTime();

  function updateCountdowns() {
    const diff = Math.max(0, WEDDING_TARGET_MS - Date.now());
    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const minutes = Math.floor((totalSec % 3600) / 60);
    const seconds = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');

    if (!cdNodes) {
      cdNodes = {
        days: document.querySelectorAll('[data-cd="days"]'),
        hours: document.querySelectorAll('[data-cd="hours"]'),
        minutes: document.querySelectorAll('[data-cd="minutes"]'),
        seconds: document.querySelectorAll('[data-cd="seconds"]'),
      };
    }
    cdNodes.days.forEach(el => { el.textContent = pad(days); });
    cdNodes.hours.forEach(el => { el.textContent = pad(hours); });
    cdNodes.minutes.forEach(el => { el.textContent = pad(minutes); });
    cdNodes.seconds.forEach(el => { el.textContent = pad(seconds); });
  }

  /* =========================================================
     WEDDING MUSIC ENGINE ("Saajanji Ghar Aaye" — trimmed from 0:15)
     ========================================================= */
  const TRACK_LABEL = 'Saajanji Ghar Aaye';

  const SoundEngine = (() => {
    let ctx = null;
    let noiseBuffer = null;
    let wantPlay = false;
    let isPlaying = false;
    let masterMuted = false;

    function updateUi(playing) {
      isPlaying = playing;
      const anySoundOn = !masterMuted;
      // Top-right speaker shows MASTER sound state (ON = music or flip sound allowed; OFF = total silence!)
      audioToggle.classList.toggle('is-playing', anySoundOn);
      audioToggle.setAttribute('aria-pressed', String(anySoundOn));
      audioToggle.title = anySoundOn
        ? 'Mute all sound (music & page-flip)'
        : 'Unmute sound (music & page-flip)';
      // Bottom-left ♪ button shows ONLY Saajanji Ghar Aaye music state
      if (musicFab) {
        musicFab.classList.toggle('is-playing', playing);
        musicFab.setAttribute('aria-pressed', String(playing));
        musicFab.title = playing ? 'Turn off music (enables page-flip sound)' : 'Turn on Saajanji Ghar Aaye';
      }
      if (musicPopToggle) {
        musicPopToggle.textContent = playing ? 'Pause' : 'Play';
        musicPopToggle.classList.toggle('is-playing', playing);
      }
    }

    function pauseAllPlayers() {
      if (primaryMusic) {
        try { primaryMusic.pause(); } catch {}
      }
    }

    function startPrimary() {
      if (!primaryMusic) {
        updateUi(false);
        return;
      }
      primaryMusic.volume = 0.72;
      const p = primaryMusic.play();
      updateUi(true);
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          updateUi(false);
          showToast(`Tap ♪ button to play ${TRACK_LABEL}`);
        });
      }
    }

    function ensureCtx() {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    }

    function ensureNoiseBuffer(c) {
      if (noiseBuffer) return noiseBuffer;
      const len = Math.floor(c.sampleRate * 0.72);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      // Lush pink-tinted thick cardstock noise (natural organic paper texture)
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179;
        b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520;
        b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522;
        b5 = -0.7616 * b5 - w * 0.0168980;
        d[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.145;
        b6 = w * 0.115926;
      }
      noiseBuffer = buf;
      return buf;
    }

    // Tactile heavy-cardstock spiral desk calendar page-flip sound synced to the 0.62s 3D flip!
    // Plays ONLY when master speaker is ON AND Saajanji music is paused/off;
    // silent while music is playing or when master speaker is muted.
    function playPageFlip(forward = true) {
      if (masterMuted || isPlaying) return;
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const buf = ensureNoiseBuffer(c);
      const jitter = 0.95 + Math.random() * 0.10;
      const master = isPlaying ? 0.92 : 1.0;

      // 1) Finger lift & thick-cardstock corner detach (0–85ms)
      const lift = c.createBufferSource();
      lift.buffer = buf;
      const liftFilter = c.createBiquadFilter();
      liftFilter.type = 'bandpass';
      liftFilter.Q.setValueAtTime(1.5, now);
      liftFilter.frequency.setValueAtTime((forward ? 2800 : 2100) * jitter, now);
      liftFilter.frequency.exponentialRampToValueAtTime(1250 * jitter, now + 0.085);
      const liftGain = c.createGain();
      liftGain.gain.setValueAtTime(0.0001, now);
      liftGain.gain.linearRampToValueAtTime(0.36 * master, now + 0.018);
      liftGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.10);
      lift.connect(liftFilter);
      liftFilter.connect(liftGain);
      liftGain.connect(c.destination);
      lift.start(now, Math.random() * 0.04, 0.12);

      // 2) Full sweeping paper arc whoosh synced across 0.04s → 0.50s (matches 0.62s 3D flip!)
      const whoosh = c.createBufferSource();
      whoosh.buffer = buf;
      const wFilter = c.createBiquadFilter();
      wFilter.type = 'bandpass';
      wFilter.Q.setValueAtTime(1.15, now + 0.04);
      const fStart = (forward ? 720 : 1050) * jitter;
      const fPeak = (forward ? 2650 : 2200) * jitter;
      const fEnd = (forward ? 760 : 620) * jitter;
      wFilter.frequency.setValueAtTime(fStart, now + 0.04);
      wFilter.frequency.exponentialRampToValueAtTime(fPeak, now + 0.21);
      wFilter.frequency.exponentialRampToValueAtTime(fEnd, now + 0.49);
      const wGain = c.createGain();
      wGain.gain.setValueAtTime(0.0001, now + 0.04);
      wGain.gain.linearRampToValueAtTime(0.58 * master, now + 0.15);
      wGain.gain.exponentialRampToValueAtTime(0.28 * master, now + 0.34);
      wGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
      whoosh.connect(wFilter);
      wFilter.connect(wGain);
      wGain.connect(c.destination);
      whoosh.start(now + 0.04, Math.random() * 0.06, 0.52);

      // 3) Crisp glossy-paper edge flick right at the flip apex (~0.20s)
      const flick = c.createBufferSource();
      flick.buffer = buf;
      const fFilter = c.createBiquadFilter();
      fFilter.type = 'highpass';
      fFilter.frequency.setValueAtTime(2900 * jitter, now + 0.16);
      fFilter.frequency.exponentialRampToValueAtTime(1800 * jitter, now + 0.31);
      const fGain = c.createGain();
      fGain.gain.setValueAtTime(0.0001, now + 0.16);
      fGain.gain.linearRampToValueAtTime(0.24 * master, now + 0.21);
      fGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      flick.connect(fFilter);
      fFilter.connect(fGain);
      fGain.connect(c.destination);
      flick.start(now + 0.16, Math.random() * 0.08, 0.22);

      // 4) Cushioned cardstock landing thump (0.43s → 0.57s)
      const settle = c.createBufferSource();
      settle.buffer = buf;
      const tFilter = c.createBiquadFilter();
      tFilter.type = 'bandpass';
      tFilter.Q.setValueAtTime(0.95, now + 0.42);
      tFilter.frequency.setValueAtTime(260 * jitter, now + 0.42);
      const tGain = c.createGain();
      tGain.gain.setValueAtTime(0.0001, now + 0.42);
      tGain.gain.linearRampToValueAtTime(0.42 * master, now + 0.455);
      tGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.59);
      settle.connect(tFilter);
      tFilter.connect(tGain);
      tGain.connect(c.destination);
      settle.start(now + 0.42, Math.random() * 0.05, 0.2);

      // 5) Two delicate spiral-wire micro-ticks as the sheet settles on the metal binding
      [0.44, 0.485].forEach((offset, i) => {
        const ring = c.createOscillator();
        const ringGain = c.createGain();
        ring.type = 'triangle';
        ring.frequency.setValueAtTime((i === 0 ? 3450 : 2850) * jitter, now + offset);
        ring.frequency.exponentialRampToValueAtTime(2200 * jitter, now + offset + 0.03);
        ringGain.gain.setValueAtTime(0.0001, now + offset);
        ringGain.gain.linearRampToValueAtTime((i === 0 ? 0.014 : 0.009) * master, now + offset + 0.004);
        ringGain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.036);
        ring.connect(ringGain);
        ringGain.connect(c.destination);
        ring.start(now + offset);
        ring.stop(now + offset + 0.04);
      });
    }

    function playChime() {
      if (masterMuted) return;
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.0001, now + i * 0.08);
        gain.gain.linearRampToValueAtTime(0.03, now + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.65);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.7);
      });
    }

    function start() {
      masterMuted = false;
      wantPlay = true;
      startPrimary();
    }

    function stopMusicOnly() {
      // Pause ONLY Saajanji Ghar Aaye — keep master speaker ON so page-flip sound stays active!
      wantPlay = false;
      pauseAllPlayers();
      updateUi(false);
    }

    function toggleMusic() {
      if (wantPlay || isPlaying) {
        stopMusicOnly();
        showToast('Music OFF · Page-flip sound ON');
      } else {
        start();
        showToast('Music ON · Saajanji Ghar Aaye ♪');
      }
    }

    function toggleMasterMute() {
      if (!masterMuted) {
        // Mute EVERYTHING: no music, no page-flip sound, no chime
        masterMuted = true;
        pauseAllPlayers();
        updateUi(false);
        showToast('All sound muted');
      } else {
        // Unmute sound (resume music if user had it playing)
        masterMuted = false;
        if (wantPlay) {
          startPrimary();
        } else {
          updateUi(false);
        }
        showToast('Sound enabled (page-flip ready)');
      }
    }

    function stop() {
      stopMusicOnly();
    }

    function toggle() {
      toggleMasterMute();
    }

    // Auto-pause cleanly when switching browser tabs, resume when returning
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && isPlaying) {
        pauseAllPlayers();
        updateUi(false);
      } else if (!document.hidden && !masterMuted && wantPlay && primaryMusic) {
        primaryMusic.play().then(() => updateUi(true)).catch(() => {});
      }
    });

    updateUi(false);

    return {
      start,
      stop,
      toggle,
      toggleMasterMute,
      toggleMusic,
      switchTrack: () => toggleMusic(),
      playChime,
      playPageFlip,
      unlock: () => ensureCtx(),
      get masterMuted() { return masterMuted; },
      get track() { return 'primary'; },
      get playing() { return isPlaying; }
    };
  })();

  /* =========================================================
     AUTO-PLAY FILM MODE (just like CardCraft HD video)
     ========================================================= */
  function startAutoPlay() {
    autoPlayActive = true;
    autoPlayBtn.classList.add('is-playing');
    autoPlayBtn.setAttribute('aria-pressed', 'true');
    autoPlayIcon.textContent = '❚❚';
    autoPlayLabel.textContent = 'Pause film';
    if (!SoundEngine.playing) SoundEngine.start();

    scheduleNextAutoTurn();
  }

  function stopAutoPlay() {
    autoPlayActive = false;
    clearTimeout(autoPlayTimer);
    autoPlayBtn.classList.remove('is-playing');
    autoPlayBtn.setAttribute('aria-pressed', 'false');
    autoPlayIcon.textContent = '▶';
    autoPlayLabel.textContent = 'Auto-play film';
    document.querySelectorAll('.autoplay-progress').forEach(b => b.remove());
  }

  function scheduleNextAutoTurn() {
    clearTimeout(autoPlayTimer);
    document.querySelectorAll('.autoplay-progress').forEach(b => b.remove());
    if (!autoPlayActive) return;

    let delay = 7600;
    if (currentPage === 0) delay = 7000;
    else if (currentPage === 1) delay = 9000;
    else if (currentPage === SCRATCH_PAGE_IDX) delay = 7800;
    else if (currentPage === BLESSING_PAGE_IDX) delay = 7200;
    else if (currentPage === PHERAS_PAGE_IDX) delay = 9800;
    else if (currentPage === INVITE_PAGE_IDX) delay = 8200;
    else if (currentPage === VENUE_PAGE_IDX) delay = 7600;
    else if (currentPage === RECEPTION_VENUE_PAGE_IDX) delay = 7600;
    else if (currentPage === MOMENTS_PAGE_IDX) delay = 9500;
    else if (currentPage === RSVP_PAGE_IDX) delay = 8200;
    else if (currentPage === THANKYOU_PAGE_IDX) delay = 8500;
    else if (currentPage >= EVENT_START_IDX && currentPage < EVENT_START_IDX + EVENTS.length) {
      delay = EVENTS[currentPage - EVENT_START_IDX].autoMs || 7800;
    } else {
      delay = 7600;
    }

    const bar = document.createElement('div');
    bar.className = 'autoplay-progress is-running';
    bar.style.setProperty('--film-dur', `${delay}ms`);
    document.getElementById('calendarShell').appendChild(bar);

    autoPlayTimer = setTimeout(() => {
      if (!autoPlayActive) return;
      nextPage(false);
      scheduleNextAutoTurn();
    }, delay);
  }

  /* =========================================================
     BUILD SPIRAL RINGS & PAGE DOTS
     ========================================================= */
  function buildSpiral() {
    spiralBinding.innerHTML = '';
    for (let i = 0; i < 13; i++) {
      const ring = document.createElement('span');
      ring.className = 'spiral-ring';
      spiralBinding.appendChild(ring);
    }
  }

  function buildPageDots() {
    pageDots.innerHTML = '';
    const labels = ['Cover', 'Couple', 'Scratch the Date', 'Sumit weds Sona', 'Seven Promises', 'Invitation & Schedule', ...EVENTS.map(e => e.title), 'Wedding Venue', 'Reception Venue', 'Our Moments', 'January 2027', 'RSVP', 'Thank You & Contact'];
    labels.forEach((label, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'page-dot' + (idx === currentPage ? ' is-active' : '');
      btn.setAttribute('aria-label', `Go to ${label}`);
      btn.title = label;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        goToPage(idx, true);
      });
      pageDots.appendChild(btn);
    });
  }

  /* =========================================================
     BUILD ALL GROOM'S-SIDE CALENDAR SHEETS
     ========================================================= */
  function renderSheets() {
    sheetsStage.innerHTML = '';

    // Upper flipped spread for Couple Intro (Groom Sumit on TOP matching card video!)
    upperSpread.innerHTML = `
      <div class="upper-spread-card">
        <img src="${GROOM_PROFILE.upperImg}" alt="${GROOM_PROFILE.upperName}" />
        <div class="upper-spread-overlay">
          <div>
            <div class="upper-spread-eyebrow">${GROOM_PROFILE.upperTitle}</div>
            <div class="upper-spread-name">${GROOM_PROFILE.upperName}</div>
          </div>
          <div class="couple-lineage-pill">${GROOM_PROFILE.upperLineage}</div>
        </div>
      </div>
    `;

    // Sheet 0: COVER
    sheetsStage.appendChild(createSheet(0, `
      <div class="sheet-face sheet-front" style="background:#f4e3d4; border-color:#aa4666;">
        <img class="sheet-art" src="assets/cover_bg.jpg" alt="Floral wedding calendar cover" />
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content cover-content">
          <div class="cover-eyebrow">A DATE TO REMEMBER</div>
          <div class="cover-names">
            <span class="cover-name-top">${GROOM_PROFILE.coverTop}</span>
            <span class="cover-amp">&amp;</span>
            <span class="cover-name-bottom">${GROOM_PROFILE.coverBottom}</span>
          </div>
          <div class="cover-date-block">
            <div class="cover-shlok">॥ श्री गणेशाय नमः ॥</div>
            <div class="cover-date-main">19 January 2027</div>
            <div class="cover-tagline">${GROOM_PROFILE.coverTagline.replace('\n', '<br>')}</div>
          </div>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>Sumit &amp; Sona</span>
      </div>
    `));

    // Sheet 1: COUPLE INTRO (Bride Sona on bottom spread matching card video!)
    sheetsStage.appendChild(createSheet(1, `
      <div class="sheet-face sheet-front" style="background:#f8ece2; border-color:#aa4666;">
        <img class="sheet-art" decoding="async" src="${GROOM_PROFILE.lowerImg}" alt="${GROOM_PROFILE.lowerName}" />
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content couple-content">
          <div class="couple-top-text">
            <div class="couple-greeting">${GROOM_PROFILE.lowerGreeting}</div>
            <div class="couple-name-row">${GROOM_PROFILE.lowerName}</div>
          </div>
          <div class="couple-lineage-pill">
            ${GROOM_PROFILE.lowerLineage}
          </div>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>With love &amp; blessings</span>
      </div>
    `));

    // Sheet 2: INTERACTIVE GOLD-FOIL WEDDING SCRATCH CARD
    const scCornerSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 22V9C2 5 5 2 9 2h13"/><path d="M6 22V11c0-3 2-5 5-5h11" opacity="0.55"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`;
    sheetsStage.appendChild(createSheet(SCRATCH_PAGE_IDX, `
      <div class="sheet-face sheet-front" style="background:#fffaf6; border-color:#b88a44;">
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content scratch-sheet-content">
          <span class="invite-corner is-tl" aria-hidden="true">${scCornerSvg}</span>
          <span class="invite-corner is-tr" aria-hidden="true">${scCornerSvg}</span>
          <span class="invite-corner is-bl" aria-hidden="true">${scCornerSvg}</span>
          <span class="invite-corner is-br" aria-hidden="true">${scCornerSvg}</span>

          <div class="scratch-header">
            <div class="scratch-eyebrow">A SPECIAL SURPRISE</div>
            <h2 class="scratch-title">Scratch to reveal</h2>
            <p class="scratch-sub">Rub the gold foil to uncover our wedding day</p>
          </div>

          <div class="scratch-outer" id="scratchOuter">
            <div class="scratch-box">
              <div class="scratch-reveal">
                <span class="scratch-reveal-tag">SAVE THE DATE</span>
                <div class="scratch-reveal-date">19 January 2027</div>
                <div class="scratch-reveal-meta">Tuesday · Baraat 7:00 AM · Phera 7:00 PM</div>
                <div class="scratch-reveal-venue">Milano Hotel &amp; Banquet, Dhanbad</div>
                <div class="scratch-reveal-actions">
                  <button class="scratch-reveal-btn" type="button" id="scratchSaveBtn">Save date ↓</button>
                  <a class="scratch-reveal-btn is-outline" href="https://share.google/819BWtkJksRR73fox" target="_blank" rel="noopener noreferrer">Directions ↗</a>
                </div>
              </div>
              <canvas class="scratch-canvas" id="scratchCanvas" aria-label="Scratch to reveal the wedding date"></canvas>
            </div>
          </div>

          <div class="scratch-status-row">
            <span class="scratch-progress-pill" id="scratchStatusPill">✦ Scratch here to reveal</span>
            <button class="scratch-reset-btn" type="button" id="scratchResetBtn" hidden>Scratch again</button>
          </div>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>Save the Date · 19 Jan 2027</span>
      </div>
    `));

    // Sheet 3: SACRED GANESHA BLESSING ARCH (SUMIT WEDS SONA)
    sheetsStage.appendChild(createSheet(BLESSING_PAGE_IDX, `
      <div class="sheet-face sheet-front royal-front">
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content blessing-sheet-content">
          <div class="ganesha-arch-frame">
            <p class="blessing-shubh">॥ शुभ विवाह ॥</p>
            <div class="blessing-pair">
              <span class="blessing-name">SUMIT</span>
              <span class="blessing-weds">WEDS</span>
              <span class="blessing-name">SONA</span>
            </div>
            <p class="blessing-ganesh-line">॥ श्री गणेशाय नमः ॥</p>
            <svg class="ganesha-svg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
              <defs>
                <linearGradient id="ganesha-gold-groom" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f9e6b2" />
                  <stop offset="50%" stop-color="#d7a855" />
                  <stop offset="100%" stop-color="#a6742b" />
                </linearGradient>
              </defs>
              <path d="M46 28 C52 14, 68 14, 74 28" stroke="url(#ganesha-gold-groom)" stroke-width="3.2" stroke-linecap="round" />
              <circle cx="60" cy="11" r="3" fill="url(#ganesha-gold-groom)" />
              <path d="M40 33 H80" stroke="url(#ganesha-gold-groom)" stroke-width="2.4" stroke-linecap="round" />
              <path d="M55 38 Q60 44 65 38" stroke="url(#ganesha-gold-groom)" stroke-width="2" stroke-linecap="round" />
              <circle cx="60" cy="44" r="2.2" fill="url(#ganesha-gold-groom)" />
              <path d="M44 42 C24 38, 16 62, 34 74 C38 76, 43 74, 46 68" stroke="url(#ganesha-gold-groom)" stroke-width="3" stroke-linecap="round" />
              <path d="M76 42 C96 38, 104 62, 86 74 C82 76, 77 74, 74 68" stroke="url(#ganesha-gold-groom)" stroke-width="3" stroke-linecap="round" />
              <path d="M44 42 C48 56, 70 54, 66 72 C62 88, 46 92, 50 103 C53 111, 66 112, 71 104 C74 99, 71 93, 66 94" stroke="url(#ganesha-gold-groom)" stroke-width="4" stroke-linecap="round" />
              <path d="M68 62 C76 62, 80 68, 77 74" stroke="url(#ganesha-gold-groom)" stroke-width="2.4" stroke-linecap="round" />
              <path d="M44 82 C36 90, 38 104, 52 108" stroke="url(#ganesha-gold-groom)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
              <circle cx="52" cy="52" r="2" fill="url(#ganesha-gold-groom)" />
              <circle cx="68" cy="52" r="2" fill="url(#ganesha-gold-groom)" />
            </svg>
            <p class="blessing-shloka">
              वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br />
              निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
            </p>
            <span class="blessing-mini-monogram">S &amp; S · 19 January 2027</span>
          </div>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>॥ शुभ विवाह ॥ · Sumit weds Sona</span>
      </div>
    `));

    // Sheet 4: SEVEN ROUNDS, SEVEN PROMISES (सात फेरे)
    const pheraDotsHtml = SEVEN_PROMISES.map((p, idx) => `
      <button type="button" class="phera-dot ${idx === 0 ? 'is-active' : ''}" data-phera-dot="${idx}" aria-label="Show Phera ${idx + 1}: ${p.title}"></button>
    `).join('');
    const initPhera = SEVEN_PROMISES[0];
    const PHERA_CIRC = 2 * Math.PI * 44;
    const initOffset = (PHERA_CIRC * (1 - 1 / SEVEN_PROMISES.length)).toFixed(2);
    sheetsStage.appendChild(createSheet(PHERAS_PAGE_IDX, `
      <div class="sheet-face sheet-front royal-front">
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content pheras-sheet-content">
          <div class="pheras-header">
            <p class="pheras-deva">सात फेरे</p>
            <h2 class="pheras-title">Seven rounds,<br />seven promises</h2>
          </div>
          <div class="phera-ring-wrap" aria-hidden="true">
            <svg class="phera-ring-svg" viewBox="0 0 104 104">
              <circle class="phera-ring-track" cx="52" cy="52" r="44" />
              <circle class="phera-ring-progress" id="pheraRingProgress" cx="52" cy="52" r="44" stroke-dasharray="${PHERA_CIRC.toFixed(2)}" stroke-dashoffset="${initOffset}" />
            </svg>
            <div class="phera-ring-center">
              <span class="phera-flame" aria-hidden="true"></span>
              <span class="phera-num" id="pheraNum">1</span>
              <span class="phera-of">OF SEVEN</span>
            </div>
          </div>
          <div class="phera-card-stage" id="pheraCardStage" role="region" aria-label="Seven wedding phera promises">
            <article class="phera-card-box" id="pheraCardBox">
              <div>
                <p class="phera-kicker" id="pheraKicker">${initPhera.label}</p>
                <h3 class="phera-heading" id="pheraHeading">${initPhera.title}</h3>
                <p class="phera-text" id="pheraText">${initPhera.text}</p>
              </div>
              <p class="phera-mantra" id="pheraMantra">${initPhera.mantra}</p>
            </article>
          </div>
          <div class="pheras-controls">
            <button type="button" class="phera-nav-btn" id="pheraPrevBtn" aria-label="Previous promise">‹</button>
            <div class="phera-dots" id="pheraDots">${pheraDotsHtml}</div>
            <button type="button" class="phera-nav-btn" id="pheraNextBtn" aria-label="Next promise">›</button>
          </div>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>सात फेरे · Seven Promises</span>
      </div>
    `));

    // Sheet 5: INVITATION & FULL SCHEDULE CARD (all cards pop out one after another!)
    sheetsStage.appendChild(createSheet(INVITE_PAGE_IDX, `
      <div class="sheet-face sheet-front" style="background:linear-gradient(180deg, #fffaf4 0%, #f8ece1 100%); border-color:#b88a44;">
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content invite-sheet-content" id="inviteSheetContent"></div>
      </div>
      <div class="sheet-face sheet-back">
        <span>Invitation &amp; Schedule</span>
      </div>
    `));
    renderInviteSheetContent();

    // Sheets 3..8: EVENT PAGES
    EVENTS.forEach((ev, i) => {
      const sheetIdx = EVENT_START_IDX + i;
      const isSideRub = ev.actionType === 'rub';
      const hasClip = Boolean(ev.clip);
      const hasHeroImg = Boolean(ev.heroImg);
      const initialProg = rubProgress[ev.id] || 0;
      const isDone = initialProg >= 100;

      const clipHtml = hasClip ? `
        <div class="clip-stage ${ev.clipWide ? 'is-wide' : ''} ${ev.clipCompact ? 'is-compact' : ''}">
          <video
            class="event-clip"
            data-video-page="${sheetIdx}"
            src="${ev.clip}?v=62"
            muted
            loop
            playsinline
            preload="metadata"
          ></video>
        </div>
      ` : (hasHeroImg ? `
        <div class="clip-stage is-hero-hd">
          <img
            class="event-hero-hd"
            src="${ev.heroImg}?v=41"
            alt="${ev.title} dancing celebration"
            decoding="async"
          />
        </div>
      ` : '');

      const midHtml = isSideRub ? `
        <div class="event-mid is-side-action">
          ${clipHtml}
          <div class="action-wrap">
            <button
              class="memory-btn is-oval ${isDone ? 'is-active' : ''}"
              type="button"
              data-action="${ev.id}"
            >${isDone ? 'Replay' : ev.actionLabel}</button>
            <div class="meter-bar" aria-hidden="true">
              <div class="meter-fill" data-meter="${ev.id}" style="width:${initialProg}%"></div>
            </div>
            <span class="action-caption" data-caption="${ev.id}">
              ${isDone ? ev.actionDoneText : (initialProg > 0 ? `${initialProg}% · glowing!` : ev.actionHint)}
            </span>
          </div>
        </div>
      ` : `
        <div class="event-mid ${(hasClip || hasHeroImg) ? '' : 'is-static-art'}">
          ${ev.baratBadge ? `<div class="barat-note">${ev.baratBadge}</div>` : ''}
          ${clipHtml}
          <div class="action-wrap">
            <button class="memory-btn" type="button" data-action="${ev.id}">
              ${ev.actionLabel}
            </button>
            <span class="action-caption" data-caption="${ev.id}">${ev.actionHint}</span>
          </div>
        </div>
      `;

      const bgHtml = ev.art
        ? `<img class="sheet-art" decoding="async" src="${ev.art}?v=62" alt="${ev.title} border frame" />${(hasClip && !ev.skipBackdropPatch) ? '<div class="clip-backdrop-patch"></div>' : ''}`
        : `<div class="baraat-frame"></div>`;

      sheetsStage.appendChild(createSheet(sheetIdx, `
        <div class="sheet-face sheet-front is-${ev.id}" style="background:${ev.bgTint}; border-color:${ev.borderColor}; --event-accent:${ev.accent}; --clip-bg:${ev.clipBg};">
          ${bgHtml}
          <div class="sheet-aura"></div>
          <div class="sheet-cast-shadow"></div>
          <div class="sheet-content">
            <div class="event-header">
              <div class="event-eyebrow">
                <img class="event-crest-mini" src="assets/couple_logo.png?v=47" alt="Sumit &amp; Sona crest" decoding="async" />
                <span class="event-monogram">S<span class="event-monogram-amp">&amp;</span>S</span>
                <span>${ev.eyebrow}</span>
              </div>
              <h2 class="event-title">${ev.title}</h2>
              <div class="event-subtitle">${ev.subtitle}</div>
            </div>
            ${midHtml}
            <div class="event-footer">
              <div class="meta-pill">
                <div class="meta-primary">${ev.dateLabel}<br>${ev.dayLabel}</div>
                <button class="meta-link" type="button" data-save-ics="${ev.id}">Save date ↓</button>
              </div>
              <div class="meta-pill">
                <div class="meta-primary">${ev.venueShort.replace('\n', '<br>')}</div>
                <a class="meta-link" href="${ev.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.mapQuery)}`}" target="_blank" rel="noopener noreferrer">${ev.mapUrl ? 'Get directions ↗' : 'Area map ↗'}</a>
              </div>
            </div>
            <div class="read-more-row">
              <button class="read-more-btn" type="button" data-read-more="${ev.id}">Read more</button>
            </div>
          </div>
        </div>
        <div class="sheet-face sheet-back">
          <span>${ev.title} · ${ev.dateLabel}</span>
        </div>
      `));
    });

    // Sheet 9: DEDICATED WEDDING / PHERA VENUE (Milano Hotel & Banquet — crisp night exterior first, zero crop!)
    const venueMainImgsHtml = WEDDING_VENUE.photos.map((p, idx) => `
      <img class="venue-gallery-img ${idx === activeVenueIdx ? 'is-active' : ''}" data-venue-main="${idx}" src="${p.src}" alt="${p.caption}" decoding="async" />
    `).join('');
    const venueThumbsHtml = WEDDING_VENUE.photos.map((p, idx) => `
      <button class="venue-thumb-btn ${idx === activeVenueIdx ? 'is-active' : ''}" type="button" data-venue-thumb="${idx}" aria-label="View ${p.caption}">
        <img src="${p.src}" alt="${p.caption}" decoding="async" />
      </button>
    `).join('');

    sheetsStage.appendChild(createSheet(VENUE_PAGE_IDX, `
      <div class="sheet-face sheet-front" style="background:linear-gradient(180deg, #fffaf6 0%, #f8eef1 100%); border-color:#b25673;">
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content venue-sheet-content">
          <div class="page-crest-row">
            <img class="event-crest-mini" src="assets/couple_logo.png?v=47" alt="Sumit &amp; Sona crest" decoding="async" />
            <span class="event-monogram">S<span class="event-monogram-amp">&amp;</span>S</span>
          </div>
          <span class="venue-pill-tag">${WEDDING_VENUE.badge}</span>
          <div class="venue-gallery-card">
            <div class="venue-gallery-frame" id="venueGalleryFrame" role="button" tabindex="0" aria-label="Open Milano Hotel photos full screen">
              ${venueMainImgsHtml}
              <button class="venue-nav-btn is-prev" type="button" id="venuePrevBtn" aria-label="Previous venue photo">‹</button>
              <button class="venue-nav-btn is-next" type="button" id="venueNextBtn" aria-label="Next venue photo">›</button>
            </div>
            <div class="venue-gallery-meta">
              <span id="venuePhotoCaption">${WEDDING_VENUE.photos[activeVenueIdx].caption}</span>
              <span id="venuePhotoCount">${activeVenueIdx + 1} / ${WEDDING_VENUE.photos.length}</span>
            </div>
            <div class="venue-thumbs-row">${venueThumbsHtml}</div>
          </div>
          <div>
            <h2 class="venue-name-display" style="font-size:24px;">${WEDDING_VENUE.name}</h2>
            <p class="venue-address-line" style="font-size:10.5px;">${WEDDING_VENUE.address}</p>
          </div>
          <a class="venue-directions-btn" href="${WEDDING_VENUE.mapUrl}" target="_blank" rel="noopener noreferrer">
            Get directions ↗
          </a>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>${WEDDING_VENUE.name}</span>
      </div>
    `));

    // Sheet 10: DEDICATED RECEPTION / PRITIBHOJ VENUE (Bairiya, Daltonganj)
    sheetsStage.appendChild(createSheet(RECEPTION_VENUE_PAGE_IDX, `
      <div class="sheet-face sheet-front" style="background:linear-gradient(180deg, #fffaf6 0%, #f8eef1 100%); border-color:#b25673;">
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content venue-sheet-content">
          <div class="page-crest-row">
            <img class="event-crest-mini" src="assets/couple_logo.png?v=47" alt="Sumit &amp; Sona crest" decoding="async" />
            <span class="event-monogram">S<span class="event-monogram-amp">&amp;</span>S</span>
          </div>
          <span class="venue-pill-tag">${RECEPTION_VENUE.badge}</span>
          <div class="venue-photo-card" id="receptionPhotoCard" role="button" tabindex="0" aria-label="Open Reception venue photo full screen">
            <img src="${RECEPTION_VENUE.photo}" alt="${RECEPTION_VENUE.name}" />
          </div>
          <div>
            <h2 class="venue-name-display">${RECEPTION_VENUE.name}</h2>
            <p class="venue-address-line">${RECEPTION_VENUE.address}</p>
          </div>
          <a class="venue-directions-btn" href="${RECEPTION_VENUE.mapUrl}" target="_blank" rel="noopener noreferrer">
            Get directions ↗
          </a>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>${RECEPTION_VENUE.name}</span>
      </div>
    `));

    // Sheet 11: OUR MOMENTS (5 real photos of Sumit & Sona!)
    const mainImgsHtml = MOMENTS.map((m, idx) => `
      <img class="moments-main-img ${idx === activeMomentIdx ? 'is-active' : ''}" data-moment-main="${idx}" src="${m.src}" alt="${m.caption}" />
    `).join('');

    const thumbsHtml = MOMENTS.map((m, idx) => `
      <button class="moment-thumb ${idx === activeMomentIdx ? 'is-active' : ''}" type="button" data-moment-thumb="${idx}" aria-label="Show photo ${idx + 1}: ${m.caption}">
        <img src="${m.src}" alt="${m.caption}" />
      </button>
    `).join('');

    sheetsStage.appendChild(createSheet(MOMENTS_PAGE_IDX, `
      <div class="sheet-face sheet-front" style="background:linear-gradient(180deg, #fffaf6 0%, #f7e8e3 100%); border-color:#b25673;">
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content moments-sheet-content">
          <div class="moments-header">
            <div class="moments-eyebrow page-crest-row">
              <img class="event-crest-mini" src="assets/couple_logo.png?v=47" alt="Sumit &amp; Sona crest" decoding="async" />
              <span class="event-monogram">S<span class="event-monogram-amp">&amp;</span>S</span>
              <span>CAPTURED MEMORIES</span>
            </div>
            <h2 class="moments-title">Our Moments</h2>
          </div>

          <div class="moments-polaroid" id="momentsPolaroid" role="button" tabindex="0" aria-label="Open full photo viewer">
            <div class="moments-frame">${mainImgsHtml}</div>
            <div class="moments-caption-row">
              <span id="momentCaption">${MOMENTS[activeMomentIdx].caption}</span>
              <span class="moments-count" id="momentCount">${activeMomentIdx + 1} / ${MOMENTS.length}</span>
            </div>
          </div>

          <div class="moments-thumbs">${thumbsHtml}</div>
          <div class="moments-hint">Tap photo to view full screen</div>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>Our Moments · Sumit &amp; Sona</span>
      </div>
    `));

    // Sheet 10: JANUARY 2027 CALENDAR PAGE
    const calSheetIdx = CAL_PAGE_IDX;
    sheetsStage.appendChild(createSheet(calSheetIdx, `
      <div class="sheet-face sheet-front" style="background:#fcf3f5; border-color:#aa4666;">
        <img class="sheet-art" decoding="async" src="assets/calendar_bg.jpg" alt="January 2027 wedding calendar background" />
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content calendar-page-content">
          <div class="cal-eyebrow page-crest-row">
            <img class="event-crest-mini" src="assets/couple_logo.png?v=47" alt="Sumit &amp; Sona crest" decoding="async" />
            <span class="event-monogram">S<span class="event-monogram-amp">&amp;</span>S</span>
            <span>SAVE US A LITTLE SPACE</span>
          </div>
          <h2 class="cal-title">A day with our people</h2>

          <div class="cal-month-box">
            <div class="cal-month-label">JANUARY 2027</div>
            <div class="cal-grid" id="janGrid">
              ${buildJan2027GridHtml()}
            </div>
            <div class="cal-tooltip" id="calTooltip">
              <div class="cal-tip-row"><span>Tap a marked date or</span><button class="save-mini-btn" type="button" id="saveAllDatesBtn">Save all dates ↓</button></div>
            </div>
          </div>

          <div class="countdown-card" aria-label="Countdown to wedding day">
            <div class="countdown-inner">
              <p class="countdown-heading">Counting down to our forever</p>
              <div class="countdown-grid">
                <div class="cd-tile">
                  <span class="cd-num" data-cd="days">--</span>
                  <span class="cd-lbl">DAYS</span>
                </div>
                <div class="cd-tile">
                  <span class="cd-num" data-cd="hours">--</span>
                  <span class="cd-lbl">HOURS</span>
                </div>
                <div class="cd-tile">
                  <span class="cd-num" data-cd="minutes">--</span>
                  <span class="cd-lbl">MINUTES</span>
                </div>
                <div class="cd-tile">
                  <span class="cd-num is-seconds" data-cd="seconds">--</span>
                  <span class="cd-lbl">SECONDS</span>
                </div>
              </div>
            </div>
          </div>

          <div class="cal-note-card">
            We would love you to bless this new chapter.
            <div class="cal-couplet-hi">जीवन की मधुमय बेला में युग युग तक इनका साथ रहे। फूले फले दाम्पत्य जीवन जब तक पृथ्वी आकाश रहे ॥</div>
            <div class="cal-signature">Sumit &amp; Sona</div>
          </div>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>With love, always</span>
      </div>
    `));

    // Sheet 13: GRAND FINALE RSVP PAGE
    sheetsStage.appendChild(createSheet(RSVP_PAGE_IDX, `
      <div class="sheet-face sheet-front" style="background:#fffaf6; border-color:#b88a44;">
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content rsvp-sheet-content" id="rsvpSheetContent"></div>
      </div>
      <div class="sheet-face sheet-back">
        <span>Sumit &amp; Sona · RSVP</span>
      </div>
    `));
    renderRsvpSheet();

    // Sheet 14: FINAL THANK YOU & CONTACT DETAILS PAGE
    const tyCornerSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 22V9C2 5 5 2 9 2h13"/><path d="M6 22V11c0-3 2-5 5-5h11" opacity="0.55"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`;
    sheetsStage.appendChild(createSheet(THANKYOU_PAGE_IDX, `
      <div class="sheet-face sheet-front" style="background:#fffaf6; border-color:#b88a44;">
        <div class="sheet-cast-shadow"></div>
        <div class="sheet-content thankyou-sheet-content">
          <span class="invite-corner is-tl" aria-hidden="true">${tyCornerSvg}</span>
          <span class="invite-corner is-tr" aria-hidden="true">${tyCornerSvg}</span>
          <span class="invite-corner is-bl" aria-hidden="true">${tyCornerSvg}</span>
          <span class="invite-corner is-br" aria-hidden="true">${tyCornerSvg}</span>

          <div class="thankyou-header">
            <div class="thankyou-eyebrow page-crest-row">
              <img class="event-crest-mini" src="assets/couple_logo.png?v=47" alt="Sumit &amp; Sona crest" decoding="async" />
              <span class="event-monogram">S<span class="event-monogram-amp">&amp;</span>S</span>
              <span>WITH GRATITUDE &amp; LOVE</span>
            </div>
            <h2 class="thankyou-title">Thank You</h2>
            <p class="thankyou-sub">Your blessings mean the world to our family</p>
          </div>

          <div class="thankyou-inquiry">
            <div class="inquiry-avatar">
              <img src="assets/groom_brother.jpg" alt="Sujit Prakash" />
            </div>
            <span class="inquiry-role-pill">GROOM’S YOUNGER BROTHER</span>
            <div class="inquiry-name">Sujit Prakash</div>
            <div class="inquiry-phone">+91 87092 78728</div>
            <p class="inquiry-desc">Call or WhatsApp for directions, stay, or schedule details.</p>
            <div class="inquiry-actions">
              <a class="inquiry-btn is-call" href="tel:+918709278728">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Call
              </a>
              <a class="inquiry-btn is-wa" href="https://wa.me/918709278728?text=Namaste%20Sujit%2C%20I%20have%20an%20inquiry%20regarding%20Sumit%20%26%20Sona%27s%20wedding." target="_blank" rel="noopener noreferrer">
                <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                WhatsApp
              </a>
            </div>
          </div>

          <div class="thankyou-footer">
            <div class="thankyou-hosts"><strong>Entire Prakash Family</strong> · Bairiya, Daltonganj</div>
            <button class="rsvp-link-btn" type="button" id="thankyouAllContactBtn" style="font-size:10px;">View full contact &amp; venues</button>
            <div class="thankyou-sign">Sumit &amp; Sona</div>
          </div>
        </div>
      </div>
      <div class="sheet-face sheet-back">
        <span>Thank You · Sumit &amp; Sona</span>
      </div>
    `));

    bindSheetInteractions();
    applyPageState(false);
  }

  function createSheet(index, innerHtml) {
    const el = document.createElement('article');
    el.className = 'sheet';
    el.dataset.index = String(index);
    el.style.zIndex = String(TOTAL_PAGES - index);
    el.innerHTML = innerHtml;
    return el;
  }

  function buildJan2027GridHtml() {
    const dows = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const eventByDay = {};
    EVENTS.forEach(ev => {
      if (!eventByDay[ev.calDay]) eventByDay[ev.calDay] = ev;
    });

    let html = dows.map(d => `<span class="cal-dow">${d}</span>`).join('');
    for (let b = 0; b < 4; b++) html += `<span></span>`;

    for (let day = 1; day <= 31; day++) {
      const ev = eventByDay[day];
      if (day === 19) {
        html += `
          <button class="cal-day is-event is-wedding" type="button" data-cal-day="19" aria-label="Jan 19: Baraat & Wedding">
            19
            <svg class="cal-circle-svg" viewBox="0 0 40 40" fill="none">
              <path d="M21 5 C31 4, 37 11, 36 21 C35 31, 27 36, 17 35 C8 34, 4 27, 5 17 C6 9, 13 5, 22 6" stroke="#9e2f50" stroke-width="1.8" stroke-linecap="round"/>
              <path d="M18 7 C29 6, 35 13, 34 22 C33 30, 25 34, 16 33 C9 32, 6 24, 7 16" stroke="#9e2f50" stroke-width="1" stroke-linecap="round" opacity="0.6"/>
            </svg>
          </button>`;
      } else if (ev) {
        html += `<button class="cal-day is-event" type="button" data-cal-day="${day}" aria-label="Jan ${day}: ${ev.title}">${day}</button>`;
      } else {
        html += `<span class="cal-day">${day}</span>`;
      }
    }
    return html;
  }

  /* =========================================================
     SYNC EMBEDDED MP4 VIDEO CLIPS WITH ACTIVE PAGE
     ========================================================= */
  function syncActiveVideoClips(delayPlay = false) {
    clearTimeout(videoPlayTimer);
    let activeVid = null;
    sheetsStage.querySelectorAll('video.event-clip').forEach(vid => {
      const pageIdx = Number(vid.dataset.videoPage);
      if (Math.abs(pageIdx - currentPage) <= 1 && vid.preload !== 'auto') {
        vid.preload = 'auto';
      }
      if (pageIdx === currentPage) {
        activeVid = vid;
      } else {
        vid.pause();
      }
    });

    if (!activeVid) return;
    const startActive = () => {
      if (Number(activeVid.dataset.videoPage) !== currentPage) return;
      try {
        if (activeVid.currentTime > 0.25) activeVid.currentTime = 0;
      } catch {}
      activeVid.play().catch(() => {});
    };

    if (delayPlay) {
      videoPlayTimer = setTimeout(startActive, 280);
    } else {
      startActive();
    }
  }

  /* =========================================================
     PAGE FLIP ENGINE & TRANSITIONS
     ========================================================= */
  function applyPageState(animate = true, flippingIdx = -1) {
    const sheets = sheetsStage.querySelectorAll('.sheet');
    deskCalendar.classList.toggle('is-cover', currentPage === 0);
    deskCalendar.classList.toggle('is-couple', currentPage === 1);
    if (coverCountdown) {
      coverCountdown.classList.toggle('is-hidden', currentPage !== 0);
    }

    sheets.forEach((sheet, idx) => {
      const flipped = idx < currentPage;
      const isFlippingNow = idx === flippingIdx;
      const isFarAhead = idx > currentPage + 1 && !isFlippingNow;
      sheet.classList.toggle('is-flipped', flipped);

      if (isFlippingNow) {
        // Keep visibly arcing above the spiral rings, fading cleanly before top header
        sheet.style.zIndex = String(48);
        sheet.classList.remove('is-hidden-back', 'is-far-stack');
      } else if (flipped) {
        sheet.style.zIndex = String(1 + idx);
        sheet.classList.add('is-hidden-back');
        sheet.classList.remove('is-far-stack');
      } else if (isFarAhead) {
        sheet.style.zIndex = String(TOTAL_PAGES + 10 - idx);
        sheet.classList.remove('is-hidden-back');
        sheet.classList.add('is-far-stack');
      } else {
        sheet.style.zIndex = String(TOTAL_PAGES + 10 - idx);
        sheet.classList.remove('is-hidden-back', 'is-far-stack');
      }

      if (!animate) {
        sheet.style.transition = 'none';
        void sheet.offsetHeight;
        sheet.style.transition = '';
      }
    });

    pageDots.querySelectorAll('.page-dot').forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === currentPage);
    });

    prevBtn.hidden = currentPage === 0;
    if (currentPage === 0) {
      turnCtaLabel.textContent = 'Open our calendar';
      turnHint.textContent = 'Drag to explore · tap to open';
    } else if (currentPage === TOTAL_PAGES - 1) {
      turnCtaLabel.textContent = 'Back to cover';
      turnHint.textContent = 'With love · Sumit & Sona';
    } else {
      turnCtaLabel.textContent = 'Turn the page';
      let nextName = 'RSVP';
      if (currentPage === 1) nextName = 'Scratch the Date';
      else if (currentPage === SCRATCH_PAGE_IDX) nextName = 'Sumit weds Sona';
      else if (currentPage === BLESSING_PAGE_IDX) nextName = 'Seven Promises';
      else if (currentPage === PHERAS_PAGE_IDX) nextName = 'Invitation & Schedule';
      else if (currentPage === INVITE_PAGE_IDX) nextName = EVENTS[0].title;
      else if (currentPage === VENUE_PAGE_IDX) nextName = 'Reception Venue';
      else if (currentPage === RECEPTION_VENUE_PAGE_IDX) nextName = 'Our Moments';
      else if (currentPage === MOMENTS_PAGE_IDX) nextName = 'January 2027';
      else if (currentPage === CAL_PAGE_IDX) nextName = 'RSVP';
      else if (currentPage === RSVP_PAGE_IDX) nextName = 'Thank You & Contact';
      else if (currentPage === EVENT_START_IDX + EVENTS.length - 1) nextName = 'Wedding Venue';
      else if (currentPage >= EVENT_START_IDX && currentPage < EVENT_START_IDX + EVENTS.length - 1) {
        nextName = EVENTS[currentPage - EVENT_START_IDX + 1].title;
      }
      turnHint.textContent = `Next · ${nextName}`;
    }

    // Trigger one-after-another pop-out animation on the Invitation & Schedule calendar sheet
    const inviteSheet = sheetsStage.querySelector(`.sheet[data-index="${INVITE_PAGE_IDX}"]`);
    if (inviteSheet) {
      if (currentPage === INVITE_PAGE_IDX) {
        inviteSheet.classList.remove('is-active-invite');
        void inviteSheet.offsetWidth;
        inviteSheet.classList.add('is-active-invite');
      } else {
        inviteSheet.classList.remove('is-active-invite');
      }
    }

    // Auto-cycle Our Moments, Wedding Venue & Seven Promises gently only while viewing each page
    clearInterval(momentTimer);
    clearInterval(venueTimer);
    clearInterval(pheraTimer);
    if (currentPage === PHERAS_PAGE_IDX) {
      pheraTimer = setInterval(() => {
        if (currentPage === PHERAS_PAGE_IDX) {
          setActivePhera((activePheraIdx + 1) % SEVEN_PROMISES.length);
        }
      }, 4200);
    }
    if (currentPage === MOMENTS_PAGE_IDX) {
      momentTimer = setInterval(() => {
        if (photoLightbox.hidden && currentPage === MOMENTS_PAGE_IDX) {
          setActiveMoment((activeMomentIdx + 1) % MOMENTS.length);
        }
      }, 3200);
    }
    if (currentPage === VENUE_PAGE_IDX) {
      venueTimer = setInterval(() => {
        if (photoLightbox.hidden && currentPage === VENUE_PAGE_IDX) {
          setActiveVenuePhoto((activeVenueIdx + 1) % WEDDING_VENUE.photos.length);
        }
      }, 3800);
    }

    syncActiveVideoClips(animate);
    if (animate) stopAllEventAnimations();
  }

  function goToPage(target, userInitiated = false) {
    if (userInitiated && autoPlayActive) stopAutoPlay();
    if (isTransitioning) return;
    if (target < 0) target = 0;
    if (target >= TOTAL_PAGES) target = 0;
    if (target === currentPage) return;

    const myToken = ++flipToken;
    isTransitioning = true;
    const movingForward = target > currentPage;
    const flipIdx = movingForward ? currentPage : target;
    const flipSheet = sheetsStage.querySelector(`.sheet[data-index="${flipIdx}"]`);
    const nextSheet = sheetsStage.querySelector(`.sheet[data-index="${target}"]`);

    // Start real music automatically on first tap from cover if not playing
    if (currentPage === 0 && target === 1 && userInitiated && !SoundEngine.playing) {
      SoundEngine.start();
    }

    // Clear previous reveal/flip states so re-entering replays cascade smoothly
    sheetsStage.querySelectorAll('.sheet.is-revealing').forEach(s => s.classList.remove('is-revealing'));
    sheetsStage.querySelectorAll('.sheet.is-flipping').forEach(s => s.classList.remove('is-flipping', 'is-flip-fwd', 'is-flip-back'));

    if (flipSheet) {
      flipSheet.classList.remove('is-hidden-back', 'is-far-stack');
      flipSheet.classList.add('is-flipping', movingForward ? 'is-flip-fwd' : 'is-flip-back');
      // Force layout before transform so transition always arcs cleanly
      void flipSheet.offsetWidth;
    }

    // Play realistic physical spiral-calendar page-flip sound right on the turn!
    SoundEngine.playPageFlip(movingForward);

    currentPage = target;
    applyPageState(true, flipIdx);

    if (nextSheet) {
      nextSheet.classList.remove('is-far-stack', 'is-hidden-back');
      nextSheet.classList.add('is-revealing');
    }

    setTimeout(() => {
      if (myToken !== flipToken) return;
      if (flipSheet) {
        flipSheet.classList.remove('is-flipping', 'is-flip-fwd', 'is-flip-back');
        if (flipIdx < currentPage) {
          flipSheet.classList.add('is-hidden-back');
          flipSheet.style.zIndex = String(1 + flipIdx);
        } else {
          flipSheet.style.zIndex = String(TOTAL_PAGES + 10 - flipIdx);
        }
      }
      isTransitioning = false;
    }, 640);

    setTimeout(() => {
      if (nextSheet) nextSheet.classList.remove('is-revealing');
    }, 850);
  }

  function nextPage(userInitiated = true) {
    if (currentPage === TOTAL_PAGES - 1) goToPage(0, userInitiated);
    else goToPage(currentPage + 1, userInitiated);
  }

  function prevPage() {
    if (currentPage > 0) goToPage(currentPage - 1, true);
  }

  /* =========================================================
     INTERACTIVE EVENT FX & PARTICLES
     ========================================================= */
  function spawnParticles(type, count = 14, originX = null, originY = null) {
    const palettes = {
      dhanbati: ['#f6b93b', '#e58e26', '#f8c291', '#fff3c4'],
      mocktail: ['#e8b454', '#f7d996', '#b55d72', '#233044', '#fff5de'],
      haldi: ['#ffd32a', '#ffb142', '#ff9f1a', '#ffeaa7'],
      mehndi: ['#26a674', '#168058', '#d4af37', '#7bed9f'],
      wedding: ['#ff7b9c', '#f8a5c2', '#ffd1dc', '#ffb142', '#ffffff'],
      reception: ['#ffd89b', '#e8a2b4', '#fff5e4', '#d4af37', '#f7c5d3'],
    };
    const colors = palettes[type] || palettes.wedding;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      const isPetal = type === 'wedding' || type === 'haldi' || type === 'mehndi' || (type === 'dhanbati' ? Math.random() > 0.42 : Math.random() > 0.4);
      p.className = 'fx-particle' + (isPetal ? ' is-petal' : ' is-spark');
      const size = (type === 'dhanbati' ? 7 : 6) + Math.random() * (type === 'dhanbati' ? 10 : 9);
      p.style.width = `${size}px`;
      p.style.height = `${isPetal ? size * 1.45 : size}px`;
      p.style.background = colors[Math.floor(Math.random() * colors.length)];
      p.style.left = originX !== null ? `${originX + (Math.random() - 0.5) * 40}%` : `${12 + Math.random() * 76}%`;
      p.style.top = originY !== null ? `${originY + (Math.random() - 0.5) * 28}%` : `${26 + Math.random() * 48}%`;
      p.style.setProperty('--dx', `${(Math.random() - 0.5) * 165}px`);
      p.style.setProperty('--dy', `${type === 'wedding' ? (70 + Math.random() * 145) : (-85 - Math.random() * 140)}px`);
      p.style.setProperty('--sc', `${0.75 + Math.random() * 0.95}`);
      p.style.setProperty('--rot', `${(Math.random() - 0.5) * 520}deg`);
      p.style.setProperty('--dur', `${1.5 + Math.random() * 1.2}s`);
      p.style.animationDelay = `${Math.random() * 0.22}s`;
      fxLayer.appendChild(p);
      setTimeout(() => p.remove(), 3000);
    }
  }

  function stopAllEventAnimations() {
    Object.values(activeFxIntervals).forEach(clearInterval);
    activeFxIntervals = {};
    sheetsStage.querySelectorAll('.sheet').forEach(s => {
      s.classList.remove('is-playing-memory', 'anim-memory', 'anim-dhol', 'anim-sway', 'anim-giggle');
    });
    EVENTS.forEach(ev => {
      if (ev.actionType !== 'rub') {
        const btn = sheetsStage.querySelector(`[data-action="${ev.id}"]`);
        const cap = sheetsStage.querySelector(`[data-caption="${ev.id}"]`);
        if (btn) {
          btn.textContent = ev.actionLabel;
          btn.classList.remove('is-active');
        }
        if (cap) cap.textContent = ev.actionHint;
      }
    });
  }

  function advanceRub(ev, amount = 25) {
    const sheetIdx = EVENT_START_IDX + EVENTS.findIndex(e => e.id === ev.id);
    const sheet = sheetsStage.querySelector(`.sheet[data-index="${sheetIdx}"]`);
    const btn = sheetsStage.querySelector(`[data-action="${ev.id}"]`);
    const meter = sheetsStage.querySelector(`[data-meter="${ev.id}"]`);
    const cap = sheetsStage.querySelector(`[data-caption="${ev.id}"]`);

    if (rubProgress[ev.id] >= 100) {
      rubProgress[ev.id] = 0;
      if (sheet) sheet.classList.remove('is-haldi-glow', 'is-mehndi-glow');
      if (btn) { btn.textContent = ev.actionLabel; btn.classList.remove('is-active'); }
      if (meter) meter.style.width = '0%';
      if (cap) cap.textContent = ev.actionHint;
      return;
    }

    rubProgress[ev.id] = Math.min(100, (rubProgress[ev.id] || 0) + amount);
    const pct = rubProgress[ev.id];
    if (meter) meter.style.width = `${pct}%`;
    spawnParticles(ev.fxType, 12, 42, 46);
    if (sheet) sheet.classList.add(ev.id === 'haldi' ? 'is-haldi-glow' : 'is-mehndi-glow');

    if (pct >= 100) {
      if (btn) { btn.textContent = 'Replay'; btn.classList.add('is-active'); }
      if (cap) cap.textContent = ev.actionDoneText;
      spawnParticles(ev.fxType, 26, 44, 42);
      SoundEngine.playChime();
      showToast(ev.id === 'haldi' ? 'Golden Haldi applied! ✨' : 'Rich Mehndi applied! 💚');
    } else if (cap) {
      cap.textContent = `${pct}% · ${ev.id === 'haldi' ? 'golden glow!' : 'rich color!'}`;
    }
  }

  function toggleEventAction(ev) {
    const sheetIdx = EVENT_START_IDX + EVENTS.findIndex(e => e.id === ev.id);
    const sheet = sheetsStage.querySelector(`.sheet[data-index="${sheetIdx}"]`);
    const btn = sheetsStage.querySelector(`[data-action="${ev.id}"]`);
    const cap = sheetsStage.querySelector(`[data-caption="${ev.id}"]`);
    if (!sheet || !btn) return;

    if (ev.actionType === 'rub') {
      advanceRub(ev, 25);
      return;
    }

    const isActive = sheet.classList.contains('is-playing-memory');
    stopAllEventAnimations();

    if (!isActive) {
      sheet.classList.add('is-playing-memory');
      if (!ev.clip && ev.actionType === 'memory') sheet.classList.add('anim-memory');
      if (ev.id === 'baraat') sheet.classList.add('anim-dhol');
      else if (ev.actionType === 'sway') sheet.classList.add('anim-sway');
      if (ev.actionType === 'giggle') sheet.classList.add('anim-giggle');
      btn.textContent = 'Pause';
      btn.classList.add('is-active');
      if (cap) {
        cap.textContent = ev.id === 'wedding'
          ? 'Showering floral blessings…'
          : (ev.id === 'dhanbati'
            ? 'Showering golden blessings…'
            : (ev.id === 'mocktail'
              ? 'Cheers under the twilight lights…'
              : (ev.id === 'baraat' ? 'Dhol beats playing…' : 'Celebrating together…')));
      }
      SoundEngine.playChime();
      spawnParticles(ev.fxType, ev.id === 'dhanbati' || ev.id === 'baraat' ? 24 : 20, 50, ev.id === 'baraat' ? 46 : 50);
      activeFxIntervals[ev.id] = setInterval(() => spawnParticles(ev.fxType, 12), 680);
    }
  }

  function bindSheetInteractions() {
    sheetsStage.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const ev = EVENTS.find(item => item.id === btn.dataset.action);
        if (ev) toggleEventAction(ev);
      });
    });

    sheetsStage.querySelectorAll('[data-save-ics]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const ev = EVENTS.find(item => item.id === btn.dataset.saveIcs);
        if (ev) downloadIcs(ev);
      });
    });

    sheetsStage.querySelectorAll('[data-read-more]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const ev = EVENTS.find(item => item.id === btn.dataset.readMore);
        openDetailsModal(ev || null);
      });
    });

    const resetVenueTimer = () => {
      clearInterval(venueTimer);
      if (currentPage === VENUE_PAGE_IDX) {
        venueTimer = setInterval(() => {
          if (photoLightbox.hidden && currentPage === VENUE_PAGE_IDX) {
            setActiveVenuePhoto((activeVenueIdx + 1) % WEDDING_VENUE.photos.length);
          }
        }, 3800);
      }
    };

    sheetsStage.querySelectorAll('[data-venue-thumb]').forEach(btn => {
      btn.addEventListener('pointerdown', (e) => e.stopPropagation());
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setActiveVenuePhoto(Number(btn.dataset.venueThumb));
        resetVenueTimer();
      });
    });

    const venuePrevBtn = document.getElementById('venuePrevBtn');
    const venueNextBtn = document.getElementById('venueNextBtn');
    if (venuePrevBtn) {
      venuePrevBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      venuePrevBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setActiveVenuePhoto(activeVenueIdx - 1);
        resetVenueTimer();
      });
    }
    if (venueNextBtn) {
      venueNextBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      venueNextBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setActiveVenuePhoto(activeVenueIdx + 1);
        resetVenueTimer();
      });
    }

    const venueFrame = document.getElementById('venueGalleryFrame');
    if (venueFrame) {
      let vxStart = null;
      venueFrame.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        vxStart = e.clientX;
      });
      venueFrame.addEventListener('click', (e) => {
        e.stopPropagation();
        if (vxStart !== null && Math.abs(e.clientX - vxStart) > 28) {
          setActiveVenuePhoto(activeVenueIdx + (e.clientX < vxStart ? 1 : -1));
          resetVenueTimer();
          vxStart = null;
          return;
        }
        vxStart = null;
        openVenueLightbox(activeVenueIdx);
      });
    }

    const receptionPhotoCard = document.getElementById('receptionPhotoCard');
    if (receptionPhotoCard) {
      receptionPhotoCard.addEventListener('pointerdown', (e) => e.stopPropagation());
      receptionPhotoCard.addEventListener('click', (e) => {
        e.stopPropagation();
        openReceptionLightbox();
      });
    }

    // Seven Rounds, Seven Promises (सात फेरे) controls
    const resetPheraTimer = () => {
      clearInterval(pheraTimer);
      if (currentPage === PHERAS_PAGE_IDX) {
        pheraTimer = setInterval(() => {
          if (currentPage === PHERAS_PAGE_IDX) {
            setActivePhera((activePheraIdx + 1) % SEVEN_PROMISES.length);
          }
        }, 4200);
      }
    };
    const pPrev = document.getElementById('pheraPrevBtn');
    const pNext = document.getElementById('pheraNextBtn');
    if (pPrev) {
      pPrev.addEventListener('pointerdown', (e) => e.stopPropagation());
      pPrev.addEventListener('click', (e) => {
        e.stopPropagation();
        setActivePhera(activePheraIdx - 1);
        resetPheraTimer();
      });
    }
    if (pNext) {
      pNext.addEventListener('pointerdown', (e) => e.stopPropagation());
      pNext.addEventListener('click', (e) => {
        e.stopPropagation();
        setActivePhera(activePheraIdx + 1);
        resetPheraTimer();
      });
    }
    sheetsStage.querySelectorAll('[data-phera-dot]').forEach(btn => {
      btn.addEventListener('pointerdown', (e) => e.stopPropagation());
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setActivePhera(Number(btn.dataset.pheraDot));
        resetPheraTimer();
      });
    });
    const pStage = document.getElementById('pheraCardStage');
    if (pStage) {
      let pxStart = null;
      pStage.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        pxStart = e.clientX;
      });
      pStage.addEventListener('click', (e) => {
        e.stopPropagation();
        if (pxStart !== null && Math.abs(e.clientX - pxStart) > 24) {
          setActivePhera(activePheraIdx + (e.clientX < pxStart ? 1 : -1));
        } else {
          setActivePhera(activePheraIdx + 1);
        }
        pxStart = null;
        resetPheraTimer();
      });
    }

    sheetsStage.querySelectorAll('[data-moment-thumb]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setActiveMoment(Number(btn.dataset.momentThumb));
      });
    });

    const polaroid = document.getElementById('momentsPolaroid');
    if (polaroid) {
      polaroid.addEventListener('click', (e) => {
        e.stopPropagation();
        openLightbox(activeMomentIdx);
      });
      polaroid.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(activeMomentIdx);
        }
      });
    }

    sheetsStage.querySelectorAll('[data-cal-day]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const day = Number(btn.dataset.calDay);
        const tooltip = document.getElementById('calTooltip');
        if (!tooltip) return;
        const dayEvents = EVENTS.filter(item => item.calDay === day);
        if (dayEvents.length) {
          tooltip.innerHTML = dayEvents.map(ev =>
            `<div class="cal-tip-row"><span><strong>${ev.title}</strong> (${ev.dayLabel.split('·')[0].trim()})</span><button class="save-mini-btn" type="button" data-cal-save="${ev.id}">Save ↓</button></div>`
          ).join('');
          tooltip.querySelectorAll('[data-cal-save]').forEach(sbtn => {
            sbtn.addEventListener('click', (se) => {
              se.stopPropagation();
              const targetEv = EVENTS.find(item => item.id === sbtn.dataset.calSave);
              if (targetEv) downloadIcs(targetEv);
            });
          });
        }
        SoundEngine.playChime();
      });
    });

    const saveAllBtn = document.getElementById('saveAllDatesBtn');
    if (saveAllBtn) {
      saveAllBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        downloadAllIcs();
      });
    }

    const tyAllBtn = document.getElementById('thankyouAllContactBtn');
    if (tyAllBtn) {
      tyAllBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openContactModal();
      });
    }

    initScratchCard();
  }

  /* =========================================================
     DOWNLOAD .ICS CALENDAR INVITE
     ========================================================= */
  function downloadIcs(ev) {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sumit and Sona Wedding//EN',
      'BEGIN:VEVENT',
      `UID:${ev.id}-sumit-sona-2027@wedding`,
      `DTSTAMP:20261225T150000Z`,
      `DTSTART:${ev.icsStart}`,
      `DTEND:${ev.icsEnd}`,
      `SUMMARY:${ev.title} — Sumit & Sona`,
      `LOCATION:${ev.venueFull}`,
      `DESCRIPTION:${ev.descriptionEn}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Sumit-Sona-${ev.id}-2027.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Saved ${ev.title} to calendar ↓`);
  }

  function downloadAllIcs() {
    const blocks = EVENTS.map(ev => [
      'BEGIN:VEVENT',
      `UID:${ev.id}-sumit-sona-2027@wedding`,
      `DTSTAMP:20261225T150000Z`,
      `DTSTART:${ev.icsStart}`,
      `DTEND:${ev.icsEnd}`,
      `SUMMARY:${ev.title} — Sumit & Sona`,
      `LOCATION:${ev.venueFull}`,
      `DESCRIPTION:${ev.descriptionEn}`,
      'END:VEVENT'
    ].join('\r\n')).join('\r\n');

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Sumit and Sona Wedding//EN',
      blocks,
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Sumit-Sona-All-Wedding-Events-2027.ics';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Saved all 6 wedding events ↓');
  }

  /* =========================================================
     GOLD-FOIL INTERACTIVE WEDDING DAY SCRATCH CARD
     ========================================================= */
  function initScratchCard() {
    const canvas = document.getElementById('scratchCanvas');
    const pill = document.getElementById('scratchStatusPill');
    const resetBtn = document.getElementById('scratchResetBtn');
    const saveBtn = document.getElementById('scratchSaveBtn');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const W = 308;
    const H = 218;
    canvas.width = W;
    canvas.height = H;

    let isScratching = false;
    let isDone = false;
    let checkTick = 0;

    function paintFoil() {
      isDone = false;
      canvas.classList.remove('is-revealed');
      if (resetBtn) resetBtn.hidden = true;
      if (pill) pill.textContent = '✦ Scratch here to reveal';

      ctx.globalCompositeOperation = 'source-over';
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#c79a4b');
      grad.addColorStop(0.28, '#edd5a4');
      grad.addColorStop(0.55, '#c89b4d');
      grad.addColorStop(0.8, '#f0dbb0');
      grad.addColorStop(1, '#b68436');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Brushed foil texture & subtle sparkles
      for (let i = 0; i < 420; i++) {
        const x = Math.random() * W;
        const y = Math.random() * H;
        const r = Math.random() * 1.6;
        ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255, 250, 232, 0.35)' : 'rgba(130, 88, 28, 0.14)';
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Delicate inner border
      ctx.strokeStyle = 'rgba(255, 250, 235, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(10, 10, W - 20, H - 20);

      // Centered foil engraving text
      ctx.fillStyle = 'rgba(94, 42, 24, 0.78)';
      ctx.textAlign = 'center';
      ctx.font = 'italic 600 28px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('Scratch Here', W / 2, H / 2 - 4);
      ctx.font = '600 10px Inter, system-ui, sans-serif';
      ctx.fillStyle = 'rgba(94, 42, 24, 0.65)';
      ctx.fillText('✦  TO REVEAL OUR WEDDING DAY  ✦', W / 2, H / 2 + 20);
    }

    function getPos(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * W,
        y: ((e.clientY - rect.top) / rect.height) * H,
      };
    }

    function scratchAt(x, y) {
      if (isDone) return;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
      checkTick++;
      if (checkTick % 6 === 0) checkProgress();
    }

    function checkProgress() {
      const data = ctx.getImageData(0, 0, W, H).data;
      let cleared = 0;
      const step = 16;
      let total = 0;
      for (let i = 3; i < data.length; i += 4 * step) {
        total++;
        if (data[i] < 128) cleared++;
      }
      const pct = Math.round((cleared / total) * 100);
      if (pct >= 42) {
        isDone = true;
        canvas.classList.add('is-revealed');
        if (pill) pill.textContent = '♥ 19 January 2027 revealed!';
        if (resetBtn) resetBtn.hidden = false;
        SoundEngine.playChime();
        spawnParticles('wedding', 30, 50, 48);
        showToast('Save the date — 19 January 2027! ♥');
      } else if (pill && pct > 0) {
        pill.textContent = `${pct}% revealed · keep scratching!`;
      }
    }

    paintFoil();

    canvas.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      isScratching = true;
      canvas.setPointerCapture?.(e.pointerId);
      const { x, y } = getPos(e);
      scratchAt(x, y);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isScratching) return;
      e.stopPropagation();
      e.preventDefault();
      const { x, y } = getPos(e);
      scratchAt(x, y);
    });

    ['pointerup', 'pointercancel', 'pointerleave'].forEach(evt => {
      canvas.addEventListener(evt, (e) => {
        if (!isScratching) return;
        e.stopPropagation();
        isScratching = false;
        if (!isDone) checkProgress();
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      resetBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        paintFoil();
      });
    }

    if (saveBtn) {
      saveBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      saveBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const weddingEv = EVENTS.find(item => item.id === 'wedding');
        if (weddingEv) downloadIcs(weddingEv);
      });
    }
  }

  /* =========================================================
     GRAND FINALE RSVP PAGE ("Will you come?" + Editorial Modal)
     (Matches uploaded video flow in our blush-gold-burgundy theme)
     ========================================================= */
  let rsvpDraft = {
    name: '',
    phone: '',
    attending: 'yes',
    guests: 1,
    events: [...RSVP_EVENT_CHIPS],
    note: '',
  };

  function syncRsvpToGoogleSheet(payload, isUpdate = false) {
    if (!RSVP_SHEET_WEBHOOK_URL || !RSVP_SHEET_WEBHOOK_URL.startsWith('https://script.google.com/')) {
      return;
    }
    try {
      fetch(RSVP_SHEET_WEBHOOK_URL, {
        method: 'POST',
        mode: 'no-cors',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          name: payload.name,
          phone: payload.phone,
          attending: payload.attending === 'yes' || payload.attending === true,
          guests: Number(payload.guests) || 1,
          events: Array.isArray(payload.events) ? payload.events : [],
          note: payload.note || '',
          source: isUpdate ? 'Website (Updated)' : 'Website',
        }),
      }).catch(() => {});
    } catch {}
  }

  function getSavedRsvp() {
    try {
      const raw = localStorage.getItem(RSVP_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function openRsvpModal(forceEdit = false) {
    const saved = getSavedRsvp();
    if (saved && forceEdit) {
      rsvpDraft = { ...rsvpDraft, ...saved, guests: Number(saved.guests) || 1 };
    }
    renderRsvpModal(forceEdit);
    rsvpModal.hidden = false;
  }

  function closeRsvpModal() {
    rsvpModal.hidden = true;
    renderRsvpSheet();
  }

  function openContactModal() {
    if (contactModal) contactModal.hidden = false;
  }

  function closeContactModal() {
    if (contactModal) contactModal.hidden = true;
  }

  function renderRsvpSheet() {
    const box = document.getElementById('rsvpSheetContent');
    if (!box) return;
    const saved = getSavedRsvp();

    if (saved) {
      const guestWord = Number(saved.guests) === 1 ? 'person' : 'people';
      box.innerHTML = `
        <div class="page-crest-row is-hero">
          <img class="event-crest-mini" src="assets/couple_logo.png?v=47" alt="Sumit &amp; Sona crest" decoding="async" />
          <span class="event-monogram">S<span class="event-monogram-amp">&amp;</span>S</span>
        </div>
        <h2 class="rsvp-cover-title">${saved.attending === 'yes' ? 'See you soon!' : 'With gratitude'}</h2>
        <p class="rsvp-cover-blessing">Your presence is truly important to us. We kindly request you to grace the occasion and shower your blessings upon the bride and groom.</p>
        <div class="rsvp-cover-box">
          <div class="rsvp-cover-box-inner">
            <p class="rsvp-cover-deadline">
              <strong>${escapeHtml(saved.name)}</strong><br>
              ${saved.attending === 'yes'
                ? `${saved.guests} ${guestWord} coming${saved.events?.length ? `: ${escapeHtml(saved.events.join(', '))}` : ''}.`
                : 'Thank you for sending your blessings.'}
            </p>
            <button class="rsvp-cover-cta" type="button" id="openRsvpBtn">View or edit reply</button>
            <button class="rsvp-cover-contact-btn" type="button" id="openContactBtn">Contact details</button>
          </div>
        </div>
        <p class="rsvp-cover-note">Sumit &amp; Sona · 19 January 2027</p>
      `;
    } else {
      box.innerHTML = `
        <div class="page-crest-row is-hero">
          <img class="event-crest-mini" src="assets/couple_logo.png?v=47" alt="Sumit &amp; Sona crest" decoding="async" />
          <span class="event-monogram">S<span class="event-monogram-amp">&amp;</span>S</span>
        </div>
        <h2 class="rsvp-cover-title">Will you join us?</h2>
        <p class="rsvp-cover-blessing">Your presence is truly important to us. We kindly request you to grace the occasion and shower your blessings upon the bride and groom.</p>
        <div class="rsvp-cover-box">
          <div class="rsvp-cover-box-inner">
            <p class="rsvp-cover-deadline">Kindly reply by 10 January 2027</p>
            <button class="rsvp-cover-cta" type="button" id="openRsvpBtn">Confirm Your Presence</button>
            <button class="rsvp-cover-contact-btn" type="button" id="openContactBtn">Contact details</button>
          </div>
        </div>
        <p class="rsvp-cover-note">With love · Sumit &amp; Sona</p>
      `;
    }

    const trigger = document.getElementById('openRsvpBtn');
    if (trigger) {
      trigger.addEventListener('pointerdown', (e) => e.stopPropagation());
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        openRsvpModal(Boolean(saved));
      });
    }

    const contactBtn = document.getElementById('openContactBtn');
    if (contactBtn) {
      contactBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      contactBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openContactModal();
      });
    }
  }

  function renderRsvpModal(forceEdit = false) {
    if (!rsvpModalInner) return;
    const saved = forceEdit ? null : getSavedRsvp();

    if (saved) {
      const guestWord = Number(saved.guests) === 1 ? 'person' : 'people';
      const evList = (saved.events || []).join(', ');
      const waText = [
        'Wedding RSVP — Sumit & Sona',
        `Name: ${saved.name}`,
        saved.phone ? `Contact: ${saved.phone}` : null,
        `Status: ${saved.attending === 'yes' ? "Yes, I'll be there" : "Sorry, can't make it"}`,
        saved.attending === 'yes' ? `Guests: ${saved.guests}` : null,
        saved.attending === 'yes' && evList ? `Celebrations: ${evList}` : null,
        saved.note ? `Wishes & blessings: ${saved.note}` : null,
      ].filter(Boolean).join('\n');

      rsvpModalInner.innerHTML = `
        <div class="rsvp-ed-done">
          <h2 class="rsvp-ed-done-title" id="rsvpModalTitle">
            ${saved.attending === 'yes'
              ? `See you in Daltonganj &amp; Dhanbad, ${escapeHtml(saved.name)}.`
              : `Thank you for your blessings, ${escapeHtml(saved.name)}.`}
          </h2>
          <p class="rsvp-ed-done-meta">
            ${saved.phone ? `Contact: ${escapeHtml(saved.phone)}<br>` : ''}
            ${saved.attending === 'yes'
              ? `${saved.guests} ${guestWord} coming${evList ? `: ${escapeHtml(evList)}` : ''}.`
              : 'We will miss celebrating with you in person.'}
            ${saved.note ? `<br><em>“${escapeHtml(saved.note)}”</em>` : ''}
          </p>
          <a class="rsvp-ed-wa" href="https://wa.me/918709278728?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener noreferrer">
            Send reply on WhatsApp ↗
          </a>
          <button class="rsvp-link-btn" type="button" id="rsvpChangeReplyBtn">Change your reply</button>
        </div>
      `;

      const chg = document.getElementById('rsvpChangeReplyBtn');
      if (chg) chg.addEventListener('click', () => openRsvpModal(true));
      return;
    }

    const chipsHtml = RSVP_EVENT_CHIPS.map(label => `
      <button class="rsvp-ed-pill ${rsvpDraft.events.includes(label) ? 'is-active' : ''}" type="button" data-ed-ev="${label}">${label}</button>
    `).join('');

    rsvpModalInner.innerHTML = `
      <h2 class="rsvp-ed-title" id="rsvpModalTitle">Will you join us?</h2>
      <p class="rsvp-ed-sub">Reply by 10 January 2027 so the family can plan rooms and seating.</p>

      <form class="rsvp-ed-form" id="rsvpEdForm" novalidate>
        <div class="rsvp-ed-field">
          <label class="rsvp-ed-label" for="rsvpEdName">Your name</label>
          <input class="rsvp-ed-input" id="rsvpEdName" type="text" placeholder="Enter your full name" value="${escapeHtml(rsvpDraft.name)}" required />
          <span class="rsvp-ed-help">Add your name so the family knows who is coming.</span>
        </div>

        <div class="rsvp-ed-field">
          <label class="rsvp-ed-label" for="rsvpEdPhone">Your contact / WhatsApp number</label>
          <input class="rsvp-ed-input" id="rsvpEdPhone" type="tel" inputmode="tel" placeholder="+91 98765 43210" value="${escapeHtml(rsvpDraft.phone)}" />
          <span class="rsvp-ed-help">So the family can share updates or reach out if needed.</span>
        </div>

        <div class="rsvp-ed-field">
          <span class="rsvp-ed-label">Are you coming?</span>
          <div class="rsvp-ed-pills">
            <button class="rsvp-ed-pill ${rsvpDraft.attending === 'yes' ? 'is-active' : ''}" type="button" data-ed-attend="yes">Yes, I'll be there</button>
            <button class="rsvp-ed-pill ${rsvpDraft.attending === 'no' ? 'is-active' : ''}" type="button" data-ed-attend="no">Sorry, can't make it</button>
          </div>
        </div>

        ${rsvpDraft.attending === 'yes' ? `
          <div class="rsvp-ed-field">
            <span class="rsvp-ed-label">Which celebrations?</span>
            <div class="rsvp-ed-pills">${chipsHtml}</div>
          </div>

          <div class="rsvp-ed-field">
            <span class="rsvp-ed-label">How many of you, including you?</span>
            <div class="rsvp-stepper">
              <button class="rsvp-step-btn" type="button" id="rsvpStepMinus" aria-label="Decrease guests">−</button>
              <span class="rsvp-step-count" id="rsvpStepCount">${rsvpDraft.guests}</span>
              <button class="rsvp-step-btn" type="button" id="rsvpStepPlus" aria-label="Increase guests">+</button>
            </div>
          </div>
        ` : ''}

        <div class="rsvp-ed-field">
          <label class="rsvp-ed-label" for="rsvpEdNote">Your wishes &amp; blessings</label>
          <input class="rsvp-ed-input" id="rsvpEdNote" type="text" placeholder="Wishes for Sumit &amp; Sona…" value="${escapeHtml(rsvpDraft.note)}" />
        </div>

        <div class="rsvp-ed-submit-row" style="gap:10px; flex-wrap:wrap;">
          <button class="rsvp-ed-submit" type="submit">Send reply</button>
          <button class="rsvp-cover-contact-btn" type="button" id="modalContactBtn" style="padding:11px 22px; font-size:12.5px;">Contact details</button>
        </div>
      </form>
    `;

    const nameIn = document.getElementById('rsvpEdName');
    const phoneIn = document.getElementById('rsvpEdPhone');
    const noteIn = document.getElementById('rsvpEdNote');
    if (nameIn) nameIn.addEventListener('input', () => { rsvpDraft.name = nameIn.value; });
    if (phoneIn) phoneIn.addEventListener('input', () => { rsvpDraft.phone = phoneIn.value; });
    if (noteIn) noteIn.addEventListener('input', () => { rsvpDraft.note = noteIn.value; });

    rsvpModalInner.querySelectorAll('[data-ed-attend]').forEach(btn => {
      btn.addEventListener('click', () => {
        rsvpDraft.attending = btn.dataset.edAttend;
        renderRsvpModal(true);
      });
    });

    rsvpModalInner.querySelectorAll('[data-ed-ev]').forEach(btn => {
      btn.addEventListener('click', () => {
        const label = btn.dataset.edEv;
        if (rsvpDraft.events.includes(label)) {
          rsvpDraft.events = rsvpDraft.events.filter(x => x !== label);
        } else {
          rsvpDraft.events.push(label);
        }
        btn.classList.toggle('is-active', rsvpDraft.events.includes(label));
      });
    });

    const minus = document.getElementById('rsvpStepMinus');
    const plus = document.getElementById('rsvpStepPlus');
    const countEl = document.getElementById('rsvpStepCount');
    if (minus && countEl) {
      minus.addEventListener('click', () => {
        rsvpDraft.guests = Math.max(1, Number(rsvpDraft.guests) - 1);
        countEl.textContent = String(rsvpDraft.guests);
      });
    }
    if (plus && countEl) {
      plus.addEventListener('click', () => {
        rsvpDraft.guests = Math.min(20, Number(rsvpDraft.guests) + 1);
        countEl.textContent = String(rsvpDraft.guests);
      });
    }

    const form = document.getElementById('rsvpEdForm');
    const modalContactBtn = document.getElementById('modalContactBtn');
    if (modalContactBtn) {
      modalContactBtn.addEventListener('click', () => openContactModal());
    }
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const cleanName = (rsvpDraft.name || '').trim();
        if (!cleanName) {
          showToast('Please enter your name first');
          if (nameIn) nameIn.focus();
          return;
        }
        const payload = {
          name: cleanName,
          phone: (rsvpDraft.phone || '').trim(),
          attending: rsvpDraft.attending,
          guests: Number(rsvpDraft.guests) || 1,
          events: rsvpDraft.events,
          note: (rsvpDraft.note || '').trim(),
          savedAt: new Date().toISOString(),
        };
        const hadPreviousRsvp = Boolean(getSavedRsvp());
        try { localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(payload)); } catch {}
        syncRsvpToGoogleSheet(payload, hadPreviousRsvp);
        SoundEngine.playChime();
        spawnParticles('wedding', 28, 50, 42);
        renderRsvpModal(false);
        renderRsvpSheet();
      });
    }
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, ch => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  /* =========================================================
     SEVEN ROUNDS, SEVEN PROMISES (सात फेरे)
     ========================================================= */
  function setActivePhera(idx) {
    activePheraIdx = (idx + SEVEN_PROMISES.length) % SEVEN_PROMISES.length;
    const p = SEVEN_PROMISES[activePheraIdx];
    const PHERA_CIRC = 2 * Math.PI * 44;
    const ringEl = document.getElementById('pheraRingProgress');
    const numEl = document.getElementById('pheraNum');
    const boxEl = document.getElementById('pheraCardBox');
    const kickerEl = document.getElementById('pheraKicker');
    const headEl = document.getElementById('pheraHeading');
    const textEl = document.getElementById('pheraText');
    const mantraEl = document.getElementById('pheraMantra');

    if (ringEl) {
      const offset = PHERA_CIRC * (1 - (activePheraIdx + 1) / SEVEN_PROMISES.length);
      ringEl.style.strokeDashoffset = offset.toFixed(2);
    }
    if (numEl) {
      numEl.classList.add('is-swapping');
      setTimeout(() => {
        numEl.textContent = String(activePheraIdx + 1);
        numEl.classList.remove('is-swapping');
      }, 110);
    }
    if (boxEl) {
      boxEl.classList.add('is-swapping');
      setTimeout(() => {
        if (kickerEl) kickerEl.textContent = p.label;
        if (headEl) headEl.textContent = p.title;
        if (textEl) textEl.textContent = p.text;
        if (mantraEl) mantraEl.textContent = p.mantra;
        boxEl.classList.remove('is-swapping');
      }, 110);
    }
    sheetsStage.querySelectorAll('[data-phera-dot]').forEach(dot => {
      dot.classList.toggle('is-active', Number(dot.dataset.pheraDot) === activePheraIdx);
    });
  }

  /* =========================================================
     OUR MOMENTS GALLERY & FULLSCREEN LIGHTBOX
     ========================================================= */
  function setActiveVenuePhoto(idx) {
    activeVenueIdx = (idx + WEDDING_VENUE.photos.length) % WEDDING_VENUE.photos.length;
    sheetsStage.querySelectorAll('[data-venue-main]').forEach(img => {
      img.classList.toggle('is-active', Number(img.dataset.venueMain) === activeVenueIdx);
    });
    sheetsStage.querySelectorAll('[data-venue-thumb]').forEach(btn => {
      btn.classList.toggle('is-active', Number(btn.dataset.venueThumb) === activeVenueIdx);
    });
    const capEl = document.getElementById('venuePhotoCaption');
    const cntEl = document.getElementById('venuePhotoCount');
    if (capEl) capEl.textContent = WEDDING_VENUE.photos[activeVenueIdx].caption;
    if (cntEl) cntEl.textContent = `${activeVenueIdx + 1} / ${WEDDING_VENUE.photos.length}`;
    if (activeLightboxMode === 'venue' && !photoLightbox.hidden) renderLightbox();
  }

  function setActiveMoment(idx) {
    activeMomentIdx = (idx + MOMENTS.length) % MOMENTS.length;
    sheetsStage.querySelectorAll('[data-moment-main]').forEach(img => {
      img.classList.toggle('is-active', Number(img.dataset.momentMain) === activeMomentIdx);
    });
    sheetsStage.querySelectorAll('[data-moment-thumb]').forEach(btn => {
      btn.classList.toggle('is-active', Number(btn.dataset.momentThumb) === activeMomentIdx);
    });
    const capEl = document.getElementById('momentCaption');
    const cntEl = document.getElementById('momentCount');
    if (capEl) capEl.textContent = MOMENTS[activeMomentIdx].caption;
    if (cntEl) cntEl.textContent = `${activeMomentIdx + 1} / ${MOMENTS.length}`;
    if (activeLightboxMode === 'moments' && !photoLightbox.hidden) renderLightbox();
  }

  function openLightbox(idx) {
    activeLightboxMode = 'moments';
    setActiveMoment(idx);
    renderLightbox();
    photoLightbox.hidden = false;
  }

  function openVenueLightbox(idx) {
    activeLightboxMode = 'venue';
    setActiveVenuePhoto(idx);
    renderLightbox();
    photoLightbox.hidden = false;
  }

  function openReceptionLightbox() {
    activeLightboxMode = 'reception';
    renderLightbox();
    photoLightbox.hidden = false;
  }

  function closeLightbox() {
    photoLightbox.hidden = true;
  }

  function renderLightbox() {
    const list = activeLightboxMode === 'reception'
      ? [{ src: RECEPTION_VENUE.photo, caption: `${RECEPTION_VENUE.name} · Reception Venue` }]
      : (activeLightboxMode === 'venue' ? WEDDING_VENUE.photos : MOMENTS);
    const idx = activeLightboxMode === 'reception'
      ? 0
      : (activeLightboxMode === 'venue' ? activeVenueIdx : activeMomentIdx);
    const m = list[idx];
    lightboxImg.src = m.src;
    lightboxImg.alt = m.caption;
    lightboxText.textContent = m.caption;
    lightboxCounter.textContent = `${idx + 1} / ${list.length}`;
    if (lightboxPrev) lightboxPrev.style.display = list.length > 1 ? '' : 'none';
    if (lightboxNext) lightboxNext.style.display = list.length > 1 ? '' : 'none';
  }

  /* =========================================================
     IN-CALENDAR INVITATION & SCHEDULE SHEET (Royal Heirloom Design)
     ========================================================= */
  function renderInviteSheetContent() {
    const box = document.getElementById('inviteSheetContent');
    if (!box) return;
    const isHi = modalLang === 'hi';

    const cornerSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 22V9C2 5 5 2 9 2h13"/><path d="M6 22V11c0-3 2-5 5-5h11" opacity="0.55"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`;

    const evStyles = {
      dhanbati:  { color: '#9a5422', tint: 'rgba(253, 241, 224, 0.92)', badge: 'rgba(185, 123, 76, 0.14)' },
      mocktail:  { color: '#2e4873', tint: 'rgba(232, 239, 250, 0.94)', badge: 'rgba(72, 96, 138, 0.14)' },
      haldi:     { color: '#9d6b00', tint: 'rgba(255, 249, 214, 0.95)', badge: 'rgba(207, 155, 46, 0.16)' },
      mehandi:   { color: '#1b6345', tint: 'rgba(232, 249, 237, 0.95)', badge: 'rgba(47, 132, 98, 0.14)' },
      baraat:    { color: '#a34a1e', tint: 'rgba(254, 242, 212, 0.95)', badge: 'rgba(201, 123, 54, 0.16)' },
      wedding:   { color: '#841e3d', tint: 'rgba(253, 234, 239, 0.95)', badge: 'rgba(158, 47, 80, 0.13)' },
      reception: { color: '#5d2742', tint: 'rgba(244, 232, 241, 0.95)', badge: 'rgba(110, 44, 73, 0.13)' },
    };

    const evCardsHtml = EVENTS.map((item, idx) => {
      const st = evStyles[item.id] || evStyles.wedding;
      const dayNum = String(item.calDay).padStart(2, '0');
      return `
      <div
        class="invite-ev-card pop-item ${isHi ? 'is-hi' : ''}"
        style="--i:${3 + idx}; --ev-color:${st.color}; --ev-tint:${st.tint}; --ev-badge-bg:${st.badge};"
        role="button"
        tabindex="0"
        data-jump-page="${EVENT_START_IDX + idx}"
      >
        <div class="invite-ev-left">
          <strong>${isHi ? (item.titleHi || item.title) : item.title}</strong>
          <span>${item.venueShort.replace('\n', ' ')}</span>
        </div>
        <div class="invite-ev-right">
          <div class="invite-ev-time">${item.dayLabel.split('·')[0].trim()}</div>
          <div class="invite-date-badge"><strong>${dayNum}</strong><span>JAN</span></div>
          <button class="save-mini-btn" type="button" data-sheet-save="${item.id}" title="Save ${item.title} to calendar">Save ↓</button>
        </div>
      </div>`;
    }).join('');

    box.innerHTML = `
      <span class="invite-corner is-tl" aria-hidden="true">${cornerSvg}</span>
      <span class="invite-corner is-tr" aria-hidden="true">${cornerSvg}</span>
      <span class="invite-corner is-bl" aria-hidden="true">${cornerSvg}</span>
      <span class="invite-corner is-br" aria-hidden="true">${cornerSvg}</span>

      <div class="invite-top-bar pop-item" style="--i:0">
        <span class="invite-shlok-mini">॥ श्री गणेशाय नमः ॥</span>
        <div class="invite-lang-mini" role="group" aria-label="Sheet language">
          <button class="invite-lang-btn ${!isHi ? 'is-active' : ''}" type="button" data-sheet-lang="en">EN</button>
          <button class="invite-lang-btn ${isHi ? 'is-active' : ''}" type="button" data-sheet-lang="hi">हिन्दी</button>
        </div>
      </div>

      <div class="invite-shlok-banner pop-item" style="--i:1">
        विघ्नहरता मंगलकरण गौरी पुत्र गणराज । प्रथम निमंत्रण आपको पूरण किजो काज ॥
      </div>

      <div class="invite-couple-row pop-item" style="--i:2">
        <div class="invite-mini-person">
          <span class="invite-role-tag">${isHi ? 'वर' : 'GROOM'}</span>
          <div class="invite-mini-name ${isHi ? 'is-hi' : ''}">${isHi ? 'चि० सुमित प्रकाश' : 'Sumit Prakash'}</div>
          <div class="invite-mini-sub">${isHi ? 'सुपुत्र: श्री अशोक प्रकाश<br>एवं श्रीमती नीलू देवी<br>बैरिया, डालटनगंज' : 'S/o Mr Ashok Prakash<br>&amp; Mrs Neelu Devi<br>Bairiya, Daltonganj'}</div>
        </div>
        <div class="invite-couple-center" aria-label="Sumit &amp; Sona wedding crest">
          <div class="invite-couple-logo">
            <img src="assets/couple_logo.png?v=47" alt="Sumit &amp; Sona groom and bride logo" decoding="async" />
          </div>
          <div class="invite-monogram">S<span>&amp;</span>S</div>
        </div>
        <div class="invite-mini-person">
          <span class="invite-role-tag">${isHi ? 'वधू' : 'BRIDE'}</span>
          <div class="invite-mini-name ${isHi ? 'is-hi' : ''}">${isHi ? 'आयु० सोना गुप्ता' : 'Sona Gupta'}</div>
          <div class="invite-mini-sub">${isHi ? 'सुपुत्री: श्री ओम प्रकाश गुप्ता<br>एवं श्रीमती बसन्ती देवी<br>हीरापुर, धनबाद' : 'D/o Mr Om Prakash Gupta<br>&amp; Mrs Basanti Devi<br>Hirapur, Dhanbad'}</div>
        </div>
      </div>

      <div class="invite-events-stack">${evCardsHtml}</div>

      <div class="invite-kids-strip pop-item" style="--i:${3 + EVENTS.length}">
        ♥ मेले चाचू की छादी में जलुल से जलुल आइएगा..... सोना, शिवांश ♥
      </div>
    `;

    box.querySelectorAll('[data-jump-page]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (e.target.closest('[data-sheet-save]')) return;
        e.stopPropagation();
        goToPage(Number(btn.dataset.jumpPage), true);
      });
    });

    box.querySelectorAll('[data-sheet-save]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const targetEv = EVENTS.find(item => item.id === btn.dataset.sheetSave);
        if (targetEv) downloadIcs(targetEv);
      });
    });

    box.querySelectorAll('[data-sheet-lang]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        modalLang = btn.dataset.sheetLang;
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('is-active', b.dataset.lang === modalLang));
        renderInviteSheetContent();
        const inviteSheet = sheetsStage.querySelector(`.sheet[data-index="${INVITE_PAGE_IDX}"]`);
        if (inviteSheet) {
          inviteSheet.classList.remove('is-active-invite');
          void inviteSheet.offsetWidth;
          inviteSheet.classList.add('is-active-invite');
        }
      });
    });
  }

  /* =========================================================
     READ MORE / FULL PRINTED CARD DETAILS MODAL
     ========================================================= */
  let currentModalEvent = null;

  function openDetailsModal(ev = null) {
    currentModalEvent = ev;
    renderModalContent();
    detailsModal.hidden = false;
  }

  function closeDetailsModal() {
    detailsModal.hidden = true;
  }

  function renderModalContent() {
    const isHi = modalLang === 'hi';
    const ev = currentModalEvent;
    modalBody.classList.toggle('is-hi', isHi);

    modalEyebrow.textContent = isHi ? 'वैवाहिक निमंत्रण पत्रिका' : (ev ? ev.dateLabel.toUpperCase() : 'GROOM’S FAMILY INVITATION');
    modalTitle.textContent = ev ? (isHi ? ev.titleHi : ev.title) : (isHi ? 'सुमित एवं सोना' : 'Sumit & Sona');

    const shlokHtml = `
      <div class="card-shlok-box pop-item" style="--i:0">
        ॥ श्री गणेशाय नमः ॥<br>
        विघ्नहरता मंगलकरण गौरी पुत्र गणराज । प्रथम निमंत्रण आपको पूरण किजो काज ॥<br>
        <span style="opacity:.82; font-size:11px;">मंगलम् भगवान विष्णुः मंगलम् गरुड़ध्वजः । मंगलम् पुण्डरीकाक्षः मंगलाय तनोऽहरिः ॥</span>
      </div>
    `;

    const familyHtml = isHi ? `
      <div class="card-family-grid">
        <div class="card-person pop-item" style="--i:1">
          <div class="card-person-name">चि० सुमित प्रकाश</div>
          <div class="card-person-detail">सुपौत्र : श्री सत्य प्रकाश शास्त्री एवं श्रीमती मेनका देवी<br>द्वितीय सुपुत्र : श्री अशोक प्रकाश एवं श्रीमती नीलू देवी<br>बाजार समिति, बैरिया, डालटनगंज, जिला–पलामू (झारखण्ड)</div>
        </div>
        <div class="card-person pop-item" style="--i:2">
          <div class="card-person-name">आयु० सोना गुप्ता</div>
          <div class="card-person-detail">सुपौत्री : स्व० पूजन साव एवं स्व० चमेली देवी<br>प्रथम सुपुत्री : श्री ओम प्रकाश गुप्ता एवं श्रीमती बसन्ती देवी<br>हीरापुर, धनबाद (झारखण्ड)</div>
        </div>
      </div>
    ` : `
      <div class="card-family-grid">
        <div class="card-person pop-item" style="--i:1">
          <div class="card-person-name">Sumit Prakash</div>
          <div class="card-person-detail">Grandson of Shri Satya Prakash Shastri &amp; Smt Menaka Devi<br>S/o Mr Ashok Prakash &amp; Mrs Neelu Devi<br>Bazar Samiti, Bairiya, Daltonganj, Palamu (Jharkhand)</div>
        </div>
        <div class="card-person pop-item" style="--i:2">
          <div class="card-person-name">Sona Gupta</div>
          <div class="card-person-detail">Granddaughter of Late Poojan Saw &amp; Late Chameli Devi<br>D/o Mr Om Prakash Gupta &amp; Mrs Basanti Devi<br>Hirapur, Dhanbad (Jharkhand)</div>
        </div>
      </div>
    `;

    const showWeddingVenue = !ev || ev.id === 'wedding' || ev.id === 'baraat';
    const showReceptionVenue = !ev || ev.id === 'reception';
    const venueCardHtml = `
      ${showWeddingVenue ? `
        <div class="modal-venue-card pop-item" style="--i:1">
          <div class="modal-venue-stage" id="modalVenueStage" role="button" tabindex="0" aria-label="Open Milano Hotel photos full screen">
            <img id="modalWeddingVenueImg" class="modal-venue-main-img" src="${WEDDING_VENUE.photo}" alt="${WEDDING_VENUE.name}" />
            <button class="venue-nav-btn is-prev" type="button" id="modalVenuePrev" aria-label="Previous venue photo">‹</button>
            <button class="venue-nav-btn is-next" type="button" id="modalVenueNext" aria-label="Next venue photo">›</button>
          </div>
          <div class="modal-venue-info">
            <div class="modal-venue-caption">
              <span id="modalVenueCaption">${WEDDING_VENUE.photos[0].caption}</span>
              <span id="modalVenueCount">1 / ${WEDDING_VENUE.photos.length}</span>
            </div>
            <div class="venue-pill-tag" style="margin-bottom:4px;">${WEDDING_VENUE.badge}</div>
            <div class="modal-venue-name">${WEDDING_VENUE.name}</div>
            <div class="modal-venue-addr">${WEDDING_VENUE.address}</div>
            <div class="modal-venue-thumbs">
              ${WEDDING_VENUE.photos.map((p, i) => `
                <button class="modal-venue-thumb ${i === 0 ? 'is-active' : ''}" type="button" data-modal-venue-idx="${i}" aria-label="${p.caption}">
                  <img src="${p.src}" alt="${p.caption}" />
                </button>
              `).join('')}
            </div>
            <a class="modal-action-btn" style="display:inline-block; width:auto; padding:6px 18px; margin-top:8px;" href="${WEDDING_VENUE.mapUrl}" target="_blank" rel="noopener noreferrer">Get directions ↗</a>
          </div>
        </div>
      ` : ''}
      ${showReceptionVenue ? `
        <div class="modal-venue-card pop-item" style="--i:1">
          <div class="modal-venue-stage" id="modalReceptionStage" role="button" tabindex="0" aria-label="Open Reception venue photo full screen">
            <img class="modal-venue-main-img" src="${RECEPTION_VENUE.photo}" alt="${RECEPTION_VENUE.name}" />
          </div>
          <div class="modal-venue-info">
            <div class="venue-pill-tag" style="margin-bottom:4px;">${RECEPTION_VENUE.badge}</div>
            <div class="modal-venue-name">${RECEPTION_VENUE.name}</div>
            <div class="modal-venue-addr">${RECEPTION_VENUE.address}</div>
            <a class="modal-action-btn" style="display:inline-block; width:auto; padding:6px 18px;" href="${RECEPTION_VENUE.mapUrl}" target="_blank" rel="noopener noreferrer">Get directions ↗</a>
          </div>
        </div>
      ` : ''}
    `;

    const evHighlight = ev ? `
      <div class="card-person pop-item" style="--i:2; margin-bottom:12px; border-color:rgba(173,73,104,0.35); background:#fffdf9;">
        <div class="card-person-detail" style="margin-bottom:4px; color:#7c1f3a; font-weight:600;">${ev.dateLabel} · ${ev.dayLabel}</div>
        <div>${isHi ? ev.descriptionHi : ev.descriptionEn}</div>
        <div class="modal-actions">
          <button class="modal-action-btn" type="button" id="modalSaveIcs">Save date (.ics) ↓</button>
          <a class="modal-action-btn is-secondary" href="${ev.mapUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ev.mapQuery)}`}" target="_blank" rel="noopener noreferrer">Get directions ↗</a>
        </div>
      </div>
    ` : '';

    const scheduleRows = EVENTS.map((item, idx) => `
      <div class="card-event-row pop-item" style="--i:${3 + idx}; align-items:center;">
        <div style="flex:1; min-width:0;">
          <strong>${isHi ? (item.titleHi || item.title) : item.title}</strong>
          <span>${item.venueShort.replace('\n', ' ')}</span>
        </div>
        <div style="text-align:right; flex-shrink:0;">
          <strong>${item.dateLabel.replace(' 2027', '')}</strong>
          <span>${item.dayLabel.split('·')[0].trim()}</span>
        </div>
        <button class="save-mini-btn" type="button" data-modal-save="${item.id}">Save date ↓</button>
      </div>
    `).join('');

    modalBody.innerHTML = `
      ${shlokHtml}
      ${venueCardHtml}
      ${evHighlight}
      ${familyHtml}
      <div class="card-events-list">${scheduleRows}</div>
      <div class="kids-note pop-item" style="--i:${3 + EVENTS.length}">
        ● मेले चाचू की छादी में जलुल से जलुल आइएगा..... सोना, शिवांश
      </div>
      <div class="hosts-line pop-item" style="--i:${4 + EVENTS.length}">
        <strong>${isHi ? 'स्वागतोत्सुक' : 'Welcoming Hosts'}:</strong> ${isHi ? 'धनंजय प्रसाद, धर्मवीर प्रसाद' : 'Dhananjay Prasad, Dharmveer Prasad'}<br>
        <strong>${isHi ? 'दर्शनाभिलाषी' : 'Seeking Blessings'}:</strong> ${isHi ? 'समस्त प्रकाश परिवार' : 'Entire Prakash Family'}<br>
        <strong>${isHi ? 'आकांक्षी' : 'With Regards'}:</strong> ${isHi ? 'श्री सत्य प्रकाश शास्त्री — बाजार समिति, बैरिया, डालटनगंज, पलामू (झारखण्ड)' : 'Shri Satya Prakash Shastri — Bazar Samiti, Bairiya, Daltonganj, Palamu (Jharkhand)'}
      </div>
    `;

    // Restart staggered pop-out animation every time modal renders / switches language
    modalBody.classList.remove('is-popping');
    void modalBody.offsetWidth;
    modalBody.classList.add('is-popping');

    const modalIcsBtn = document.getElementById('modalSaveIcs');
    if (modalIcsBtn && ev) modalIcsBtn.addEventListener('click', () => downloadIcs(ev));

    modalBody.querySelectorAll('[data-modal-save]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetEv = EVENTS.find(item => item.id === btn.dataset.modalSave);
        if (targetEv) downloadIcs(targetEv);
      });
    });

    let modalVenueIdx = 0;
    const modalVenueImg = document.getElementById('modalWeddingVenueImg');
    const modalVenueCap = document.getElementById('modalVenueCaption');
    const modalVenueCnt = document.getElementById('modalVenueCount');
    const setModalVenuePhoto = (idx) => {
      modalVenueIdx = (idx + WEDDING_VENUE.photos.length) % WEDDING_VENUE.photos.length;
      const p = WEDDING_VENUE.photos[modalVenueIdx];
      if (modalVenueImg && p) {
        modalVenueImg.src = p.src;
        modalVenueImg.alt = p.caption;
      }
      if (modalVenueCap && p) modalVenueCap.textContent = p.caption;
      if (modalVenueCnt) modalVenueCnt.textContent = `${modalVenueIdx + 1} / ${WEDDING_VENUE.photos.length}`;
      modalBody.querySelectorAll('[data-modal-venue-idx]').forEach(b => {
        b.classList.toggle('is-active', Number(b.dataset.modalVenueIdx) === modalVenueIdx);
      });
    };
    modalBody.querySelectorAll('[data-modal-venue-idx]').forEach(btn => {
      btn.addEventListener('click', () => setModalVenuePhoto(Number(btn.dataset.modalVenueIdx)));
    });
    const mPrev = document.getElementById('modalVenuePrev');
    const mNext = document.getElementById('modalVenueNext');
    if (mPrev) mPrev.addEventListener('click', (e) => { e.stopPropagation(); setModalVenuePhoto(modalVenueIdx - 1); });
    if (mNext) mNext.addEventListener('click', (e) => { e.stopPropagation(); setModalVenuePhoto(modalVenueIdx + 1); });
    const mStage = document.getElementById('modalVenueStage');
    if (mStage) mStage.addEventListener('click', () => openVenueLightbox(modalVenueIdx));
    const mRecStage = document.getElementById('modalReceptionStage');
    if (mRecStage) mRecStage.addEventListener('click', () => openReceptionLightbox());
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  }

  /* =========================================================
     CONTROLS & GESTURES
     ========================================================= */
  autoPlayBtn.addEventListener('click', () => {
    if (autoPlayActive) {
      stopAutoPlay();
    } else {
      if (!SoundEngine.playing) SoundEngine.start();
      startAutoPlay();
    }
  });

  turnCta.addEventListener('click', () => {
    // Start primary wedding song synchronously inside the user gesture for instant iOS/Android playback!
    if (currentPage === 0 && !SoundEngine.playing) {
      SoundEngine.start();
    }
    nextPage(true);
  });
  prevBtn.addEventListener('click', prevPage);
  audioToggle.addEventListener('click', () => SoundEngine.toggleMasterMute());

  if (musicFab) {
    musicFab.addEventListener('click', (e) => {
      e.stopPropagation();
      SoundEngine.toggleMusic();
    });
  }
  if (musicPopover) musicPopover.hidden = true;
  openCardMini.addEventListener('click', () => openDetailsModal(null));
  closeModal.addEventListener('click', closeDetailsModal);
  detailsModal.addEventListener('click', (e) => {
    if (e.target === detailsModal) closeDetailsModal();
  });

  rsvpModalClose.addEventListener('click', closeRsvpModal);
  rsvpModal.addEventListener('click', (e) => {
    if (e.target === rsvpModal) closeRsvpModal();
  });

  if (contactModalClose && contactModal) {
    contactModalClose.addEventListener('click', closeContactModal);
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeContactModal();
    });
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => {
    if (activeLightboxMode === 'reception') return;
    if (activeLightboxMode === 'venue') setActiveVenuePhoto(activeVenueIdx - 1);
    else setActiveMoment(activeMomentIdx - 1);
  });
  lightboxNext.addEventListener('click', () => {
    if (activeLightboxMode === 'reception') return;
    if (activeLightboxMode === 'venue') setActiveVenuePhoto(activeVenueIdx + 1);
    else setActiveMoment(activeMomentIdx + 1);
  });
  photoLightbox.addEventListener('click', (e) => {
    if (e.target === photoLightbox) closeLightbox();
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      modalLang = btn.dataset.lang;
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('is-active', b === btn));
      renderModalContent();
      renderInviteSheetContent();
    });
  });

  const deckViewport = document.getElementById('deckViewport');
  deckViewport.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, a, input, form, label, canvas, .scratch-outer')) return;
    isDragging = true;
    dragStartY = e.clientY;
    dragCurrentY = e.clientY;
    activeDragSheet = sheetsStage.querySelector(`.sheet[data-index="${currentPage}"]`);
    if (activeDragSheet) activeDragSheet.style.transition = 'none';
  });

  window.addEventListener('pointermove', (e) => {
    if (!isDragging || !activeDragSheet) return;
    dragCurrentY = e.clientY;
    const dy = dragStartY - dragCurrentY;
    if (dy > 0 && currentPage < TOTAL_PAGES - 1) {
      const deg = Math.min(78, dy * 0.42);
      activeDragSheet.style.transform = `rotateX(${deg}deg)`;
      activeDragSheet.style.opacity = deg > 52 ? String(Math.max(0.25, 1 - (deg - 52) / 36)) : '';
    } else if (dy < 0 && currentPage > 0) {
      const prevEl = sheetsStage.querySelector(`.sheet[data-index="${currentPage - 1}"]`);
      if (prevEl) {
        prevEl.classList.remove('is-hidden-back', 'is-far-stack');
        prevEl.style.transition = 'none';
        const deg = Math.max(96, 176 + dy * 0.42);
        prevEl.style.transform = `rotateX(${deg}deg)`;
        prevEl.style.opacity = String(Math.min(1, Math.max(0, (130 - deg) / 36)));
      }
    }
  });

  window.addEventListener('pointerup', () => {
    if (!isDragging) return;
    isDragging = false;
    const dy = dragStartY - dragCurrentY;
    if (activeDragSheet) {
      activeDragSheet.style.transition = '';
      activeDragSheet.style.transform = '';
      activeDragSheet.style.opacity = '';
    }
    const prevEl = sheetsStage.querySelector(`.sheet[data-index="${currentPage - 1}"]`);
    if (prevEl) {
      prevEl.style.transition = '';
      prevEl.style.transform = '';
      prevEl.style.opacity = '';
    }
    if (dy > 55) nextPage(true);
    else if (dy < -55) prevPage();
    else if (Math.abs(dy) < 6 && currentPage === 0) nextPage(true);
    activeDragSheet = null;
  });

  deckViewport.addEventListener('wheel', (e) => {
    if (!detailsModal.hidden || wheelLock) return;
    if (Math.abs(e.deltaY) < 22) return;
    wheelLock = true;
    if (e.deltaY > 0) nextPage(true); else prevPage();
    setTimeout(() => { wheelLock = false; }, 650);
  }, { passive: true });

  window.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (contactModal && !contactModal.hidden) {
      if (e.key === 'Escape') closeContactModal();
      return;
    }
    if (!rsvpModal.hidden) {
      if (e.key === 'Escape') closeRsvpModal();
      return;
    }
    if (!photoLightbox.hidden) {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') {
        if (activeLightboxMode === 'reception') return;
        if (activeLightboxMode === 'venue') setActiveVenuePhoto(activeVenueIdx - 1);
        else setActiveMoment(activeMomentIdx - 1);
      }
      else if (e.key === 'ArrowRight') {
        if (activeLightboxMode === 'reception') return;
        if (activeLightboxMode === 'venue') setActiveVenuePhoto(activeVenueIdx + 1);
        else setActiveMoment(activeMomentIdx + 1);
      }
      return;
    }
    if (!detailsModal.hidden) {
      if (e.key === 'Escape') closeDetailsModal();
      return;
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      nextPage(true);
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      prevPage();
    }
  });

  buildSpiral();
  buildPageDots();
  renderSheets();
  updateCountdowns();
  setInterval(updateCountdowns, 1000);

  // Direct deep-link to RSVP form (e.g. from E-PDF "Confirm Your Presence" button: #rsvp or ?rsvp=1)
  function handleRsvpDeepLink() {
    const hash = (window.location.hash || '').toLowerCase();
    const params = new URLSearchParams(window.location.search || '');
    const openDirect =
      hash === '#rsvp' ||
      hash === '#rsvp-form' ||
      params.get('rsvp') === '1' ||
      params.get('rsvp') === 'true' ||
      params.get('page') === 'rsvp';
    if (!openDirect) return;
    if (autoPlayActive) stopAutoPlay();
    currentPage = RSVP_PAGE_IDX;
    applyPageState(false, -1);
    openRsvpModal(Boolean(getSavedRsvp()));
  }
  handleRsvpDeepLink();
  window.addEventListener('hashchange', handleRsvpDeepLink);
})();
