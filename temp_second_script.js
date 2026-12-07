// Photobooth state
  const state = {
    photos: [],
    totalShots: 4,
    currentShot: 0,
    layout: 'classic',
    template: null, // Seasonal/event template
    frameStyle: 'classic',
    frameColor: 'white',
    filter: 'none',
    isDrawing: false,
    drawingColor: '#000000',
    drawingCanvas: null,
    drawings: [],
    dateOverlay: null,
    facingMode: 'user',
    downloadFormat: 'png',
    soundEnabled: true,
    // Internationalization (i18n) - inspired by Photobooth-Online (12 languages)
    language: 'en', // en, es, fr, de, pt, it, ja, ko, zh, hi, ar, ru
    // New features
    cameraEffect: 'none',
    duoMode: false,
    duoRoomCode: '',
    duoPeerId: null,
    duoConnected: false,
    duoStream: null,
    stripStyle: 'classic',
    cameraStyle: 'default', // default, cyberpunk, vintage, korean-clean, korean-blush, korean-butter, korean-sky, korean-midnight, polaroid, glass
    // Card mode
    cardMode: false,
    cardSize: 'classic',
    // Film looks
    filmLook: 'original',
    filmLookStrength: 1.0,
    // Photo pan/zoom per photo
    photoPan: [],
    photoZoom: [],
    // Frame pattern
    framePattern: 'none',
    // Currently selected photo index for editing
    selectedPhotoIndex: 0,
    // Mirror preview + capture (front camera defaults to mirrored)
    mirror: true,
    // Countdown length in seconds (3 or 5)
    countdownSeconds: 3,
    // Caption drawn on strip / card exports
    caption: '',
    captionFont: 'Inter',
    captionColor: '#111111',
    // AI Background Removal
    bgRemoved: false,
    bgReplacementColor: 'transparent', // 'transparent', hex color, or 'custom'
    customBgColor: '#ffffff',
    // Export format dimensions
    exportWidth: 1200,
    exportHeight: 'auto',
    // Community gallery (localStorage)
    communityStrips: [],
    // Community social features
    communityTab: 'all', // all, featured, following, mine
    communityUser: null, // { username, avatar, createdAt }
    communityLikes: {}, // stripId -> { count, hasLiked }
    communityComments: {}, // stripId -> [{ username, text, timestamp }]
    communityFollows: [], // usernames user follows
    communityRemixEnabled: true,
    // Accessibility features
    a11yAnnouncements: [], // Queue of announcements for screen readers
    a11yFocusHistory: [], // Stack for focus management in modals
    prefersReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    prefersHighContrast: window.matchMedia('(prefers-contrast: high)').matches,
    // Photo adjustments
    photoPan: [],
    photoZoom: [],
    // Photo shape
    photoShape: 'rectangle', // rectangle, circle, heart, rounded, polaroid
    shapeBorderColor: '#ffffff',
    shapeBorderWidth: 0,
    // Watermark
    watermarkText: '',
    watermarkFont: 'Inter',
    watermarkColor: '#000000',
    watermarkOpacity: 0.5,
    watermarkSize: 14,
    watermarkDiagonal: false,
    // Selected photo for adjustments
    adjustPhotoIndex: 0,
    // Doodle mode (inspired by Photobooth-io)
    isDrawing: false,
    drawingColor: '#000000',
    drawingBrushSize: 3,
    drawings: [],
    // Drag & drop stickers (inspired by BopBooth/Photobooth-io)
    dragSticker: null,
    // AI Labs - Custom themes (inspired by IdealPhoto)
    aiTheme: null,
    aiThemePrompt: '',
    // Shared albums for events (inspired by JoinMyMoment)
    eventAlbum: null,
    eventAlbumCode: '',
    // Weekly spotlight (inspired by Photobooth-io)
    spotlightStrips: [],
    // Sticker position per photo (for drag & drop)
    stickerPositions: [],
    // Multiplayer/Remote Booth (WebRTC)
    multiplayerMode: false,
    multiplayerRole: null, // 'host' | 'peer'
    multiplayerRoomCode: '',
    multiplayerName: '',
    multiplayerMaxPeers: 2,
    multiplayerPeers: new Map(), // peerId -> { pc, stream, name, videoEl, isHost }
    multiplayerLocalStream: null,
    multiplayerSignalingChannel: null,
    multiplayerPendingCandidates: new Map(),
    multiplayerCountdownSync: null,
    multiplayerCapturing: false,
    multiplayerPeerPhotos: new Map(), // peerId -> dataUrl
  };

  // ==================== I18N TRANSLATIONS ====================
  // 12 languages inspired by Photobooth-Online
  const translations = {
    en: {
      // Header/Title
      appTitle: 'SnapGrid Photobooth',
      // Camera controls
      takePhoto: 'Take Photo',
      retake: 'Retake',
      keep: 'Keep',
      upload: 'Upload',
      mirror: 'Mirror',
      dualCam: 'Dual Cam',
      remoteBooth: 'Remote Booth',
      sound: 'Sound',
      // Countdown
      countdown3s: '3s',
      countdown5s: '5s',
      // Layouts
      layoutClassic: 'Classic',
      layoutVintage: 'Vintage',
      layoutSquare: 'Square',
      layoutBooth: 'Booth',
      layoutBurst: 'Burst',
      layoutFramed: 'Framed',
      layoutPolaroid: 'Polaroid',
      layoutCinematic: 'Cinematic',
      layoutDuo: 'Duo',
      // Results panel
      download: 'Download',
      downloadStrip: 'Download Strip',
      startOver: 'Start Over',
      editStrip: 'Edit Strip',
      share: 'Share',
      poses: 'Poses',
      igStory: 'IG Story',
      igPost: 'IG Post',
      print: 'Print',
      gifBoomerang: 'GIF Boomerang',
      mp4Video: 'MP4 Video',
      webmVideo: 'WebM Video',
      doneEditing: 'Done Editing',
      // Edit panels
      frame: 'Frame',
      filter: 'Filter',
      stickers: 'Stickers',
      doodle: 'Doodle',
      aiLabs: 'AI Labs',
      date: 'Date',
      adjust: 'Adjust',
      shape: 'Shape',
      watermark: 'Watermark',
      // Frame styles
      frameClassic: 'Classic',
      frameMinimal: 'Minimal',
      frameVintage: 'Vintage',
      frameFilm: 'Film',
      frameKorean: 'Korean',
      framePolaroid: 'Polaroid',
      frameGlass: 'Glass',
      // Frame colors
      colorWhite: 'White',
      colorBlack: 'Black',
      colorCream: 'Cream',
      colorGray: 'Gray',
      colorPink: 'Pink',
      colorMint: 'Mint',
      colorGold: 'Gold',
      colorRose: 'Rose',
      // Filters
      filterNone: 'None',
      filterBw: 'B&W',
      filterSepia: 'Sepia',
      filterVintage: 'Vintage',
      filterCool: 'Cool',
      filterWarm: 'Warm',
      filterVibrant: 'Vibrant',
      filterFade: 'Fade',
      filterNoir: 'Noir',
      filterKodak: 'Kodak',
      filterFuji: 'Fuji',
      filterCinematic: 'Cinematic',
      filterDreamy: 'Dreamy',
      filterRetro: 'Retro',
      filterHighContrast: 'High Contrast',
      filterLowContrast: 'Low Contrast',
      filterInfrared: 'Infrared',
      filterCrossProcess: 'Cross Process',
      filterBleachBypass: 'Bleach Bypass',
      filterTechnicolor: 'Technicolor',
      filterLomo: 'Lomo',
      filterHolga: 'Holga',
      filterPinhole: 'Pinhole',
      filterInstant: 'Instant',
      filterCyanotype: 'Cyanotype',
      filterPlatinum: 'Platinum',
      filterDaguerreotype: 'Daguerreotype',
      filterWetPlate: 'Wet Plate',
      filterDryPlate: 'Dry Plate',
      filterTintype: 'Tintype',
      filterAmbrotype: 'Ambrotype',
      filterCalotype: 'Calotype',
      filterAlbumen: 'Albumen',
      filterSaltPrint: 'Salt Print',
      filterCarbon: 'Carbon',
      filterGum: 'Gum',
      filterOil: 'Oil',
      filterWatercolor: 'Watercolor',
      // Stickers
      stickerCategoryEmoji: 'Emoji',
      stickerCategoryShapes: 'Shapes',
      stickerCategoryText: 'Text',
      stickerCategoryDecor: 'Decor',
      stickerCategorySeasonal: 'Seasonal',
      // Doodle
      doodleColor: 'Color',
      doodleBrushSize: 'Brush Size',
      doodleClear: 'Clear',
      // AI Labs
      aiThemePrompt: 'Describe your theme...',
      aiGenerate: 'Generate',
      // Date
      dateFormat: 'Date Format',
      dateToggle: 'Date Overlay',
      // Adjust
      zoom: 'Zoom',
      brightness: 'Brightness',
      contrast: 'Contrast',
      saturation: 'Saturation',
      // Shape
      shapeRectangle: 'Rectangle',
      shapeCircle: 'Circle',
      shapeHeart: 'Heart',
      shapeRounded: 'Rounded',
      shapePolaroid: 'Polaroid',
      // Watermark
      watermarkText: 'Watermark Text',
      watermarkFont: 'Font',
      watermarkColor: 'Color',
      watermarkOpacity: 'Opacity',
      watermarkSize: 'Size',
      watermarkDiagonal: 'Diagonal',
      // Share modal
      shareNative: 'Native Share',
      shareCopyImage: 'Copy Image',
      shareCopyLink: 'Copy Link',
      shareDownload: 'Download',
      shareGif: 'Download GIF',
      // Pose challenges
      poseChallenges: 'Pose Challenges',
      poseCategories: {
        solo: 'Solo',
        couple: 'Couple',
        group: 'Group',
        fun: 'Fun & Silly',
      },
      // Multiplayer
      remoteBoothTitle: 'Remote Photo Booth',
      createRoom: 'Create Room',
      joinRoom: 'Join Room',
      yourName: 'Your Name',
      roomCode: 'Room Code',
      numPeople: 'Number of People',
      inviteLink: 'Invite Link',
      copyLink: 'Copy Link',
      showQR: 'Show QR',
      participants: 'Participants',
      startBooth: 'Start Booth',
      leaveRoom: 'Leave',
      endSession: 'End Session',
      sessionActive: 'Session Active',
      connected: 'Connected',
      connecting: 'Connecting...',
      waitingForHost: 'Waiting for host to start...',
      // Community
      communityGallery: 'Community Gallery',
      saveToGallery: 'Save to Gallery',
      clearGallery: 'Clear Gallery',
      // Captions
      addCaption: 'Add a caption...',
      // Messages
      cameraRequired: 'Camera access required',
      photosSaved: 'Photos saved!',
      stripSaved: 'Strip saved!',
      copied: 'Copied!',
      // Languages
      language: 'Language',
    },
    es: {
      appTitle: 'Photomatón SnapGrid',
      takePhoto: 'Tomar Foto',
      retake: 'Repetir',
      keep: 'Guardar',
      upload: 'Subir',
      mirror: 'Espejo',
      dualCam: 'Dual Cam',
      remoteBooth: 'Cabina Remota',
      sound: 'Sonido',
      countdown3s: '3s',
      countdown5s: '5s',
      layoutClassic: 'Clásico',
      layoutVintage: 'Vintage',
      layoutSquare: 'Cuadrado',
      layoutBooth: 'Cabina',
      layoutBurst: 'Ráfaga',
      layoutFramed: 'Enmarcado',
      layoutPolaroid: 'Polaroid',
      layoutCinematic: 'Cinemático',
      layoutDuo: 'Dúo',
      download: 'Descargar',
      downloadStrip: 'Descargar Tira',
      startOver: 'Reiniciar',
      editStrip: 'Editar Tira',
      share: 'Compartir',
      poses: 'Poses',
      igStory: 'IG Historia',
      igPost: 'IG Post',
      print: 'Imprimir',
      gifBoomerang: 'GIF Boomerang',
      mp4Video: 'Video MP4',
      webmVideo: 'Video WebM',
      doneEditing: 'Terminar Edición',
      frame: 'Marco',
      filter: 'Filtro',
      stickers: 'Stickers',
      doodle: 'Dibujar',
      aiLabs: 'IA Labs',
      date: 'Fecha',
      adjust: 'Ajustar',
      shape: 'Forma',
      watermark: 'Marca de Agua',
      frameClassic: 'Clásico',
      frameMinimal: 'Minimal',
      frameVintage: 'Vintage',
      frameFilm: 'Película',
      frameKorean: 'Coreano',
      framePolaroid: 'Polaroid',
      frameGlass: 'Cristal',
      colorWhite: 'Blanco',
      colorBlack: 'Negro',
      colorCream: 'Crema',
      colorGray: 'Gris',
      colorPink: 'Rosa',
      colorMint: 'Menta',
      colorGold: 'Dorado',
      colorRose: 'Rosa Pálido',
      filterNone: 'Ninguno',
      filterBw: 'B/N',
      filterSepia: 'Sepia',
      filterVintage: 'Vintage',
      filterCool: 'Frío',
      filterWarm: 'Cálido',
      filterVibrant: 'Vibrante',
      filterFade: 'Desvanecido',
      filterNoir: 'Noir',
      filterKodak: 'Kodak',
      filterFuji: 'Fuji',
      filterCinematic: 'Cinemático',
      filterDreamy: 'Soñador',
      filterRetro: 'Retro',
      filterHighContrast: 'Alto Contraste',
      filterLowContrast: 'Bajo Contraste',
      filterInfrared: 'Infrarrojo',
      filterCrossProcess: 'Revelado Cruzado',
      filterBleachBypass: 'Salto Blanqueo',
      filterTechnicolor: 'Technicolor',
      filterLomo: 'Lomo',
      filterHolga: 'Holga',
      filterPinhole: 'Estenopeico',
      filterInstant: 'Instantáneo',
      filterCyanotype: 'Cianotipia',
      filterPlatinum: 'Platino',
      filterDaguerreotype: 'Daguerrotipo',
      filterWetPlate: 'Placa Húmeda',
      filterDryPlate: 'Placa Seca',
      filterTintype: 'Ferrotipo',
      filterAmbrotype: 'Ambrotipo',
      filterCalotype: 'Calotipo',
      filterAlbumen: 'Albúmina',
      filterSaltPrint: 'Papel Salado',
      filterCarbon: 'Carbono',
      filterGum: 'Goma',
      filterOil: 'Óleo',
      filterWatercolor: 'Acuarela',
      stickerCategoryEmoji: 'Emoji',
      stickerCategoryShapes: 'Formas',
      stickerCategoryText: 'Texto',
      stickerCategoryDecor: 'Decoración',
      stickerCategorySeasonal: 'Temporada',
      doodleColor: 'Color',
      doodleBrushSize: 'Tamaño Pincel',
      doodleClear: 'Limpiar',
      aiThemePrompt: 'Describe tu tema...',
      aiGenerate: 'Generar',
      dateFormat: 'Formato Fecha',
      dateToggle: 'Superposición Fecha',
      zoom: 'Zoom',
      brightness: 'Brillo',
      contrast: 'Contraste',
      saturation: 'Saturación',
      shapeRectangle: 'Rectángulo',
      shapeCircle: 'Círculo',
      shapeHeart: 'Corazón',
      shapeRounded: 'Redondeado',
      shapePolaroid: 'Polaroid',
      watermarkText: 'Texto Marca',
      watermarkFont: 'Fuente',
      watermarkColor: 'Color',
      watermarkOpacity: 'Opacidad',
      watermarkSize: 'Tamaño',
      watermarkDiagonal: 'Diagonal',
      shareNative: 'Compartir Nativo',
      shareCopyImage: 'Copiar Imagen',
      shareCopyLink: 'Copiar Enlace',
      shareDownload: 'Descargar',
      shareGif: 'Descargar GIF',
      poseChallenges: 'Retos de Poses',
      poseCategories: { solo: 'Solo', couple: 'Pareja', group: 'Grupo', fun: 'Diversión', meme: 'Meme' },
      remoteBoothTitle: 'Cabina Fotográfica Remota',
      createRoom: 'Crear Sala',
      joinRoom: 'Unirse a Sala',
      yourName: 'Tu Nombre',
      roomCode: 'Código Sala',
      numPeople: 'Número de Personas',
      inviteLink: 'Enlace Invitación',
      copyLink: 'Copiar Enlace',
      showQR: 'Mostrar QR',
      participants: 'Participantes',
      startBooth: 'Iniciar Cabina',
      leaveRoom: 'Salir',
      endSession: 'Finalizar Sesión',
      sessionActive: 'Sesión Activa',
      connected: 'Conectado',
      connecting: 'Conectando...',
      waitingForHost: 'Esperando al anfitrión...',
      communityGallery: 'Galería Comunitaria',
      saveToGallery: 'Guardar en Galería',
      clearGallery: 'Limpiar Galería',
      addCaption: 'Añadir título...',
      cameraRequired: 'Se requiere acceso a cámara',
      photosSaved: '¡Fotos guardadas!',
      stripSaved: '¡Tira guardada!',
      copied: '¡Copiado!',
      language: 'Idioma',
    },
    fr: {
      appTitle: 'Photomaton SnapGrid',
      takePhoto: 'Prendre Photo',
      retake: 'Refaire',
      keep: 'Garder',
      upload: 'Importer',
      mirror: 'Miroir',
      dualCam: 'Double Cam',
      remoteBooth: 'Cabine Remote',
      sound: 'Son',
      countdown3s: '3s',
      countdown5s: '5s',
      layoutClassic: 'Classique',
      layoutVintage: 'Vintage',
      layoutSquare: 'Carré',
      layoutBooth: 'Cabine',
      layoutBurst: 'Rafale',
      layoutFramed: 'Encadré',
      layoutPolaroid: 'Polaroid',
      layoutCinematic: 'Cinématique',
      layoutDuo: 'Duo',
      download: 'Télécharger',
      downloadStrip: 'Télécharger Bande',
      startOver: 'Recommencer',
      editStrip: 'Modifier Bande',
      share: 'Partager',
      poses: 'Poses',
      igStory: 'Story IG',
      igPost: 'Post IG',
      print: 'Imprimer',
      gifBoomerang: 'GIF Boomerang',
      mp4Video: 'Vidéo MP4',
      webmVideo: 'Vidéo WebM',
      doneEditing: 'Terminer Édition',
      frame: 'Cadre',
      filter: 'Filtre',
      stickers: 'Autocollants',
      doodle: 'Dessin',
      aiLabs: 'IA Labs',
      date: 'Date',
      adjust: 'Ajuster',
      shape: 'Forme',
      watermark: 'Filigrane',
      frameClassic: 'Classique',
      frameMinimal: 'Minimal',
      frameVintage: 'Vintage',
      frameFilm: 'Film',
      frameKorean: 'Coréen',
      framePolaroid: 'Polaroid',
      frameGlass: 'Verre',
      colorWhite: 'Blanc',
      colorBlack: 'Noir',
      colorCream: 'Crème',
      colorGray: 'Gris',
      colorPink: 'Rose',
      colorMint: 'Menthe',
      colorGold: 'Or',
      colorRose: 'Rose Pâle',
      filterNone: 'Aucun',
      filterBw: 'N&B',
      filterSepia: 'Sépia',
      filterVintage: 'Vintage',
      filterCool: 'Froid',
      filterWarm: 'Chaud',
      filterVibrant: 'Vibrant',
      filterFade: 'Estompé',
      filterNoir: 'Noir',
      filterKodak: 'Kodak',
      filterFuji: 'Fuji',
      filterCinematic: 'Cinématique',
      filterDreamy: 'Rêveur',
      filterRetro: 'Rétro',
      filterHighContrast: 'Haut Contraste',
      filterLowContrast: 'Bas Contraste',
      filterInfrared: 'Infrarouge',
      filterCrossProcess: 'Traitement Croisé',
      filterBleachBypass: 'Bypass Blanchiment',
      filterTechnicolor: 'Technicolor',
      filterLomo: 'Lomo',
      filterHolga: 'Holga',
      filterPinhole: 'Sténopé',
      filterInstant: 'Instantané',
      filterCyanotype: 'Cyanotype',
      filterPlatinum: 'Platine',
      filterDaguerreotype: 'Daguerréotype',
      filterWetPlate: 'Plaque Humide',
      filterDryPlate: 'Plaque Sèche',
      filterTintype: 'Ferrotype',
      filterAmbrotype: 'Ambrotype',
      filterCalotype: 'Calotype',
      filterAlbumen: 'Albumine',
      filterSaltPrint: 'Papier Salé',
      filterCarbon: 'Carbone',
      filterGum: 'Gomme',
      filterOil: 'Huile',
      filterWatercolor: 'Aquarelle',
      stickerCategoryEmoji: 'Emoji',
      stickerCategoryShapes: 'Formes',
      stickerCategoryText: 'Texte',
      stickerCategoryDecor: 'Déco',
      stickerCategorySeasonal: 'Saisonnier',
      doodleColor: 'Couleur',
      doodleBrushSize: 'Taille Pinceau',
      doodleClear: 'Effacer',
      aiThemePrompt: 'Décrivez votre thème...',
      aiGenerate: 'Générer',
      dateFormat: 'Format Date',
      dateToggle: 'Superposition Date',
      zoom: 'Zoom',
      brightness: 'Luminosité',
      contrast: 'Contraste',
      saturation: 'Saturation',
      shapeRectangle: 'Rectangle',
      shapeCircle: 'Cercle',
      shapeHeart: 'Cœur',
      shapeRounded: 'Arrondi',
      shapePolaroid: 'Polaroid',
      watermarkText: 'Texte Filigrane',
      watermarkFont: 'Police',
      watermarkColor: 'Couleur',
      watermarkOpacity: 'Opacité',
      watermarkSize: 'Taille',
      watermarkDiagonal: 'Diagonal',
      shareNative: 'Partage Natif',
      shareCopyImage: 'Copier Image',
      shareCopyLink: 'Copier Lien',
      shareDownload: 'Télécharger',
      shareGif: 'Télécharger GIF',
      poseChallenges: 'Défis Poses',
      poseCategories: { solo: 'Solo', couple: 'Couple', group: 'Groupe', fun: 'Fun', meme: 'Mème' },
      remoteBoothTitle: 'Cabine Photo Remote',
      createRoom: 'Créer Salle',
      joinRoom: 'Rejoindre Salle',
      yourName: 'Votre Nom',
      roomCode: 'Code Salle',
      numPeople: 'Nb Personnes',
      inviteLink: 'Lien Invitation',
      copyLink: 'Copier Lien',
      showQR: 'Afficher QR',
      participants: 'Participants',
      startBooth: 'Démarrer Cabine',
      leaveRoom: 'Quitter',
      endSession: 'Fin Session',
      sessionActive: 'Session Active',
      connected: 'Connecté',
      connecting: 'Connexion...',
      waitingForHost: 'En attente de l\'hôte...',
      communityGallery: 'Galerie Communautaire',
      saveToGallery: 'Sauver en Galerie',
      clearGallery: 'Vider Galerie',
      addCaption: 'Ajouter une légende...',
      cameraRequired: 'Accès caméra requis',
      photosSaved: 'Photos sauvegardées !',
      stripSaved: 'Bande sauvegardée !',
      copied: 'Copié !',
      language: 'Langue',
    },
    de: {
      appTitle: 'SnapGrid Fotobox',
      takePhoto: 'Foto machen',
      retake: 'Wiederholen',
      keep: 'Behalten',
      upload: 'Hochladen',
      mirror: 'Spiegeln',
      dualCam: 'Dual Cam',
      remoteBooth: 'Remote Box',
      sound: 'Ton',
      countdown3s: '3s',
      countdown5s: '5s',
      layoutClassic: 'Klassisch',
      layoutVintage: 'Vintage',
      layoutSquare: 'Quadrat',
      layoutBooth: 'Fotobox',
      layoutBurst: 'Serie',
      layoutFramed: 'Gerahmt',
      layoutPolaroid: 'Polaroid',
      layoutCinematic: 'Kino',
      layoutDuo: 'Duo',
      download: 'Herunterladen',
      downloadStrip: 'Streifen laden',
      startOver: 'Neu starten',
      editStrip: 'Streifen bearbeiten',
      share: 'Teilen',
      poses: 'Posen',
      igStory: 'IG Story',
      igPost: 'IG Post',
      print: 'Drucken',
      gifBoomerang: 'GIF Boomerang',
      mp4Video: 'MP4 Video',
      webmVideo: 'WebM Video',
      doneEditing: 'Bearbeitung fertig',
      frame: 'Rahmen',
      filter: 'Filter',
      stickers: 'Sticker',
      doodle: 'Zeichnen',
      aiLabs: 'KI Labs',
      date: 'Datum',
      adjust: 'Anpassen',
      shape: 'Form',
      watermark: 'Wasserzeichen',
      frameClassic: 'Klassisch',
      frameMinimal: 'Minimal',
      frameVintage: 'Vintage',
      frameFilm: 'Film',
      frameKorean: 'Koreanisch',
      framePolaroid: 'Polaroid',
      frameGlass: 'Glas',
      colorWhite: 'Weiß',
      colorBlack: 'Schwarz',
      colorCream: 'Creme',
      colorGray: 'Grau',
      colorPink: 'Rosa',
      colorMint: 'Minze',
      colorGold: 'Gold',
      colorRose: 'Rosa',
      filterNone: 'Keiner',
      filterBw: 'S/W',
      filterSepia: 'Sepia',
      filterVintage: 'Vintage',
      filterCool: 'Kühl',
      filterWarm: 'Warm',
      filterVibrant: 'Lebendig',
      filterFade: 'Verblasst',
      filterNoir: 'Noir',
      filterKodak: 'Kodak',
      filterFuji: 'Fuji',
      filterCinematic: 'Kino',
      filterDreamy: 'Träumerisch',
      filterRetro: 'Retro',
      filterHighContrast: 'Hoher Kontrast',
      filterLowContrast: 'Niedriger Kontrast',
      filterInfrared: 'Infrarot',
      filterCrossProcess: 'Kreuzentwicklung',
      filterBleachBypass: 'Bleach Bypass',
      filterTechnicolor: 'Technicolor',
      filterLomo: 'Lomo',
      filterHolga: 'Holga',
      filterPinhole: 'Lochkamera',
      filterInstant: 'Sofortbild',
      filterCyanotype: 'Zyanotypie',
      filterPlatinum: 'Platin',
      filterDaguerreotype: 'Daguerreotypie',
      filterWetPlate: 'Nassplatte',
      filterDryPlate: 'Trockenplatte',
      filterTintype: 'Ferrotypie',
      filterAmbrotype: 'Ambrotypie',
      filterCalotype: 'Kalotypie',
      filterAlbumen: 'Albumin',
      filterSaltPrint: 'Salzabzug',
      filterCarbon: 'Kohle',
      filterGum: 'Gummi',
      filterOil: 'Öl',
      filterWatercolor: 'Aquarell',
      stickerCategoryEmoji: 'Emoji',
      stickerCategoryShapes: 'Formen',
      stickerCategoryText: 'Text',
      stickerCategoryDecor: 'Deko',
      stickerCategorySeasonal: 'Saisonal',
      doodleColor: 'Farbe',
      doodleBrushSize: 'Pinselgröße',
      doodleClear: 'Löschen',
      aiThemePrompt: 'Thema beschreiben...',
      aiGenerate: 'Generieren',
      dateFormat: 'Datumsformat',
      dateToggle: 'Datum Überlagerung',
      zoom: 'Zoom',
      brightness: 'Helligkeit',
      contrast: 'Kontrast',
      saturation: 'Sättigung',
      shapeRectangle: 'Rechteck',
      shapeCircle: 'Kreis',
      shapeHeart: 'Herz',
      shapeRounded: 'Abgerundet',
      shapePolaroid: 'Polaroid',
      watermarkText: 'Wasserzeichen Text',
      watermarkFont: 'Schriftart',
      watermarkColor: 'Farbe',
      watermarkOpacity: 'Deckkraft',
      watermarkSize: 'Größe',
      watermarkDiagonal: 'Diagonal',
      shareNative: 'Nativ teilen',
      shareCopyImage: 'Bild kopieren',
      shareCopyLink: 'Link kopieren',
      shareDownload: 'Herunterladen',
      shareGif: 'GIF laden',
      poseChallenges: 'Pose-Challenges',
      poseCategories: { solo: 'Solo', couple: 'Paar', group: 'Gruppe', fun: 'Spaß', meme: 'Meme' },
      remoteBoothTitle: 'Remote Fotobox',
      createRoom: 'Raum erstellen',
      joinRoom: 'Raum beitreten',
      yourName: 'Dein Name',
      roomCode: 'Raumcode',
      numPeople: 'Personenanzahl',
      inviteLink: 'Einladungslink',
      copyLink: 'Link kopieren',
      showQR: 'QR anzeigen',
      participants: 'Teilnehmer',
      startBooth: 'Fotobox starten',
      leaveRoom: 'Verlassen',
      endSession: 'Sitzung beenden',
      sessionActive: 'Sitzung aktiv',
      connected: 'Verbunden',
      connecting: 'Verbinde...',
      waitingForHost: 'Warte auf Gastgeber...',
      communityGallery: 'Community Galerie',
      saveToGallery: 'In Galerie speichern',
      clearGallery: 'Galerie leeren',
      addCaption: 'Untertitel hinzufügen...',
      cameraRequired: 'Kamerazugriff erforderlich',
      photosSaved: 'Fotos gespeichert!',
      stripSaved: 'Streifen gespeichert!',
      copied: 'Kopiert!',
      language: 'Sprache',
    },
    pt: {
      appTitle: 'Photobooth SnapGrid',
      takePhoto: 'Tirar Foto',
      retake: 'Refazer',
      keep: 'Manter',
      upload: 'Enviar',
      mirror: 'Espelhar',
      dualCam: 'Dual Cam',
      remoteBooth: 'Cabine Remota',
      sound: 'Som',
      countdown3s: '3s',
      countdown5s: '5s',
      layoutClassic: 'Clássico',
      layoutVintage: 'Vintage',
      layoutSquare: 'Quadrado',
      layoutBooth: 'Cabine',
      layoutBurst: 'Rajada',
      layoutFramed: 'Emoldurado',
      layoutPolaroid: 'Polaroid',
      layoutCinematic: 'Cinematográfico',
      layoutDuo: 'Duo',
      download: 'Baixar',
      downloadStrip: 'Baixar Tira',
      startOver: 'Recomeçar',
      editStrip: 'Editar Tira',
      share: 'Compartilhar',
      poses: 'Poses',
      igStory: 'Story IG',
      igPost: 'Post IG',
      print: 'Imprimir',
      gifBoomerang: 'GIF Boomerang',
      mp4Video: 'Vídeo MP4',
      webmVideo: 'Vídeo WebM',
      doneEditing: 'Finalizar Edição',
      frame: 'Moldura',
      filter: 'Filtro',
      stickers: 'Adesivos',
      doodle: 'Desenho',
      aiLabs: 'IA Labs',
      date: 'Data',
      adjust: 'Ajustar',
      shape: 'Forma',
      watermark: 'Marca d\'Água',
      frameClassic: 'Clássico',
      frameMinimal: 'Minimal',
      frameVintage: 'Vintage',
      frameFilm: 'Filme',
      frameKorean: 'Coreano',
      framePolaroid: 'Polaroid',
      frameGlass: 'Vidro',
      colorWhite: 'Branco',
      colorBlack: 'Preto',
      colorCream: 'Creme',
      colorGray: 'Cinza',
      colorPink: 'Rosa',
      colorMint: 'Menta',
      colorGold: 'Dourado',
      colorRose: 'Rosa Claro',
      filterNone: 'Nenhum',
      filterBw: 'P&B',
      filterSepia: 'Sépia',
      filterVintage: 'Vintage',
      filterCool: 'Frio',
      filterWarm: 'Quente',
      filterVibrant: 'Vibrante',
      filterFade: 'Desbotado',
      filterNoir: 'Noir',
      filterKodak: 'Kodak',
      filterFuji: 'Fuji',
      filterCinematic: 'Cinematográfico',
      filterDreamy: 'Sonhador',
      filterRetro: 'Retrô',
      filterHighContrast: 'Alto Contraste',
      filterLowContrast: 'Baixo Contraste',
      filterInfrared: 'Infravermelho',
      filterCrossProcess: 'Revelação Cruzada',
      filterBleachBypass: 'Branqueamento',
      filterTechnicolor: 'Technicolor',
      filterLomo: 'Lomo',
      filterHolga: 'Holga',
      filterPinhole: 'Orifício',
      filterInstant: 'Instantâneo',
      filterCyanotype: 'Cianotipia',
      filterPlatinum: 'Platina',
      filterDaguerreotype: 'Daguerreotipo',
      filterWetPlate: 'Placa Úmida',
      filterDryPlate: 'Placa Seca',
      filterTintype: 'Ferrotipo',
      filterAmbrotype: 'Ambrotipo',
      filterCalotype: 'Calotipo',
      filterAlbumen: 'Albumina',
      filterSaltPrint: 'Papel Salgado',
      filterCarbon: 'Carbono',
      filterGum: 'Goma',
      filterOil: 'Óleo',
      filterWatercolor: 'Aquarela',
      stickerCategoryEmoji: 'Emoji',
      stickerCategoryShapes: 'Formas',
      stickerCategoryText: 'Texto',
      stickerCategoryDecor: 'Decoração',
      stickerCategorySeasonal: 'Sazonal',
      doodleColor: 'Cor',
      doodleBrushSize: 'Tamanho Pincel',
      doodleClear: 'Limpar',
      aiThemePrompt: 'Descreva seu tema...',
      aiGenerate: 'Gerar',
      dateFormat: 'Formato Data',
      dateToggle: 'Sobreposição Data',
      zoom: 'Zoom',
      brightness: 'Brilho',
      contrast: 'Contraste',
      saturation: 'Saturação',
      shapeRectangle: 'Retângulo',
      shapeCircle: 'Círculo',
      shapeHeart: 'Coração',
      shapeRounded: 'Arredondado',
      shapePolaroid: 'Polaroid',
      watermarkText: 'Texto Marca',
      watermarkFont: 'Fonte',
      watermarkColor: 'Cor',
      watermarkOpacity: 'Opacidade',
      watermarkSize: 'Tamanho',
      watermarkDiagonal: 'Diagonal',
      shareNative: 'Compartilhar Nativo',
      shareCopyImage: 'Copiar Imagem',
      shareCopyLink: 'Copiar Link',
      shareDownload: 'Baixar',
      shareGif: 'Baixar GIF',
      poseChallenges: 'Desafios de Poses',
      poseCategories: { solo: 'Solo', couple: 'Casal', group: 'Grupo', fun: 'Diversão', meme: 'Meme' },
      remoteBoothTitle: 'Cabine Fotográfica Remota',
      createRoom: 'Criar Sala',
      joinRoom: 'Entrar na Sala',
      yourName: 'Seu Nome',
      roomCode: 'Código da Sala',
      numPeople: 'Nº Pessoas',
      inviteLink: 'Link Convite',
      copyLink: 'Copiar Link',
      showQR: 'Mostrar QR',
      participants: 'Participantes',
      startBooth: 'Iniciar Cabine',
      leaveRoom: 'Sair',
      endSession: 'Encerrar Sessão',
      sessionActive: 'Sessão Ativa',
      connected: 'Conectado',
      connecting: 'Conectando...',
      waitingForHost: 'Aguardando anfitrião...',
      communityGallery: 'Galeria da Comunidade',
      saveToGallery: 'Salvar na Galeria',
      clearGallery: 'Limpar Galeria',
      addCaption: 'Adicionar legenda...',
      cameraRequired: 'Acesso à câmera necessário',
      photosSaved: 'Fotos salvas!',
      stripSaved: 'Tira salva!',
      copied: 'Copiado!',
      language: 'Idioma',
    },
    it: {
      appTitle: 'Photobooth SnapGrid',
      takePhoto: 'Scatta Foto',
      retake: 'Rifai',
      keep: 'Tieni',
      upload: 'Carica',
      mirror: 'Specchio',
      dualCam: 'Dual Cam',
      remoteBooth: 'Cabina Remota',
      sound: 'Audio',
      countdown3s: '3s',
      countdown5s: '5s',
      layoutClassic: 'Classico',
      layoutVintage: 'Vintage',
      layoutSquare: 'Quadrato',
      layoutBooth: 'Cabina',
      layoutBurst: 'Raffica',
      layoutFramed: 'Incorniciato',
      layoutPolaroid: 'Polaroid',
      layoutCinematic: 'Cinematico',
      layoutDuo: 'Duo',
      download: 'Scarica',
      downloadStrip: 'Scarica Striscia',
      startOver: 'Ricominicia',
      editStrip: 'Modifica Striscia',
      share: 'Condividi',
      poses: 'Pose',
      igStory: 'Story IG',
      igPost: 'Post IG',
      print: 'Stampa',
      gifBoomerang: 'GIF Boomerang',
      mp4Video: 'Video MP4',
      webmVideo: 'Video WebM',
      doneEditing: 'Finito Modifica',
      frame: 'Cornice',
      filter: 'Filtro',
      stickers: 'Adesivi',
      doodle: 'Disegno',
      aiLabs: 'IA Labs',
      date: 'Data',
      adjust: 'Regola',
      shape: 'Forma',
      watermark: 'Filigrana',
      frameClassic: 'Classico',
      frameMinimal: 'Minimale',
      frameVintage: 'Vintage',
      frameFilm: 'Pellicola',
      frameKorean: 'Coreano',
      framePolaroid: 'Polaroid',
      frameGlass: 'Vetro',
      colorWhite: 'Bianco',
      colorBlack: 'Nero',
      colorCream: 'Crema',
      colorGray: 'Grigio',
      colorPink: 'Rosa',
      colorMint: 'Menta',
      colorGold: 'Oro',
      colorRose: 'Rosa Chiaro',
      filterNone: 'Nessuno',
      filterBw: 'B/N',
      filterSepia: 'Sepia',
      filterVintage: 'Vintage',
      filterCool: 'Freddo',
      filterWarm: 'Caldo',
      filterVibrant: 'Vivace',
      filterFade: 'Sbiadito',
      filterNoir: 'Noir',
      filterKodak: 'Kodak',
      filterFuji: 'Fuji',
      filterCinematic: 'Cinematico',
      filterDreamy: 'Sognante',
      filterRetro: 'Retro',
      filterHighContrast: 'Alto Contrasto',
      filterLowContrast: 'Basso Contrasto',
      filterInfrared: 'Infrarosso',
      filterCrossProcess: 'Sviluppo Incrociato',
      filterBleachBypass: 'Bleach Bypass',
      filterTechnicolor: 'Technicolor',
      filterLomo: 'Lomo',
      filterHolga: 'Holga',
      filterPinhole: 'Stenopeica',
      filterInstant: 'Istantanea',
      filterCyanotype: 'Cianotipia',
      filterPlatinum: 'Platino',
      filterDaguerreotype: 'Dagherrotipia',
      filterWetPlate: 'Piastra Bagnata',
      filterDryPlate: 'Piastra Secca',
      filterTintype: 'Ferrotipia',
      filterAmbrotype: 'Ambrotipia',
      filterCalotype: 'Calotipia',
      filterAlbumen: 'Albumina',
      filterSaltPrint: 'Stampa Salata',
      filterCarbon: 'Carbonio',
      filterGum: 'Gomma',
      filterOil: 'Olio',
      filterWatercolor: 'Acquerello',
      stickerCategoryEmoji: 'Emoji',
      stickerCategoryShapes: 'Forme',
      stickerCategoryText: 'Testo',
      stickerCategoryDecor: 'Decor',
      stickerCategorySeasonal: 'Stagionale',
      doodleColor: 'Colore',
      doodleBrushSize: 'Dimensione Pennello',
      doodleClear: 'Cancella',
      aiThemePrompt: 'Descrivi il tuo tema...',
      aiGenerate: 'Genera',
      dateFormat: 'Formato Data',
      dateToggle: 'Sovrapposizione Data',
      zoom: 'Zoom',
      brightness: 'Luminosità',
      contrast: 'Contrasto',
      saturation: 'Saturazione',
      shapeRectangle: 'Rettangolo',
      shapeCircle: 'Cerchio',
      shapeHeart: 'Cuore',
      shapeRounded: 'Arrotondato',
      shapePolaroid: 'Polaroid',
      watermarkText: 'Testo Filigrana',
      watermarkFont: 'Font',
      watermarkColor: 'Colore',
      watermarkOpacity: 'Opacità',
      watermarkSize: 'Dimensione',
      watermarkDiagonal: 'Diagonale',
      shareNative: 'Condivisione Nativa',
      shareCopyImage: 'Copia Immagine',
      shareCopyLink: 'Copia Link',
      shareDownload: 'Scarica',
      shareGif: 'Scarica GIF',
      poseChallenges: 'Sfide Pose',
      poseCategories: { solo: 'Solo', couple: 'Coppia', group: 'Gruppo', fun: 'Divertimento', meme: 'Meme' },
      remoteBoothTitle: 'Cabina Foto Remota',
      createRoom: 'Crea Stanza',
      joinRoom: 'Unisciti Stanza',
      yourName: 'Il Tuo Nome',
      roomCode: 'Codice Stanza',
      numPeople: 'N. Persone',
      inviteLink: 'Link Invito',
      copyLink: 'Copia Link',
      showQR: 'Mostra QR',
      participants: 'Partecipanti',
      startBooth: 'Avvia Cabina',
      leaveRoom: 'Esci',
      endSession: 'Finisci Sessione',
      sessionActive: 'Sessione Attiva',
      connected: 'Connesso',
      connecting: 'Connessione...',
      waitingForHost: 'In attesa dell\'host...',
      communityGallery: 'Galleria Community',
      saveToGallery: 'Salva in Galleria',
      clearGallery: 'Svuota Galleria',
      addCaption: 'Aggiungi didascalia...',
      cameraRequired: 'Accesso fotocamera richiesto',
      photosSaved: 'Foto salvate!',
      stripSaved: 'Striscia salvata!',
      copied: 'Copiato!',
      language: 'Lingua',
    },
    ja: {
      appTitle: 'SnapGrid フォトブース',
      takePhoto: '写真を撮る',
      retake: '撮り直し',
      keep: '保存',
      upload: 'アップロード',
      mirror: 'ミラー',
      dualCam: 'デュアルカム',
      remoteBooth: 'リモートブース',
      sound: '音',
      countdown3s: '3秒',
      countdown5s: '5秒',
      layoutClassic: 'クラシック',
      layoutVintage: 'ヴィンテージ',
      layoutSquare: '正方形',
      layoutBooth: 'ブース',
      layoutBurst: '連写',
      layoutFramed: 'フレーム付き',
      layoutPolaroid: 'ポラロイド',
      layoutCinematic: 'シネマティック',
      layoutDuo: 'デュオ',
      download: 'ダウンロード',
      downloadStrip: 'ストリップ保存',
      startOver: '最初から',
      editStrip: 'ストリップ編集',
      share: 'シェア',
      poses: 'ポーズ',
      igStory: 'IGストーリー',
      igPost: 'IG投稿',
      print: '印刷',
      gifBoomerang: 'GIF ブーメラン',
      mp4Video: 'MP4動画',
      webmVideo: 'WebM動画',
      doneEditing: '編集完了',
      frame: 'フレーム',
      filter: 'フィルター',
      stickers: 'ステッカー',
      doodle: 'お絵描き',
      aiLabs: 'AIラボ',
      date: '日付',
      adjust: '調整',
      shape: '形',
      watermark: '透かし',
      frameClassic: 'クラシック',
      frameMinimal: 'ミニマル',
      frameVintage: 'ヴィンテージ',
      frameFilm: 'フィルム',
      frameKorean: '韓国風',
      framePolaroid: 'ポラロイド',
      frameGlass: 'ガラス',
      colorWhite: '白',
      colorBlack: '黒',
      colorCream: 'クリーム',
      colorGray: 'グレー',
      colorPink: 'ピンク',
      colorMint: 'ミント',
      colorGold: 'ゴールド',
      colorRose: 'ローズ',
      filterNone: 'なし',
      filterBw: '白黒',
      filterSepia: 'セピア',
      filterVintage: 'ヴィンテージ',
      filterCool: 'クール',
      filterWarm: 'ウォーム',
      filterVibrant: 'ビビッド',
      filterFade: 'フェード',
      filterNoir: 'ノワール',
      filterKodak: 'コダック',
      filterFuji: 'フジ',
      filterCinematic: 'シネマティック',
      filterDreamy: 'ドリーミー',
      filterRetro: 'レトロ',
      filterHighContrast: '高コントラスト',
      filterLowContrast: '低コントラスト',
      filterInfrared: '赤外線',
      filterCrossProcess: 'クロスプロセス',
      filterBleachBypass: 'ブリーチバイパス',
      filterTechnicolor: 'テクニカラー',
      filterLomo: 'ロモ',
      filterHolga: 'ホルガ',
      filterPinhole: 'ピンホール',
      filterInstant: 'インスタント',
      filterCyanotype: 'シアノタイプ',
      filterPlatinum: 'プラチナ',
      filterDaguerreotype: 'ダゲレオタイプ',
      filterWetPlate: '湿板',
      filterDryPlate: '乾板',
      filterTintype: 'ティンタイプ',
      filterAmbrotype: 'アンブロタイプ',
      filterCalotype: 'カロタイプ',
      filterAlbumen: 'アルブメン',
      filterSaltPrint: '塩プリント',
      filterCarbon: 'カーボン',
      filterGum: 'ガム',
      filterOil: 'オイル',
      filterWatercolor: '水彩',
      stickerCategoryEmoji: '絵文字',
      stickerCategoryShapes: '形',
      stickerCategoryText: 'テキスト',
      stickerCategoryDecor: 'デコ',
      stickerCategorySeasonal: '季節',
      doodleColor: '色',
      doodleBrushSize: 'ブラシサイズ',
      doodleClear: 'クリア',
      aiThemePrompt: 'テーマを説明...',
      aiGenerate: '生成',
      dateFormat: '日付形式',
      dateToggle: '日付表示',
      zoom: 'ズーム',
      brightness: '明るさ',
      contrast: 'コントラスト',
      saturation: '彩度',
      shapeRectangle: '長方形',
      shapeCircle: '円',
      shapeHeart: 'ハート',
      shapeRounded: '角丸',
      shapePolaroid: 'ポラロイド',
      watermarkText: '透かしテキスト',
      watermarkFont: 'フォント',
      watermarkColor: '色',
      watermarkOpacity: '不透明度',
      watermarkSize: 'サイズ',
      watermarkDiagonal: '斜め',
      shareNative: 'ネイティブ共有',
      shareCopyImage: '画像コピー',
      shareCopyLink: 'リンクコピー',
      shareDownload: 'ダウンロード',
      shareGif: 'GIF保存',
      poseChallenges: 'ポーズチャレンジ',
      poseCategories: { solo: 'ソロ', couple: 'カップル', group: 'グループ', fun: 'おもしろ', meme: 'ミーム' },
      remoteBoothTitle: 'リモートフォトブース',
      createRoom: 'ルーム作成',
      joinRoom: 'ルーム参加',
      yourName: 'あなたの名前',
      roomCode: 'ルームコード',
      numPeople: '人数',
      inviteLink: '招待リンク',
      copyLink: 'リンクコピー',
      showQR: 'QR表示',
      participants: '参加者',
      startBooth: 'ブース開始',
      leaveRoom: '退出',
      endSession: 'セッション終了',
      sessionActive: 'セッション中',
      connected: '接続済み',
      connecting: '接続中...',
      waitingForHost: 'ホスト待ち...',
      communityGallery: 'コミュニティギャラリー',
      saveToGallery: 'ギャラリーに保存',
      clearGallery: 'ギャラリークリア',
      addCaption: 'キャプション追加...',
      cameraRequired: 'カメラアクセスが必要',
      photosSaved: '写真保存完了!',
      stripSaved: 'ストリップ保存完了!',
      copied: 'コピー完了!',
      language: '言語',
    },
    ko: {
      appTitle: 'SnapGrid 포토부스',
      takePhoto: '사진 찍기',
      retake: '다시 찍기',
      keep: '저장',
      upload: '업로드',
      mirror: '미러',
      dualCam: '듀얼캠',
      remoteBooth: '원격 부스',
      sound: '소리',
      countdown3s: '3초',
      countdown5s: '5초',
      layoutClassic: '클래식',
      layoutVintage: '빈티지',
      layoutSquare: '정사각형',
      layoutBooth: '부스',
      layoutBurst: '연사',
      layoutFramed: '액자',
      layoutPolaroid: '폴라로이드',
      layoutCinematic: '시네마틱',
      layoutDuo: '듀오',
      download: '다운로드',
      downloadStrip: '스트립 저장',
      startOver: '처음부터',
      editStrip: '스트립 편집',
      share: '공유',
      poses: '포즈',
      igStory: 'IG 스토리',
      igPost: 'IG 게시물',
      print: '인쇄',
      gifBoomerang: 'GIF 부메랑',
      mp4Video: 'MP4 동영상',
      webmVideo: 'WebM 동영상',
      doneEditing: '편집 완료',
      frame: '프레임',
      filter: '필터',
      stickers: '스티커',
      doodle: '낙서',
      aiLabs: 'AI 랩',
      date: '날짜',
      adjust: '조정',
      shape: '모양',
      watermark: '워터마크',
      frameClassic: '클래식',
      frameMinimal: '미니멀',
      frameVintage: '빈티지',
      frameFilm: '필름',
      frameKorean: '한국식',
      framePolaroid: '폴라로이드',
      frameGlass: '유리',
      colorWhite: '흰색',
      colorBlack: '검정',
      colorCream: '크림',
      colorGray: '회색',
      colorPink: '분홍',
      colorMint: '민트',
      colorGold: '골드',
      colorRose: '로즈',
      filterNone: '없음',
      filterBw: '흑백',
      filterSepia: '세피아',
      filterVintage: '빈티지',
      filterCool: '쿨',
      filterWarm: '웜',
      filterVibrant: '생생함',
      filterFade: '페이드',
      filterNoir: '누아르',
      filterKodak: '코닥',
      filterFuji: '후지',
      filterCinematic: '시네마틱',
      filterDreamy: '몽환적',
      filterRetro: '레트로',
      filterHighContrast: '고대비',
      filterLowContrast: '저대비',
      filterInfrared: '적외선',
      filterCrossProcess: '크로스 프로세스',
      filterBleachBypass: '블리치 바이패스',
      filterTechnicolor: '테크니컬러',
      filterLomo: '로모',
      filterHolga: '홀가',
      filterPinhole: '핀홀',
      filterInstant: '인스턴트',
      filterCyanotype: '시아노타입',
      filterPlatinum: '플래티넘',
      filterDaguerreotype: '다게레오타입',
      filterWetPlate: '습판',
      filterDryPlate: '건판',
      filterTintype: '틴타입',
      filterAmbrotype: '앰브로타입',
      filterCalotype: '칼로타입',
      filterAlbumen: '알부멘',
      filterSaltPrint: '솔트 프린트',
      filterCarbon: '카본',
      filterGum: '껌',
      filterOil: '오일',
      filterWatercolor: '수채화',
      stickerCategoryEmoji: '이모지',
      stickerCategoryShapes: '도형',
      stickerCategoryText: '텍스트',
      stickerCategoryDecor: '데코',
      stickerCategorySeasonal: '계절',
      doodleColor: '색상',
      doodleBrushSize: '붓 크기',
      doodleClear: '지우기',
      aiThemePrompt: '테마 설명...',
      aiGenerate: '생성',
      dateFormat: '날짜 형식',
      dateToggle: '날짜 표시',
      zoom: '줌',
      brightness: '밝기',
      contrast: '대비',
      saturation: '채도',
      shapeRectangle: '직사각형',
      shapeCircle: '원',
      shapeHeart: '하트',
      shapeRounded: '둥근 모서리',
      shapePolaroid: '폴라로이드',
      watermarkText: '워터마크 텍스트',
      watermarkFont: '글꼴',
      watermarkColor: '색상',
      watermarkOpacity: '불투명도',
      watermarkSize: '크기',
      watermarkDiagonal: '대각선',
      shareNative: '기본 공유',
      shareCopyImage: '이미지 복사',
      shareCopyLink: '링크 복사',
      shareDownload: '다운로드',
      shareGif: 'GIF 저장',
      poseChallenges: '포즈 챌린지',
      poseCategories: { solo: '솔로', couple: '커플', group: '그룹', fun: '재미', meme: '밈' },
      remoteBoothTitle: '원격 포토부스',
      createRoom: '방 만들기',
      joinRoom: '방 참여',
      yourName: '이름',
      roomCode: '방 코드',
      numPeople: '인원 수',
      inviteLink: '초대 링크',
      copyLink: '링크 복사',
      showQR: 'QR 보기',
      participants: '참가자',
      startBooth: '부스 시작',
      leaveRoom: '나가기',
      endSession: '세션 끝내기',
      sessionActive: '세션 중',
      connected: '연결됨',
      connecting: '연결 중...',
      waitingForHost: '호스트 대기 중...',
      communityGallery: '커뮤니티 갤러리',
      saveToGallery: '갤러리에 저장',
      clearGallery: '갤러리 비우기',
      addCaption: '캡션 추가...',
      cameraRequired: '카메라 권한 필요',
      photosSaved: '사진 저장 완료!',
      stripSaved: '스트립 저장 완료!',
      copied: '복사 완료!',
      language: '언어',
    },
    zh: {
      appTitle: 'SnapGrid 照相亭',
      takePhoto: '拍照',
      retake: '重拍',
      keep: '保留',
      upload: '上传',
      mirror: '镜像',
      dualCam: '双摄',
      remoteBooth: '远程照相亭',
      sound: '声音',
      countdown3s: '3秒',
      countdown5s: '5秒',
      layoutClassic: '经典',
      layoutVintage: '复古',
      layoutSquare: '正方形',
      layoutBooth: '照相亭',
      layoutBurst: '连拍',
      layoutFramed: '带框',
      layoutPolaroid: '拍立得',
      layoutCinematic: '电影感',
      layoutDuo: '双人',
      download: '下载',
      downloadStrip: '下载照片条',
      startOver: '重新开始',
      editStrip: '编辑照片条',
      share: '分享',
      poses: '姿势',
      igStory: 'IG 故事',
      igPost: 'IG 帖子',
      print: '打印',
      gifBoomerang: 'GIF 回旋镖',
      mp4Video: 'MP4 视频',
      webmVideo: 'WebM 视频',
      doneEditing: '完成编辑',
      frame: '相框',
      filter: '滤镜',
      stickers: '贴纸',
      doodle: '涂鸦',
      aiLabs: 'AI 实验室',
      date: '日期',
      adjust: '调整',
      shape: '形状',
      watermark: '水印',
      frameClassic: '经典',
      frameMinimal: '极简',
      frameVintage: '复古',
      frameFilm: '胶片',
      frameKorean: '韩式',
      framePolaroid: '拍立得',
      frameGlass: '玻璃',
      colorWhite: '白色',
      colorBlack: '黑色',
      colorCream: '奶油色',
      colorGray: '灰色',
      colorPink: '粉色',
      colorMint: '薄荷绿',
      colorGold: '金色',
      colorRose: '玫瑰金',
      filterNone: '无',
      filterBw: '黑白',
      filterSepia: '棕褐',
      filterVintage: '复古',
      filterCool: '冷色调',
      filterWarm: '暖色调',
      filterVibrant: '鲜艳',
      filterFade: '褪色',
      filterNoir: '黑色电影',
      filterKodak: '柯达',
      filterFuji: '富士',
      filterCinematic: '电影感',
      filterDreamy: '梦幻',
      filterRetro: '复古',
      filterHighContrast: '高对比度',
      filterLowContrast: '低对比度',
      filterInfrared: '红外',
      filterCrossProcess: '交叉处理',
      filterBleachBypass: '漂白跳过',
      filterTechnicolor: '技术色彩',
      filterLomo: '洛莫',
      filterHolga: '霍尔加',
      filterPinhole: '针孔',
      filterInstant: '即时',
      filterCyanotype: '青蓝印相',
      filterPlatinum: '铂金',
      filterDaguerreotype: '达盖尔',
      filterWetPlate: '湿板',
      filterDryPlate: '干板',
      filterTintype: '铁版',
      filterAmbrotype: '琥珀版',
      filterCalotype: '卡罗版',
      filterAlbumen: '蛋白印相',
      filterSaltPrint: '盐印相',
      filterCarbon: '碳素',
      filterGum: '胶印',
      filterOil: '油画',
      filterWatercolor: '水彩',
      stickerCategoryEmoji: '表情',
      stickerCategoryShapes: '形状',
      stickerCategoryText: '文字',
      stickerCategoryDecor: '装饰',
      stickerCategorySeasonal: '季节',
      doodleColor: '颜色',
      doodleBrushSize: '笔刷大小',
      doodleClear: '清除',
      aiThemePrompt: '描述主题...',
      aiGenerate: '生成',
      dateFormat: '日期格式',
      dateToggle: '日期叠加',
      zoom: '缩放',
      brightness: '亮度',
      contrast: '对比度',
      saturation: '饱和度',
      shapeRectangle: '矩形',
      shapeCircle: '圆形',
      shapeHeart: '心形',
      shapeRounded: '圆角',
      shapePolaroid: '拍立得',
      watermarkText: '水印文字',
      watermarkFont: '字体',
      watermarkColor: '颜色',
      watermarkOpacity: '不透明度',
      watermarkSize: '大小',
      watermarkDiagonal: '对角线',
      shareNative: '原生分享',
      shareCopyImage: '复制图片',
      shareCopyLink: '复制链接',
      shareDownload: '下载',
      shareGif: '下载 GIF',
      poseChallenges: '姿势挑战',
      poseCategories: { solo: '独自', couple: '情侣', group: '团体', fun: '趣味', meme: '表情包' },
      remoteBoothTitle: '远程照相亭',
      createRoom: '创建房间',
      joinRoom: '加入房间',
      yourName: '你的名字',
      roomCode: '房间代码',
      numPeople: '人数',
      inviteLink: '邀请链接',
      copyLink: '复制链接',
      showQR: '显示二维码',
      participants: '参与者',
      startBooth: '开始照相亭',
      leaveRoom: '离开',
      endSession: '结束会话',
      sessionActive: '会话进行中',
      connected: '已连接',
      connecting: '连接中...',
      waitingForHost: '等待主持人...',
      communityGallery: '社区画廊',
      saveToGallery: '保存到画廊',
      clearGallery: '清空画廊',
      addCaption: '添加标题...',
      cameraRequired: '需要相机权限',
      photosSaved: '照片已保存!',
      stripSaved: '照片条已保存!',
      copied: '已复制!',
      language: '语言',
    },
    hi: {
      appTitle: 'स्नैपग्रिड फोटोबूथ',
      takePhoto: 'फोटो लें',
      retake: 'फिर से लें',
      keep: 'रखें',
      upload: 'अपलोड',
      mirror: 'मिरर',
      dualCam: 'डुअल कैम',
      remoteBooth: 'रिमोट बूथ',
      sound: 'ध्वनि',
      countdown3s: '3सेक',
      countdown5s: '5सेक',
      layoutClassic: 'क्लासिक',
      layoutVintage: 'विंटेज',
      layoutSquare: 'वर्गाकार',
      layoutBooth: 'बूथ',
      layoutBurst: 'बर्स्ट',
      layoutFramed: 'फ्रेम्ड',
      layoutPolaroid: 'पोलरॉइड',
      layoutCinematic: 'सिनेमाई',
      layoutDuo: 'डुओ',
      download: 'डाउनलोड',
      downloadStrip: 'स्ट्रिप डाउनलोड',
      startOver: 'फिर से शुरू',
      editStrip: 'स्ट्रिप संपादित करें',
      share: 'साझा करें',
      poses: 'पोज़',
      igStory: 'IG स्टोरी',
      igPost: 'IG पोस्ट',
      print: 'प्रिंट',
      gifBoomerang: 'GIF बूमरैंग',
      mp4Video: 'MP4 वीडियो',
      webmVideo: 'WebM वीडियो',
      doneEditing: 'संपादन पूर्ण',
      frame: 'फ्रेम',
      filter: 'फिल्टर',
      stickers: 'स्टिकर्स',
      doodle: 'डूडल',
      aiLabs: 'AI लैब्स',
      date: 'तारीख',
      adjust: 'समायोजित',
      shape: 'आकार',
      watermark: 'वॉटरमार्क',
      frameClassic: 'क्लासिक',
      frameMinimal: 'न्यूनतम',
      frameVintage: 'विंटेज',
      frameFilm: 'फिल्म',
      frameKorean: 'कोरियाई',
      framePolaroid: 'पोलरॉइड',
      frameGlass: 'ग्लास',
      colorWhite: 'सफेद',
      colorBlack: 'काला',
      colorCream: 'क्रीम',
      colorGray: 'ग्रे',
      colorPink: 'गुलाबी',
      colorMint: 'मिंट',
      colorGold: 'सोना',
      colorRose: 'गुलाब',
      filterNone: 'कोई नहीं',
      filterBw: 'ब्लैक एंड व्हाइट',
      filterSepia: 'सेपिया',
      filterVintage: 'विंटेज',
      filterCool: 'कूल',
      filterWarm: 'वार्म',
      filterVibrant: 'वाइब्रेंट',
      filterFade: 'फेड',
      filterNoir: 'नॉयर',
      filterKodak: 'कोडक',
      filterFuji: 'फूजी',
      filterCinematic: 'सिनेमाई',
      filterDreamy: 'सपने जैसा',
      filterRetro: 'रेट्रो',
      filterHighContrast: 'उच्च कंट्रास्ट',
      filterLowContrast: 'कम कंट्रास्ट',
      filterInfrared: 'इन्फ्रारेड',
      filterCrossProcess: 'क्रॉस प्रोसेस',
      filterBleachBypass: 'ब्लीच बाईपास',
      filterTechnicolor: 'टेक्नीकलर',
      filterLomo: 'लोमो',
      filterHolga: 'होल्गा',
      filterPinhole: 'पिनहोल',
      filterInstant: 'इंस्टेंट',
      filterCyanotype: 'सायनोटाइप',
      filterPlatinum: 'प्लैटिनम',
      filterDaguerreotype: 'डैगुएरियोटाइप',
      filterWetPlate: 'वेट प्लेट',
      filterDryPlate: 'ड्राई प्लेट',
      filterTintype: 'टिंटाइप',
      filterAmbrotype: 'एम्ब्रोटाइप',
      filterCalotype: 'कैलोटाइप',
      filterAlbumen: 'एल्ब्यूमेन',
      filterSaltPrint: 'सॉल्ट प्रिंट',
      filterCarbon: 'कार्बन',
      filterGum: 'गम',
      filterOil: 'तेल',
      filterWatercolor: 'वॉटरकलर',
      stickerCategoryEmoji: 'इमोजी',
      stickerCategoryShapes: 'आकार',
      stickerCategoryText: 'टेक्स्ट',
      stickerCategoryDecor: 'सजावट',
      stickerCategorySeasonal: 'मौसमी',
      doodleColor: 'रंग',
      doodleBrushSize: 'ब्रश आकार',
      doodleClear: 'साफ़ करें',
      aiThemePrompt: 'थीम बताएं...',
      aiGenerate: 'जनरेट करें',
      dateFormat: 'तारीख प्रारूप',
      dateToggle: 'तारीख ओवरले',
      zoom: 'ज़ूम',
      brightness: 'चमक',
      contrast: 'कंट्रास्ट',
      saturation: 'संतृप्ति',
      shapeRectangle: 'आयत',
      shapeCircle: 'वृत्त',
      shapeHeart: 'दिल',
      shapeRounded: 'गोल कोने',
      shapePolaroid: 'पोलरॉइड',
      watermarkText: 'वॉटरमार्क टेक्स्ट',
      watermarkFont: 'फॉन्ट',
      watermarkColor: 'रंग',
      watermarkOpacity: 'अपारदर्शिता',
      watermarkSize: 'आकार',
      watermarkDiagonal: 'तिरछा',
      shareNative: 'नेटिव शेयर',
      shareCopyImage: 'इमेज कॉपी',
      shareCopyLink: 'लिंक कॉपी',
      shareDownload: 'डाउनलोड',
      shareGif: 'GIF डाउनलोड',
      poseChallenges: 'पोज़ चुनौतियां',
      poseCategories: { solo: 'सोलो', couple: 'कपल', group: 'ग्रुप', fun: 'मज़ा', meme: 'मीम' },
      remoteBoothTitle: 'रिमोट फोटोबूथ',
      createRoom: 'कमरा बनाएं',
      joinRoom: 'कमरे में शामिल हों',
      yourName: 'आपका नाम',
      roomCode: 'कमरा कोड',
      numPeople: 'लोगों की संख्या',
      inviteLink: 'आमंत्रण लिंक',
      copyLink: 'लिंक कॉपी',
      showQR: 'QR दिखाएं',
      participants: 'प्रतिभागी',
      startBooth: 'बूथ शुरू करें',
      leaveRoom: 'छोड़ें',
      endSession: 'सत्र समाप्त',
      sessionActive: 'सत्र सक्रिय',
      connected: 'कनेक्टेड',
      connecting: 'कनेक्ट हो रहा है...',
      waitingForHost: 'होस्ट की प्रतीक्षा...',
      communityGallery: 'कम्युनिटी गैलरी',
      saveToGallery: 'गैलरी में सेव करें',
      clearGallery: 'गैलरी साफ़ करें',
      addCaption: 'कैप्शन जोड़ें...',
      cameraRequired: 'कैमरा एक्सेस आवश्यक',
      photosSaved: 'फोटो सेव हो गई!',
      stripSaved: 'स्ट्रिप सेव हो गई!',
      copied: 'कॉपी हो गया!',
      language: 'भाषा',
    },
    ar: {
      appTitle: 'سنابغريد فوتو بوث',
      takePhoto: 'التقاط صورة',
      retake: 'إعادة التقاط',
      keep: 'احتفظ',
      upload: 'رفع',
      mirror: 'مرآة',
      dualCam: 'كاميرا مزدوجة',
      remoteBooth: 'كشك بعيد',
      sound: 'صوت',
      countdown3s: '3ث',
      countdown5s: '5ث',
      layoutClassic: 'كلاسيكي',
      layoutVintage: 'فينتاج',
      layoutSquare: 'مربع',
      layoutBooth: 'كشك',
      layoutBurst: 'متسلسل',
      layoutFramed: 'بإطار',
      layoutPolaroid: 'بولارويد',
      layoutCinematic: 'سينمائي',
      layoutDuo: 'ثنائي',
      download: 'تنزيل',
      downloadStrip: 'تنزيل الشريط',
      startOver: 'ابدأ من جديد',
      editStrip: 'تعديل الشريط',
      share: 'مشاركة',
      poses: 'أوضاع',
      igStory: 'قصة IG',
      igPost: 'منشور IG',
      print: 'طباعة',
      gifBoomerang: 'GIF بوميرانغ',
      mp4Video: 'فيديو MP4',
      webmVideo: 'فيديو WebM',
      doneEditing: 'انتهيت من التعديل',
      frame: 'إطار',
      filter: 'فلتر',
      stickers: 'ملصقات',
      doodle: 'رسم',
      aiLabs: 'مختبرات الذكاء الاصطناعي',
      date: 'التاريخ',
      adjust: 'تعديل',
      shape: 'شكل',
      watermark: 'علامة مائية',
      frameClassic: 'كلاسيكي',
      frameMinimal: 'بسيط',
      frameVintage: 'فينتاج',
      frameFilm: 'فيلم',
      frameKorean: 'كوري',
      framePolaroid: 'بولارويد',
      frameGlass: 'زجاج',
      colorWhite: 'أبيض',
      colorBlack: 'أسود',
      colorCream: 'كريمي',
      colorGray: 'رمادي',
      colorPink: 'وردي',
      colorMint: 'نعناعي',
      colorGold: 'ذهبي',
      colorRose: 'وردي فاتح',
      filterNone: 'لا شيء',
      filterBw: 'أبيض وأسود',
      filterSepia: 'سيبيا',
      filterVintage: 'فينتاج',
      filterCool: 'بارد',
      filterWarm: 'دافئ',
      filterVibrant: 'حيوي',
      filterFade: 'باهت',
      filterNoir: 'نوار',
      filterKodak: 'كوداك',
      filterFuji: 'فوجي',
      filterCinematic: 'سينمائي',
      filterDreamy: 'حالم',
      filterRetro: 'رجعي',
      filterHighContrast: 'تباين عالي',
      filterLowContrast: 'تباين منخفض',
      filterInfrared: 'تحت الأحمر',
      filterCrossProcess: 'معالجة متقاطعة',
      filterBleachBypass: 'تجاوز التبييض',
      filterTechnicolor: 'تكتيكولور',
      filterLomo: 'لومو',
      filterHolga: 'هولغا',
      filterPinhole: 'ثقب إبرة',
      filterInstant: 'فوري',
      filterCyanotype: 'سيانوتيب',
      filterPlatinum: 'بلاتينيوم',
      filterDaguerreotype: 'داجيريوتايب',
      filterWetPlate: 'لوحة رطبة',
      filterDryPlate: 'لوحة جافة',
      filterTintype: 'تينتايب',
      filterAmbrotype: 'أمبروتايب',
      filterCalotype: 'كاليوتايب',
      filterAlbumen: 'ألبومين',
      filterSaltPrint: 'طباعة ملحية',
      filterCarbon: 'كربون',
      filterGum: 'صمغ',
      filterOil: 'زيت',
      filterWatercolor: 'ألوان مائية',
      stickerCategoryEmoji: 'إيموجي',
      stickerCategoryShapes: 'أشكال',
      stickerCategoryText: 'نصوص',
      stickerCategoryDecor: 'زينة',
      stickerCategorySeasonal: 'موسمي',
      doodleColor: 'لون',
      doodleBrushSize: 'حجم الفرشاة',
      doodleClear: 'مسح',
      aiThemePrompt: 'صف موضوعك...',
      aiGenerate: 'توليد',
      dateFormat: 'تنسيق التاريخ',
      dateToggle: 'تركيب التاريخ',
      zoom: 'تكبير',
      brightness: 'سطوع',
      contrast: 'تباين',
      saturation: 'تشبع',
      shapeRectangle: 'مستطيل',
      shapeCircle: 'دائرة',
      shapeHeart: 'قلب',
      shapeRounded: 'زوايا مدورة',
      shapePolaroid: 'بولارويد',
      watermarkText: 'نص العلامة المائية',
      watermarkFont: 'خط',
      watermarkColor: 'لون',
      watermarkOpacity: 'الشفافية',
      watermarkSize: 'الحجم',
      watermarkDiagonal: 'قطري',
      shareNative: 'مشاركة أصلية',
      shareCopyImage: 'نسخ الصورة',
      shareCopyLink: 'نسخ الرابط',
      shareDownload: 'تنزيل',
      shareGif: 'تنزيل GIF',
      poseChallenges: 'تحديات الأوضاع',
      poseCategories: { solo: 'فردي', couple: 'زوجي', group: 'مجموعة', fun: 'مرح', meme: 'ميم' },
      remoteBoothTitle: 'كشك صور بعيد',
      createRoom: 'إنشاء غرفة',
      joinRoom: 'الانضمام للغرفة',
      yourName: 'اسمك',
      roomCode: 'رمز الغرفة',
      numPeople: 'عدد الأشخاص',
      inviteLink: 'رابط الدعوة',
      copyLink: 'نسخ الرابط',
      showQR: 'عرض QR',
      participants: 'المشاركون',
      startBooth: 'بدء الكشك',
      leaveRoom: 'مغادرة',
      endSession: 'إنهاء الجلسة',
      sessionActive: 'جلسة نشطة',
      connected: 'متصل',
      connecting: 'جاري الاتصال...',
      waitingForHost: 'في انتظار المضيف...',
      communityGallery: 'معرض المجتمع',
      saveToGallery: 'حفظ في المعرض',
      clearGallery: 'مسح المعرض',
      addCaption: 'إضافة تعليق...',
      cameraRequired: 'يتطلب الوصول للكاميرا',
      photosSaved: 'تم حفظ الصور!',
      stripSaved: 'تم حفظ الشريط!',
      copied: 'تم النسخ!',
      language: 'اللغة',
    },
    ru: {
      appTitle: 'SnapGrid ФотоБудка',
      takePhoto: 'Сфотографироваться',
      retake: 'Переснять',
      keep: 'Сохранить',
      upload: 'Загрузить',
      mirror: 'Зеркало',
      dualCam: 'Двойная камера',
      remoteBooth: 'Удаленная будка',
      sound: 'Звук',
      countdown3s: '3с',
      countdown5s: '5с',
      layoutClassic: 'Классика',
      layoutVintage: 'Винтаж',
      layoutSquare: 'Квадрат',
      layoutBooth: 'Будка',
      layoutBurst: 'Серия',
      layoutFramed: 'В рамке',
      layoutPolaroid: 'Полароид',
      layoutCinematic: 'Кинематограф',
      layoutDuo: 'Дуо',
      download: 'Скачать',
      downloadStrip: 'Скачать полосу',
      startOver: 'Начать сначала',
      editStrip: 'Редактировать полосу',
      share: 'Поделиться',
      poses: 'Позы',
      igStory: 'IG История',
      igPost: 'IG Пост',
      print: 'Печать',
      gifBoomerang: 'GIF Бумеранг',
      mp4Video: 'Видео MP4',
      webmVideo: 'Видео WebM',
      doneEditing: 'Готово',
      frame: 'Рамка',
      filter: 'Фильтр',
      stickers: 'Стикеры',
      doodle: 'Рисование',
      aiLabs: 'AI Лаборатория',
      date: 'Дата',
      adjust: 'Настройка',
      shape: 'Форма',
      watermark: 'Водяной знак',
      frameClassic: 'Классика',
      frameMinimal: 'Минимализм',
      frameVintage: 'Винтаж',
      frameFilm: 'Пленка',
      frameKorean: 'Корейский',
      framePolaroid: 'Полароид',
      frameGlass: 'Стекло',
      colorWhite: 'Белый',
      colorBlack: 'Черный',
      colorCream: 'Кремовый',
      colorGray: 'Серый',
      colorPink: 'Розовый',
      colorMint: 'Мятный',
      colorGold: 'Золотой',
      colorRose: 'Розовый',
      filterNone: 'Нет',
      filterBw: 'Ч/Б',
      filterSepia: 'Сепия',
      filterVintage: 'Винтаж',
      filterCool: 'Холодный',
      filterWarm: 'Теплый',
      filterVibrant: 'Яркий',
      filterFade: 'Выцветший',
      filterNoir: 'Нуар',
      filterKodak: 'Кодак',
      filterFuji: 'Фуджи',
      filterCinematic: 'Кинематограф',
      filterDreamy: 'Мечтательный',
      filterRetro: 'Ретро',
      filterHighContrast: 'Высокий контраст',
      filterLowContrast: 'Низкий контраст',
      filterInfrared: 'Инфракрасный',
      filterCrossProcess: 'Кросс-процесс',
      filterBleachBypass: 'Отбеливание',
      filterTechnicolor: 'Техниколор',
      filterLomo: 'Ломо',
      filterHolga: 'Холга',
      filterPinhole: 'Дырочка',
      filterInstant: 'Мгновенный',
      filterCyanotype: 'Цианотип',
      filterPlatinum: 'Платина',
      filterDaguerreotype: 'Дاگерротип',
      filterWetPlate: 'Мокрая пластина',
      filterDryPlate: 'Сухая пластина',
      filterTintype: 'Тинтайп',
      filterAmbrotype: 'Амбротип',
      filterCalotype: 'Калотип',
      filterAlbumen: 'Альбумин',
      filterSaltPrint: 'Соляной отпечаток',
      filterCarbon: 'Углерод',
      filterGum: 'Жвачка',
      filterOil: 'Масло',
      filterWatercolor: 'Акварель',
      stickerCategoryEmoji: 'Эмодзи',
      stickerCategoryShapes: 'Фигуры',
      stickerCategoryText: 'Текст',
      stickerCategoryDecor: 'Декор',
      stickerCategorySeasonal: 'Сезонное',
      doodleColor: 'Цвет',
      doodleBrushSize: 'Размер кисти',
      doodleClear: 'Очистить',
      aiThemePrompt: 'Опишите тему...',
      aiGenerate: 'Сгенерировать',
      dateFormat: 'Формат даты',
      dateToggle: 'Наложение даты',
      zoom: 'Зум',
      brightness: 'Яркость',
      contrast: 'Контраст',
      saturation: 'Насыщенность',
      shapeRectangle: 'Прямоугольник',
      shapeCircle: 'Круг',
      shapeHeart: 'Сердце',
      shapeRounded: 'Скругленные',
      shapePolaroid: 'Полароид',
      watermarkText: 'Текст знака',
      watermarkFont: 'Шрифт',
      watermarkColor: 'Цвет',
      watermarkOpacity: 'Прозрачность',
      watermarkSize: 'Размер',
      watermarkDiagonal: 'Диагональ',
      shareNative: 'Свой шаринг',
      shareCopyImage: 'Копировать фото',
      shareCopyLink: 'Копировать ссылку',
      shareDownload: 'Скачать',
      shareGif: 'Скачать GIF',
      poseChallenges: 'Челленджи поз',
      poseCategories: { solo: 'Соло', couple: 'Пара', group: 'Группа', fun: 'Веселье', meme: 'Мем' },
      remoteBoothTitle: 'Удаленная ФотоБудка',
      createRoom: 'Создать комнату',
      joinRoom: 'Войти в комнату',
      yourName: 'Ваше имя',
      roomCode: 'Код комнаты',
      numPeople: 'Кол-во людей',
      inviteLink: 'Ссылка-приглашение',
      copyLink: 'Копировать ссылку',
      showQR: 'Показать QR',
      participants: 'Участники',
      startBooth: 'Запустить будку',
      leaveRoom: 'Выйти',
      endSession: 'Завершить сессию',
      sessionActive: 'Сессия активна',
      connected: 'Подключено',
      connecting: 'Подключение...',
      waitingForHost: 'Ожидание хоста...',
      communityGallery: 'Галерея сообщества',
      saveToGallery: 'Сохранить в галерею',
      clearGallery: 'Очистить галерею',
      addCaption: 'Добавить подпись...',
      cameraRequired: 'Требуется доступ к камере',
      photosSaved: 'Фото сохранены!',
      stripSaved: 'Полоса сохранена!',
      copied: 'Скопировано!',
      language: 'Язык',
    },
  };
  
  function t(key) {
    const lang = state.language || 'en';
    const keys = key.split('.');
    let result = translations[lang];
    for (const k of keys) {
      if (result && typeof result === 'object') {
        result = result[k];
      } else {
        return key;
      }
    }
    return result || key;
  }
  
  function updateUILanguage() {
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.dataset.i18n;
      const translation = t(key);
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = translation;
      } else if (el.tagName === 'SELECT') {
        // For select, we might want to update options
        const firstOption = el.querySelector('option');
        if (firstOption && !firstOption.value) {
          firstOption.textContent = translation;
        }
      } else {
        el.textContent = translation;
      }
    });
    
    // Update aria-labels
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const key = el.dataset.i18nAria;
      el.setAttribute('aria-label', t(key));
    });
    
    // Update title attributes
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const key = el.dataset.i18nTitle;
      el.setAttribute('title', t(key));
    });
  }
  
  function setLanguage(lang) {
    if (translations[lang]) {
      state.language = lang;
      localStorage.setItem('snapgrid-language', lang);
      updateUILanguage();
      showToast(`Language changed to ${translations[lang].language}`);
    }
  }
  
  // Load saved language on startup
  const savedLang = localStorage.getItem('snapgrid-language');
  if (savedLang && translations[savedLang]) {
    state.language = savedLang;
  }
  
  // DOM Elements
  const video = document.getElementById('camera-display');
  const canvas = document.getElementById('photo-canvas');
  const captureBtn = document.getElementById('capture-btn');
  const retakeBtn = document.getElementById('retake-btn');
  const keepBtn = document.getElementById('keep-btn');
  const shotCounter = document.getElementById('shot-counter');
  const currentShotEl = document.getElementById('current-shot');
  const totalShotsEl = document.getElementById('total-shots');
  const controlsPanel = document.getElementById('controls-panel');
  const resultsPanel = document.getElementById('results-panel');
  const resultsStripCanvas = document.getElementById('results-strip-canvas');
  const downloadResultsBtn = document.getElementById('download-results-btn');
  const resetFromResultsBtn = document.getElementById('reset-from-results-btn');
  const editPhotosBtn = document.getElementById('edit-photos-btn');
  const resultsEditControls = document.getElementById('results-edit-controls');
  const resultsFrameOptions = document.getElementById('results-frame-options');
  const resultsFrameColorOptions = document.getElementById('results-frame-color-options');
  const resultsFilterOptions = document.getElementById('results-filter-options');
  const resultsDateOptions = document.getElementById('results-date-options');
  const doneEditingBtn = document.getElementById('done-editing-btn');
  const downloadResultsStripBtn = document.getElementById('download-results-strip-btn');
  const downloadBtn = document.getElementById('download-btn');
  const resetBtn = document.getElementById('reset-btn');
  const layoutSelector = document.getElementById('layout-selector');
  const layoutToggleBtn = document.getElementById('layout-toggle-btn');
  const templateSelectorBar = document.getElementById('template-selector-bar');
  const templateSelector = document.getElementById('template-selector');
  const templateCategoryTabs = document.getElementById('template-category-tabs');
  const templateToggleBtn = document.getElementById('template-toggle-btn');
  const templateSwipeHint = document.getElementById('template-swipe-hint');
  const cardModeToggleBtn = document.getElementById('card-mode-toggle-btn');
  const cardSizeOptions = document.getElementById('card-size-options');
  const cardSizeContainer = document.getElementById('card-size-container');
  const filmLookOptions = document.getElementById('film-look-options');
  const framePatternOptions = document.getElementById('frame-pattern-options');
  const zoomSlider = document.getElementById('zoom-slider');
  const zoomValue = document.getElementById('zoom-value');
  const zoomContainer = document.getElementById('zoom-container');
  const filmLookContainer = document.getElementById('film-look-container');
  const filmStrengthSlider = document.getElementById('film-strength-slider');
  const framePatternContainer = document.getElementById('frame-pattern-container');
  const frameOptions = document.getElementById('frame-options');
  const frameColorOptions = document.getElementById('frame-color-options');
  const cameraStyleOptions = document.getElementById('camera-style-options');
  const filterOptions = document.getElementById('filter-options');
  const stickerOptions = document.getElementById('sticker-options');
  const dateToggle = document.getElementById('date-toggle');
  const dateFormatOptions = document.getElementById('date-format-options');
  const formatPng = document.getElementById('format-png');
  const formatPdf = document.getElementById('format-pdf');
  const formatGif = document.getElementById('format-gif');
  const tabFrame = document.getElementById('tab-frame');
  const tabFrameBuilder = document.getElementById('tab-frame-builder');
  const tabFilter = document.getElementById('tab-filter');
  const tabSticker = document.getElementById('tab-sticker');
  const tabDoodle = document.getElementById('tab-doodle');
  const tabAI = document.getElementById('tab-ai');
  const tabDate = document.getElementById('tab-date');
  const tabAdjust = document.getElementById('tab-adjust');
  const tabShape = document.getElementById('tab-shape');
  const tabWatermark = document.getElementById('tab-watermark');
  const framePanel = document.getElementById('frame-panel');
  const frameBuilderPanel = document.getElementById('frame-builder-panel');
  const filterPanel = document.getElementById('filter-panel');
  const stickerPanel = document.getElementById('sticker-panel');
  const doodlePanel = document.getElementById('doodle-panel');
  const aiPanel = document.getElementById('ai-panel');
  const datePanel = document.getElementById('date-panel');
  const adjustPanel = document.getElementById('adjust-panel');
  const shapePanel = document.getElementById('shape-panel');
  const watermarkPanel = document.getElementById('watermark-panel');
  const stickerModal = document.getElementById('sticker-modal');
  const closeStickerModal = document.getElementById('close-sticker-modal');
  const stickerPhotoSelector = document.getElementById('sticker-photo-selector');
  const stickerGrid = document.getElementById('sticker-grid');
  const drawingCanvas = document.getElementById('drawing-canvas');
  const playOverlay = document.getElementById('play-overlay');
  const countdownOverlay = document.getElementById('countdown-overlay');
  const photoPreviewOverlay = document.getElementById('photo-preview-overlay');
  const photoPreviewCanvas = document.getElementById('photo-preview-canvas');
  const cameraContainer = document.getElementById('camera-container');
  const cameraOverlay = document.getElementById('camera-overlay');
  const shutterSound = document.getElementById('shutter-sound');
  const successSound = document.getElementById('success-sound');
  const uploadBtn = document.getElementById('upload-btn');
  const uploadInput = document.getElementById('upload-input');
  const mirrorToggleBtn = document.getElementById('mirror-toggle-btn');
  const dualCamToggleBtn = document.getElementById('dual-cam-toggle-btn');
  const cameraDisplayBack = document.getElementById('camera-display-back');
  const countdownSelector = document.getElementById('countdown-selector');
  const captureControls = document.getElementById('capture-controls');
  const retakeRow = document.getElementById('retake-row');
  const shareResultsBtn = document.getElementById('share-results-btn');
  const communityShareResultsBtn = document.getElementById('community-share-results-btn');
  const storyResultsBtn = document.getElementById('story-results-btn');
  const postResultsBtn = document.getElementById('post-results-btn');
  const printResultsBtn = document.getElementById('print-results-btn');
  const gifResultsBtn = document.getElementById('gif-results-btn');
  const mp4ResultsBtn = document.getElementById('mp4-results-btn');
  const webmResultsBtn = document.getElementById('webm-results-btn');
  const captionInput = document.getElementById('caption-input');
  const captionFontSelect = document.getElementById('caption-font-select');
  const captionColorOptions = document.getElementById('caption-color-options');
  // New feature elements
  const bgRemoveToggle = document.getElementById('bg-remove-toggle');
  const bgRemoveCancel = document.getElementById('bg-remove-cancel');
  const bgRemoveStatus = document.getElementById('bg-remove-status');
  const bgColorOptions = document.getElementById('bg-color-options');
  const customBgColorPicker = document.getElementById('custom-bg-color-picker');
  const customBgColor = document.getElementById('custom-bg-color');
  const formatStory = document.getElementById('format-story');
  const formatPost = document.getElementById('format-post');
  const communityGalleryBtn = document.getElementById('community-gallery-btn');
  const communityModal = document.getElementById('community-modal');
  const closeCommunityModal = document.getElementById('close-community-modal');
  const communitySaveCurrent = document.getElementById('community-save-current');
  const communityClearAll = document.getElementById('community-clear-all');
  const communityGalleryGrid = document.getElementById('community-gallery-grid');
  const communityEmptyState = document.getElementById('community-empty-state');
  const communityTabAll = document.getElementById('community-tab-all');
  const communityTabFeatured = document.getElementById('community-tab-featured');
  const communityTabFollowing = document.getElementById('community-tab-following');
  const communityTabMine = document.getElementById('community-tab-mine');
  
  // Adjust panel elements
  const adjustPhotoSelector = document.getElementById('adjust-photo-selector');
  const adjustControls = document.getElementById('adjust-controls');
  const adjustZoom = document.getElementById('adjust-zoom');
  const adjustZoomValue = document.getElementById('adjust-zoom-value');
  const adjustPanX = document.getElementById('adjust-pan-x');
  const adjustPanXValue = document.getElementById('adjust-pan-x-value');
  const adjustPanY = document.getElementById('adjust-pan-y');
  const adjustPanYValue = document.getElementById('adjust-pan-y-value');
  const adjustReset = document.getElementById('adjust-reset');
  const adjustResetAll = document.getElementById('adjust-reset-all');
  
  // Shape panel elements
  const shapeOptions = document.getElementById('shape-options');
  const shapeBorderColor = document.getElementById('shape-border-color');
  const shapeBorderWidth = document.getElementById('shape-border-width');
  const shapeBorderWidthValue = document.getElementById('shape-border-width-value');
  
  // Watermark panel elements
  const watermarkText = document.getElementById('watermark-text');
  const watermarkFont = document.getElementById('watermark-font');
  const watermarkColor = document.getElementById('watermark-color');
  const watermarkOpacity = document.getElementById('watermark-opacity');
  const watermarkOpacityValue = document.getElementById('watermark-opacity-value');
  const watermarkSize = document.getElementById('watermark-size');
  const watermarkSizeValue = document.getElementById('watermark-size-value');
  const watermarkDiagonal = document.getElementById('watermark-diagonal');

  // Layout configurations
  const layouts = {
    classic: { name: 'Classic', shots: 4, aspect: '16/9', grid: [4] },
    vintage: { name: 'Vintage', shots: 4, aspect: '3/4', grid: [1, 1, 1, 1] },
    square: { name: 'Square', shots: 4, aspect: '1/1', grid: [2, 2] },
    booth: { name: 'Booth', shots: 4, aspect: '3/4', grid: [1, 1, 1, 1] },
    burst: { name: 'Burst', shots: 4, aspect: '3/4', grid: [1, 1, 1, 1] },
    framed: { name: 'Framed', shots: 4, aspect: '3/4', grid: [1, 1, 1, 1] },
    polaroid: { name: 'Polaroid', shots: 4, aspect: '3/4', grid: [1, 1, 1, 1] },
    cinematic: { name: 'Cinematic', shots: 4, aspect: '16/9', grid: [1, 1, 1, 1] },
    duo: { name: 'Duo', shots: 2, aspect: '1/1', grid: [2] },
    // BopBooth parity layouts
    '6-cut': { name: '6-Cut Grid', shots: 6, aspect: '16/9', grid: [3, 3] },
    '9-cut': { name: '9-Cut Photo Dump', shots: 9, aspect: '16/9', grid: [3, 3, 3] },
    'photo-card': { name: 'Photo Card', shots: 4, aspect: '3/4', grid: [1, 1, 1, 1] },
    'puri-4-cut': { name: 'Puri 4-Cut', shots: 4, aspect: '3/4', grid: [2, 2] },
    diptych: { name: 'Diptych', shots: 2, aspect: '1/1', grid: [1, 1] },
    // Additional BopBooth parity layouts
    '3-cut': { name: '3-Cut Strip', shots: 3, aspect: '3/4', grid: [1, 1, 1] },
    '2-cut': { name: '2-Cut Strip', shots: 2, aspect: '3/4', grid: [1, 1] },
    'story-strip': { name: 'Story Strip', shots: 3, aspect: '16/9', grid: [1, 1, 1] },
    'square-collage': { name: 'Square Collage', shots: 4, aspect: '1/1', grid: [2, 2] },
    '1-large-3-small': { name: '1 Large + 3 Small', shots: 4, aspect: '3/4', grid: [1, 3] },
    '2x2-grid': { name: 'Squad Quad', shots: 4, aspect: '1/1', grid: [2, 2] },
    '4-plus-1': { name: '4+1 Group', shots: 5, aspect: '3/4', grid: [5] },
    'double-polaroid': { name: 'Double Polaroid', shots: 2, aspect: '3/4', grid: [2] },
    'tilted-trio': { name: 'Tilted Trio', shots: 3, aspect: '3/4', grid: [1, 1, 1], tilt: true },
    'solo-polaroid': { name: 'Solo Polaroid', shots: 1, aspect: '3/4', grid: [1] },
    'photo-card-instax': { name: 'Idol Card', shots: 1, aspect: '1/1', grid: [1] },
    'solo-shot': { name: 'Solo Shot', shots: 1, aspect: '1/1', grid: [1] },
    'gif-boomerang': { name: 'GIF Boomerang', shots: 6, aspect: '1/1', grid: [3, 3], animated: true }
  };

  // Seasonal/Event Template Configurations (100+ templates across 14 categories)
  // Each template combines: layout, frame, frameColor, framePattern, filter, cameraStyle, suggestedStickers
  const templateCategories = [
    { id: 'christmas', name: 'Christmas', icon: '🎄', color: '#dc2626', count: 10 },
    { id: 'halloween', name: 'Halloween', icon: '🎃', color: '#ea580c', count: 17 },
    { id: 'wedding', name: 'Wedding', icon: '💒', color: '#ec4899', count: 8 },
    { id: 'birthday', name: 'Birthday', icon: '🎂', color: '#f97316', count: 8 },
    { id: 'korean4cut', name: 'Korean 4-Cut', icon: '🇰🇷', color: '#ec4899', count: 9 },
    { id: 'y2k', name: 'Y2K', icon: '✨', color: '#a855f7', count: 7 },
    { id: 'instagram', name: 'Instagram Story', icon: '📱', color: '#8b5cf6', count: 6 },
    { id: 'polaroid', name: 'Polaroid', icon: '📸', color: '#fbbf24', count: 6 },
    { id: 'vintage', name: 'Vintage', icon: '🎞️', color: '#8b4513', count: 6 },
    { id: 'film', name: 'Film', icon: '🎬', color: '#78716c', count: 6 },
    { id: 'cute', name: 'Cute', icon: '🌸', color: '#f472b6', count: 6 },
    { id: 'pink', name: 'Pink', icon: '💗', color: '#f9a8d4', count: 5 },
    { id: 'bw', name: 'Black & White', icon: '⚫', color: '#374151', count: 5 },
    { id: 'graduation', name: 'Graduation', icon: '🎓', color: '#1d4ed8', count: 5 }
  ];

  const templates = {
    // CHRISTMAS (10 templates)
    'christmas-classic': { id: 'christmas-classic', category: 'christmas', name: 'Classic Christmas', layout: 'classic', frame: 'polaroid', frameColor: 'red', framePattern: 'christmas', filter: 'vintage', cameraStyle: 'vintage', stickers: ['christmas-tree', 'snowflake', 'gift', 'star', 'candy-cane'], description: 'Traditional red Polaroid frames with snowflake pattern' },
    'christmas-cozy': { id: 'christmas-cozy', category: 'christmas', name: 'Cozy Christmas', layout: 'booth', frame: 'vintage', frameColor: 'cream', framePattern: 'christmas', filter: 'warm', cameraStyle: 'vintage', stickers: ['fire', 'hot-chocolate', 'socks', 'snowflake', 'heart'], description: 'Warm cream frames with cozy holiday vibes' },
    'christmas-elegant': { id: 'christmas-elegant', category: 'christmas', name: 'Elegant Christmas', layout: 'framed', frame: 'ornate', frameColor: 'gold', framePattern: 'christmas', filter: 'golden', cameraStyle: 'default', stickers: ['star', 'sparkles', 'crown', 'gift', 'dove'], description: 'Gold ornate frames for elegant holiday photos' },
    'christmas-fun': { id: 'christmas-fun', category: 'christmas', name: 'Fun Christmas', layout: 'square', frame: 'rounded', frameColor: 'red', framePattern: 'christmas', filter: 'vivid', cameraStyle: 'korean-blush', stickers: ['santa', 'rudolph', 'elf', 'gift', 'candy'], description: 'Playful rounded frames with Christmas characters' },
    'christmas-minimal': { id: 'christmas-minimal', category: 'christmas', name: 'Minimal Christmas', layout: 'duo', frame: 'minimal', frameColor: 'white', framePattern: 'christmas', filter: 'cool', cameraStyle: 'korean-clean', stickers: ['snowflake', 'star', 'tree', 'gift', 'bell'], description: 'Clean minimal white frames with subtle Christmas accents' },
    'christmas-vintage': { id: 'christmas-vintage', category: 'christmas', name: 'Vintage Christmas', layout: 'vintage', frame: 'vintage', frameColor: 'cream', framePattern: 'christmas', filter: 'portra-400', cameraStyle: 'vintage', stickers: ['vintage-santa', 'candle', 'wreath', 'star', 'snowflake'], description: 'Retro film look with vintage Christmas charm' },
    'christmas-polaroid': { id: 'christmas-polaroid', category: 'christmas', name: 'Polaroid Christmas', layout: 'polaroid', frame: 'polaroid', frameColor: 'white', framePattern: 'christmas', filter: 'polaroid-faded', cameraStyle: 'polaroid', stickers: ['snowman', 'tree', 'gift', 'star', 'candy-cane'], description: 'Classic Polaroid frames with Christmas pattern' },
    'christmas-cinematic': { id: 'christmas-cinematic', category: 'christmas', name: 'Cinematic Christmas', layout: 'cinematic', frame: 'cinematic', frameColor: 'black', framePattern: 'christmas', filter: 'cinematic-film', cameraStyle: 'default', stickers: ['tree', 'lights', 'snow', 'star', 'gift'], description: 'Widescreen cinematic bars with holiday lights' },
    'christmas-strip': { id: 'christmas-strip', category: 'christmas', name: 'Christmas Strip', layout: 'story-strip', frame: 'film', frameColor: 'red', framePattern: 'christmas', filter: 'vivid', cameraStyle: 'vintage', stickers: ['santa', 'reindeer', 'snowflake', 'gift', 'bell'], description: 'Vertical story strip for Instagram Stories' },
    'christmas-squad': { id: 'christmas-squad', category: 'christmas', name: 'Squad Christmas', layout: '2x2-grid', frame: 'modern', frameColor: 'green', framePattern: 'christmas', filter: 'warm', cameraStyle: 'korean-blush', stickers: ['friends', 'tree', 'gift', 'star', 'party'], description: 'Modern grid perfect for friend group photos' },

    // HALLOWEEN (17 templates)
    'halloween-classic': { id: 'halloween-classic', category: 'halloween', name: 'Classic Halloween', layout: 'classic', frame: 'ornate', frameColor: 'orange', framePattern: 'none', filter: 'vintage', cameraStyle: 'vintage', stickers: ['pumpkin', 'ghost', 'bat', 'witch', 'candy'], description: 'Traditional orange ornate frames' },
    'halloween-spooky': { id: 'halloween-spooky', category: 'halloween', name: 'Spooky Night', layout: 'booth', frame: 'vintage', frameColor: 'black', framePattern: 'none', filter: 'noir', cameraStyle: 'vintage', stickers: ['ghost', 'bat', 'spider', 'skull', 'moon'], description: 'Dark noir frames for spooky vibes' },
    'halloween-cute': { id: 'halloween-cute', category: 'halloween', name: 'Cute Halloween', layout: 'square', frame: 'rounded', frameColor: 'purple', framePattern: 'hearts', filter: 'pastel', cameraStyle: 'korean-blush', stickers: ['ghost', 'pumpkin', 'candy', 'bat', 'witch-hat'], description: 'Adorable pastel purple frames' },
    'halloween-vintage': { id: 'halloween-vintage', category: 'halloween', name: 'Vintage Horror', layout: 'vintage', frame: 'vintage', frameColor: 'cream', framePattern: 'none', filter: 'kodachrome', cameraStyle: 'vintage', stickers: ['vampire', 'witch', 'cauldron', 'bat', 'moon'], description: 'Retro horror movie aesthetic' },
    'halloween-neon': { id: 'halloween-neon', category: 'halloween', name: 'Neon Halloween', layout: '6-cut', frame: 'modern', frameColor: 'purple', framePattern: 'none', filter: 'cyberpunk', cameraStyle: 'cyberpunk', stickers: ['skull', 'pumpkin', 'ghost', 'bat', 'lightning'], description: 'Electric neon cyberpunk Halloween' },
    'halloween-polaroid': { id: 'halloween-polaroid', category: 'halloween', name: 'Polaroid Pumpkin', layout: 'polaroid', frame: 'polaroid', frameColor: 'orange', framePattern: 'none', filter: 'warm', cameraStyle: 'polaroid', stickers: ['pumpkin', 'candy', 'ghost', 'bat', 'witch'], description: 'Pumpkin orange Polaroid frames' },
    'halloween-film': { id: 'halloween-film', category: 'halloween', name: 'Film Horror', layout: 'cinematic', frame: 'film', frameColor: 'black', framePattern: 'none', filter: 'cinematic-film', cameraStyle: 'default', stickers: ['ghost', 'house', 'bat', 'moon', 'fog'], description: 'Cinematic film strip with sprockets' },
    'halloween-korean': { id: 'halloween-korean', category: 'halloween', name: 'K-Cute Halloween', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'pink', framePattern: 'hearts', filter: 'dreamy', cameraStyle: 'korean-blush', stickers: ['ghost', 'pumpkin', 'candy', 'bat', 'heart'], description: 'Korean purikura style cute Halloween' },
    'halloween-story': { id: 'halloween-story', category: 'halloween', name: 'Story Halloween', layout: 'story-strip', frame: 'instagram', frameColor: 'purple', framePattern: 'none', filter: 'vaporwave', cameraStyle: 'default', stickers: ['pumpkin', 'ghost', 'bat', 'witch', 'candy'], description: 'Vertical story format for social media' },
    'halloween-glam': { id: 'halloween-glam', category: 'halloween', name: 'Glam Halloween', layout: 'framed', frame: 'ornate', frameColor: 'gold', framePattern: 'none', filter: 'golden', cameraStyle: 'default', stickers: ['crown', 'pumpkin', 'sparkles', 'bat', 'moon'], description: 'Gold ornate frames for glamorous Halloween' },
    'halloween-minimal': { id: 'halloween-minimal', category: 'halloween', name: 'Minimal Spooky', layout: 'duo', frame: 'minimal', frameColor: 'white', framePattern: 'none', filter: 'bw', cameraStyle: 'korean-clean', stickers: ['bat', 'ghost', 'pumpkin', 'moon', 'star'], description: 'Clean black & white minimal' },
    'halloween-party': { id: 'halloween-party', category: 'halloween', name: 'Party Halloween', layout: '2x2-grid', frame: 'rounded', frameColor: 'orange', framePattern: 'dots', filter: 'vivid', cameraStyle: 'korean-butter', stickers: ['pumpkin', 'ghost', 'bat', 'witch', 'candy'], description: 'Party grid with polka dots' },
    'halloween-witch': { id: 'halloween-witch', category: 'halloween', name: 'Witchy Vibes', layout: '3-cut', frame: 'vintage', frameColor: 'purple', framePattern: 'none', filter: 'twilight', cameraStyle: 'vintage', stickers: ['witch', 'cauldron', 'cat', 'moon', 'stars'], description: 'Witch-themed vintage strip' },
    'halloween-skeleton': { id: 'halloween-skeleton', category: 'halloween', name: 'Skeleton Crew', layout: 'square-collage', frame: 'film', frameColor: 'black', framePattern: 'none', filter: 'cctv', cameraStyle: 'default', stickers: ['skull', 'bone', 'ghost', 'pumpkin', 'cobweb'], description: 'CCTV security cam aesthetic' },
    'halloween-candy': { id: 'halloween-candy', category: 'halloween', name: 'Candy Corn', layout: '1-large-3-small', frame: 'rounded', frameColor: 'orange', framePattern: 'none', filter: 'warm', cameraStyle: 'korean-blush', stickers: ['candy', 'pumpkin', 'ghost', 'bat', 'corn'], description: 'Candy corn color theme' },
    'halloween-mystery': { id: 'halloween-mystery', category: 'halloween', name: 'Mystery Night', layout: 'double-polaroid', frame: 'polaroid', frameColor: 'cream', framePattern: 'none', filter: 'fade', cameraStyle: 'polaroid', stickers: ['ghost', 'house', 'moon', 'bat', 'key'], description: 'Mysterious faded Polaroid' },
    'halloween-kids': { id: 'halloween-kids', category: 'halloween', name: 'Kids Halloween', layout: '9-cut', frame: 'rounded', frameColor: 'orange', framePattern: 'christmas', filter: 'bright', cameraStyle: 'korean-butter', stickers: ['pumpkin', 'ghost', 'candy', 'witch', 'bat'], description: 'Bright fun 9-cut for kids parties' },

    // WEDDING (8 templates)
    'wedding-classic': { id: 'wedding-classic', category: 'wedding', name: 'Classic Wedding', layout: 'classic', frame: 'ornate', frameColor: 'gold', framePattern: 'floral', filter: 'soft-matte', cameraStyle: 'default', stickers: ['ring', 'heart', 'dove', 'flowers', 'champagne'], description: 'Elegant gold ornate with floral pattern' },
    'wedding-romantic': { id: 'wedding-romantic', category: 'wedding', name: 'Romantic Wedding', layout: 'polaroid', frame: 'polaroid', frameColor: 'white', framePattern: 'floral', filter: 'pastel', cameraStyle: 'polaroid', stickers: ['heart', 'rose', 'dove', 'ring', 'love'], description: 'Soft romantic Polaroid frames' },
    'wedding-modern': { id: 'wedding-modern', category: 'wedding', name: 'Modern Wedding', layout: 'framed', frame: 'modern', frameColor: 'white', framePattern: 'floral', filter: 'bright', cameraStyle: 'korean-clean', stickers: ['ring', 'heart', 'glass', 'cake', 'flowers'], description: 'Clean modern white frames' },
    'wedding-vintage': { id: 'wedding-vintage', category: 'wedding', name: 'Vintage Wedding', layout: 'vintage', frame: 'vintage', frameColor: 'cream', framePattern: 'floral', filter: 'portra-400', cameraStyle: 'vintage', stickers: ['lace', 'pearls', 'rose', 'heart', 'dove'], description: 'Timeless vintage film look' },
    'wedding-boho': { id: 'wedding-boho', category: 'wedding', name: 'Boho Wedding', layout: 'square', frame: 'rounded', frameColor: 'blush', framePattern: 'floral', filter: 'dreamy', cameraStyle: 'korean-blush', stickers: ['flower', 'feather', 'heart', 'ring', 'sun'], description: 'Bohemian blush pink frames' },
    'wedding-black-tie': { id: 'wedding-black-tie', category: 'wedding', name: 'Black Tie', layout: 'cinematic', frame: 'cinematic', frameColor: 'black', framePattern: 'none', filter: 'noir-enhanced', cameraStyle: 'default', stickers: ['bowtie', 'glass', 'heart', 'ring', 'star'], description: 'Sophisticated cinematic black tie' },
    'wedding-garden': { id: 'wedding-garden', category: 'wedding', name: 'Garden Wedding', layout: '2x2-grid', frame: 'rounded', frameColor: 'green', framePattern: 'floral', filter: 'warm', cameraStyle: 'vintage', stickers: ['flower', 'leaf', 'heart', 'bird', 'sun'], description: 'Fresh garden green frames' },
    'wedding-destination': { id: 'wedding-destination', category: 'wedding', name: 'Destination Wedding', layout: 'story-strip', frame: 'instagram', frameColor: 'sky', framePattern: 'floral', filter: 'sun-kissed', cameraStyle: 'default', stickers: ['plane', 'palm', 'heart', 'ring', 'glass'], description: 'Destination wedding story strip' },

    // BIRTHDAY (8 templates)
    'birthday-classic': { id: 'birthday-classic', category: 'birthday', name: 'Classic Birthday', layout: 'classic', frame: 'ornate', frameColor: 'gold', framePattern: 'dots', filter: 'vivid', cameraStyle: 'default', stickers: ['cake', 'balloon', 'gift', 'confetti', 'crown'], description: 'Celebratory gold frames with confetti' },
    'birthday-fun': { id: 'birthday-fun', category: 'birthday', name: 'Fun Birthday', layout: 'square', frame: 'rounded', frameColor: 'pink', framePattern: 'dots', filter: 'pastel', cameraStyle: 'korean-blush', stickers: ['cake', 'balloon', 'gift', 'party', 'crown'], description: 'Playful pink rounded frames' },
    'birthday-kids': { id: 'birthday-kids', category: 'birthday', name: 'Kids Birthday', layout: 'booth', frame: 'rounded', frameColor: 'blue', framePattern: 'dots', filter: 'bright', cameraStyle: 'korean-sky', stickers: ['cake', 'balloon', 'gift', 'candy', 'party'], description: 'Bright blue for kids parties' },
    'birthday-milestone': { id: 'birthday-milestone', category: 'birthday', name: 'Milestone Birthday', layout: 'framed', frame: 'ornate', frameColor: 'silver', framePattern: 'dots', filter: 'golden', cameraStyle: 'default', stickers: ['cake', 'number', 'crown', 'star', 'gift'], description: 'Elegant silver for milestone years' },
    'birthday-surprise': { id: 'birthday-surprise', category: 'birthday', name: 'Surprise Party', layout: 'story-strip', frame: 'instagram', frameColor: 'purple', framePattern: 'dots', filter: 'vaporwave', cameraStyle: 'default', stickers: ['gift', 'cake', 'balloon', 'confetti', 'surprise'], description: 'Surprise party story format' },
    'birthday-adult': { id: 'birthday-adult', category: 'birthday', name: 'Adult Birthday', layout: 'cinematic', frame: 'cinematic', frameColor: 'black', framePattern: 'none', filter: 'dramatic', cameraStyle: 'default', stickers: ['wine', 'cake', 'glass', 'star', 'fire'], description: 'Sophisticated cinematic for adults' },
    'birthday-photo-dump': { id: 'birthday-photo-dump', category: 'birthday', name: 'Birthday Photo Dump', layout: '9-cut', frame: 'film', frameColor: 'cream', framePattern: 'none', filter: 'disposable', cameraStyle: 'vintage', stickers: ['cake', 'balloon', 'gift', 'friends', 'candle'], description: 'Disposable camera photo dump style' },
    'birthday-pet': { id: 'birthday-pet', category: 'birthday', name: 'Pet Birthday', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'orange', framePattern: 'hearts', filter: 'warm', cameraStyle: 'korean-blush', stickers: ['cake', 'bone', 'paw', 'heart', 'gift'], description: 'Adorable pet birthday purikura' },

    // KOREAN 4-CUT (9 templates)
    'korean-classic': { id: 'korean-classic', category: 'korean4cut', name: 'Classic 4-Cut', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'white', framePattern: 'none', filter: 'soft-skin', cameraStyle: 'korean-clean', stickers: ['heart', 'star', 'sparkles', 'peace', 'kiss'], description: 'Clean white Korean purikura style' },
    'korean-blush': { id: 'korean-blush', category: 'korean4cut', name: 'Blush Hearts', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'blush', framePattern: 'hearts', filter: 'rose', cameraStyle: 'korean-blush', stickers: ['heart', 'flower', 'sparkles', 'ribbon', 'kiss'], description: 'Soft pink with heart pattern' },
    'korean-sky': { id: 'korean-sky', category: 'korean4cut', name: 'Sky Sparkle', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'sky', framePattern: 'dots', filter: 'dreamy', cameraStyle: 'korean-sky', stickers: ['star', 'cloud', 'sparkles', 'moon', 'wing'], description: 'Dreamy sky blue with sparkles' },
    'korean-midnight': { id: 'korean-midnight', category: 'korean4cut', name: 'Midnight Stars', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'black', framePattern: 'dots', filter: 'cool-tone', cameraStyle: 'korean-midnight', stickers: ['star', 'moon', 'sparkles', 'wing', 'gem'], description: 'Dark midnight with star pattern' },
    'korean-butter': { id: 'korean-butter', category: 'korean4cut', name: 'Butter Doodles', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'cream', framePattern: 'everyday', filter: 'warm', cameraStyle: 'korean-butter', stickers: ['butter', 'toast', 'heart', 'star', 'smile'], description: 'Cute butter doodle theme' },
    'korean-aesthetic': { id: 'korean-aesthetic', category: 'korean4cut', name: 'Aesthetic Beige', layout: 'puri-4-cut', frame: 'minimal', frameColor: 'cream', framePattern: 'gingham', filter: 'soft-matte', cameraStyle: 'korean-clean', stickers: ['flower', 'leaf', 'book', 'coffee', 'heart'], description: 'Minimal beige aesthetic' },
    'korean-couple': { id: 'korean-couple', category: 'korean4cut', name: 'Couple 4-Cut', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'pink', framePattern: 'hearts', filter: 'rose', cameraStyle: 'korean-blush', stickers: ['couple', 'heart', 'ring', 'kiss', 'love'], description: 'Romantic couple purikura' },
    'korean-friends': { id: 'korean-friends', category: 'korean4cut', name: 'Friends 4-Cut', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'yellow', framePattern: 'dots', filter: 'vivid', cameraStyle: 'korean-butter', stickers: ['peace', 'heart', 'star', 'sparkles', 'laugh'], description: 'Fun yellow for friend groups' },
    'korean-idol': { id: 'korean-idol', category: 'korean4cut', name: 'Idol Card', layout: 'photo-card-instax', frame: 'instagram', frameColor: 'white', framePattern: 'none', filter: 'bright', cameraStyle: 'korean-clean', stickers: ['star', 'mic', 'heart', 'crown', 'sparkles'], description: 'K-pop idol photo card style' },

    // Y2K (7 templates)
    'y2k-classic': { id: 'y2k-classic', category: 'y2k', name: 'Y2K Classic', layout: 'square', frame: 'rounded', frameColor: 'silver', framePattern: 'none', filter: 'y2k', cameraStyle: 'default', stickers: ['star', 'butterfly', 'heart', 'phone', 'sparkles'], description: 'Classic Y2K silver chrome' },
    'y2k-pink': { id: 'y2k-pink', category: 'y2k', name: 'Y2K Pink', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'pink', framePattern: 'hearts', filter: 'y2k-chrome', cameraStyle: 'korean-blush', stickers: ['butterfly', 'heart', 'flower', 'star', 'lipstick'], description: 'Hot pink Y2K aesthetic' },
    'y2k-cyber': { id: 'y2k-cyber', category: 'y2k', name: 'Cyber Y2K', layout: '6-cut', frame: 'modern', frameColor: 'cyan', framePattern: 'none', filter: 'cyberpunk', cameraStyle: 'cyberpunk', stickers: ['robot', 'alien', 'phone', 'wifi', 'battery'], description: 'Futuristic cyber aesthetic' },
    'y2k-vhs': { id: 'y2k-vhs', category: 'y2k', name: 'VHS Glitch', layout: 'cinematic', frame: 'film', frameColor: 'black', framePattern: 'none', filter: 'vhs', cameraStyle: 'default', stickers: ['tv', 'vhs', 'glitch', 'static', 'play'], description: 'Retro VHS tape aesthetic' },
    'y2k-web': { id: 'y2k-web', category: 'y2k', name: 'Old Web', layout: '9-cut', frame: 'rounded', frameColor: 'blue', framePattern: 'none', filter: 'vaporwave', cameraStyle: 'default', stickers: ['browser', 'cursor', 'email', 'chat', 'pixel'], description: 'Early 2000s web aesthetic' },
    'y2k-bratz': { id: 'y2k-bratz', category: 'y2k', name: 'Bratz Doll', layout: 'photo-card-instax', frame: 'instagram', frameColor: 'pink', framePattern: 'hearts', filter: 'vivid', cameraStyle: 'korean-blush', stickers: ['lips', 'star', 'heart', 'crown', 'butterfly'], description: 'Bratz doll magazine style' },
    'y2k-myspace': { id: 'y2k-myspace', category: 'y2k', name: 'MySpace Profile', layout: '1-large-3-small', frame: 'ornate', frameColor: 'black', framePattern: 'none', filter: 'y2k', cameraStyle: 'default', stickers: ['music', 'heart', 'comment', 'friend', 'glitter'], description: 'MySpace profile layout' },

    // INSTAGRAM STORY (6 templates)
    'ig-story-classic': { id: 'ig-story-classic', category: 'instagram', name: 'Classic Story', layout: 'story-strip', frame: 'instagram', frameColor: 'white', framePattern: 'none', filter: 'bright', cameraStyle: 'default', stickers: ['heart', 'sparkles', 'star', 'music', 'location'], description: 'Clean white Instagram story' },
    'ig-story-aesthetic': { id: 'ig-story-aesthetic', category: 'instagram', name: 'Aesthetic Story', layout: 'story-strip', frame: 'minimal', frameColor: 'cream', framePattern: 'gingham', filter: 'pastel', cameraStyle: 'korean-clean', stickers: ['flower', 'coffee', 'book', 'sun', 'leaf'], description: 'Minimal aesthetic story' },
    'ig-story-bold': { id: 'ig-story-bold', category: 'instagram', name: 'Bold Story', layout: 'story-strip', frame: 'modern', frameColor: 'black', framePattern: 'none', filter: 'vivid', cameraStyle: 'default', stickers: ['fire', 'star', 'heart', 'crown', 'lightning'], description: 'Bold black frames' },
    'ig-story-polaroid': { id: 'ig-story-polaroid', category: 'instagram', name: 'Polaroid Story', layout: 'story-strip', frame: 'polaroid', frameColor: 'white', framePattern: 'none', filter: 'polaroid-faded', cameraStyle: 'polaroid', stickers: ['camera', 'heart', 'sparkles', 'star', 'location'], description: 'Polaroid-style story' },
    'ig-story-gradient': { id: 'ig-story-gradient', category: 'instagram', name: 'Gradient Story', layout: 'story-strip', frame: 'instagram', frameColor: 'purple', framePattern: 'none', filter: 'vaporwave', cameraStyle: 'default', stickers: ['sparkles', 'star', 'heart', 'music', 'mood'], description: 'Vaporwave gradient story' },
    'ig-story-photo-dump': { id: 'ig-story-photo-dump', category: 'instagram', name: 'Photo Dump Story', layout: 'story-strip', frame: 'film', frameColor: 'cream', framePattern: 'none', filter: 'disposable', cameraStyle: 'vintage', stickers: ['camera', 'film', 'heart', 'star', 'date'], description: 'Disposable camera photo dump' },

    // POLAROID (6 templates)
    'polaroid-classic': { id: 'polaroid-classic', category: 'polaroid', name: 'Classic Polaroid', layout: 'polaroid', frame: 'polaroid', frameColor: 'white', framePattern: 'none', filter: 'polaroid-faded', cameraStyle: 'polaroid', stickers: ['camera', 'heart', 'star', 'date', 'location'], description: 'Authentic Polaroid look' },
    'polaroid-color': { id: 'polaroid-color', category: 'polaroid', name: 'Color Polaroid', layout: 'polaroid', frame: 'polaroid', frameColor: 'white', framePattern: 'none', filter: 'portra-400', cameraStyle: 'polaroid', stickers: ['camera', 'flower', 'sun', 'heart', 'sparkles'], description: 'Vibrant color Polaroid' },
    'polaroid-bw': { id: 'polaroid-bw', category: 'polaroid', name: 'B&W Polaroid', layout: 'polaroid', frame: 'polaroid', frameColor: 'white', framePattern: 'none', filter: 'bw', cameraStyle: 'polaroid', stickers: ['camera', 'heart', 'star', 'moon', 'cloud'], description: 'Classic B&W Polaroid' },
    'polaroid-vintage': { id: 'polaroid-vintage', category: 'polaroid', name: 'Vintage Polaroid', layout: 'polaroid', frame: 'polaroid', frameColor: 'cream', framePattern: 'none', filter: 'expired', cameraStyle: 'polaroid', stickers: ['camera', 'heart', 'flower', 'date', 'memory'], description: 'Expired film Polaroid' },
    'polaroid-duo': { id: 'polaroid-duo', category: 'polaroid', name: 'Double Polaroid', layout: 'double-polaroid', frame: 'polaroid', frameColor: 'white', framePattern: 'none', filter: 'portra-400', cameraStyle: 'polaroid', stickers: ['camera', 'heart', 'star', 'friend', 'date'], description: 'Two Polaroids side by side' },
    'polaroid-squad': { id: 'polaroid-squad', category: 'polaroid', name: 'Polaroid Squad', layout: '2x2-grid', frame: 'polaroid', frameColor: 'white', framePattern: 'none', filter: 'polaroid-faded', cameraStyle: 'polaroid', stickers: ['camera', 'friends', 'heart', 'star', 'party'], description: 'Four Polaroids for groups' },

    // VINTAGE (6 templates)
    'vintage-70s': { id: 'vintage-70s', category: 'vintage', name: '70s Vintage', layout: 'vintage', frame: 'vintage', frameColor: 'cream', framePattern: 'none', filter: 'portra-400', cameraStyle: 'vintage', stickers: ['flower', 'peace', 'sun', 'heart', 'star'], description: '70s film aesthetic' },
    'vintage-80s': { id: 'vintage-80s', category: 'vintage', name: '80s Vintage', layout: 'square', frame: 'rounded', frameColor: 'pink', framePattern: 'none', filter: 'vhs', cameraStyle: 'vintage', stickers: ['tv', 'cassette', 'neon', 'heart', 'star'], description: '80s neon VHS vibe' },
    'vintage-90s': { id: 'vintage-90s', category: 'vintage', name: '90s Vintage', layout: 'booth', frame: 'film', frameColor: 'black', framePattern: 'none', filter: 'kodachrome', cameraStyle: 'vintage', stickers: ['camera', 'film', 'heart', 'star', 'peace'], description: '90s disposable camera' },
    'vintage-film': { id: 'vintage-film', category: 'vintage', name: 'Film Strip', layout: 'cinematic', frame: 'film', frameColor: 'black', framePattern: 'none', filter: 'cinematic-film', cameraStyle: 'default', stickers: ['film', 'camera', 'clapboard', 'star', 'director'], description: 'Cinematic film strip' },
    'vintage-instant': { id: 'vintage-instant', category: 'vintage', name: 'Instant Camera', layout: 'solo-polaroid', frame: 'polaroid', frameColor: 'white', framePattern: 'none', filter: 'lomo', cameraStyle: 'polaroid', stickers: ['camera', 'flash', 'heart', 'star', 'print'], description: 'Instant camera single shot' },
    'vintage-noir': { id: 'vintage-noir', category: 'vintage', name: 'Noir Vintage', layout: 'classic', frame: 'ornate', frameColor: 'black', framePattern: 'none', filter: 'noir-enhanced', cameraStyle: 'default', stickers: ['hat', 'smoke', 'glass', 'shadow', 'mystery'], description: 'Film noir aesthetic' },

    // FILM (6 templates)
    'film-portra': { id: 'film-portra', category: 'film', name: 'Portra 400', layout: 'classic', frame: 'film', frameColor: 'white', framePattern: 'none', filter: 'portra-400', cameraStyle: 'vintage', stickers: ['film', 'camera', 'sun', 'heart', 'grain'], description: 'Kodak Portra 400 look' },
    'film-velvia': { id: 'film-velvia', category: 'film', name: 'Velvia 50', layout: 'square', frame: 'film', frameColor: 'white', framePattern: 'none', filter: 'velvia-50', cameraStyle: 'vintage', stickers: ['film', 'nature', 'sun', 'flower', 'landscape'], description: 'Fuji Velvia 50 saturation' },
    'film-kodachrome': { id: 'film-kodachrome', category: 'film', name: 'Kodachrome', layout: 'vintage', frame: 'film', frameColor: 'white', framePattern: 'none', filter: 'kodachrome', cameraStyle: 'vintage', stickers: ['film', 'camera', 'slide', 'projector', 'memory'], description: 'Legendary Kodachrome' },
    'film-lomo': { id: 'film-lomo', category: 'film', name: 'Lomography', layout: 'booth', frame: 'film', frameColor: 'black', framePattern: 'none', filter: 'lomo', cameraStyle: 'vintage', stickers: ['lomo', 'camera', 'tunnel', 'vignette', 'heart'], description: 'Lomographic tunnel vision' },
    'film-cinestill': { id: 'film-cinestill', category: 'film', name: 'Cinestill 800T', layout: 'cinematic', frame: 'film', frameColor: 'black', framePattern: 'none', filter: 'cinematic-film', cameraStyle: 'default', stickers: ['film', 'night', 'neon', 'cinema', 'halation'], description: 'Cinestill tungsten film' },
    'film-expired': { id: 'film-expired', category: 'film', name: 'Expired Film', layout: 'story-strip', frame: 'film', frameColor: 'cream', framePattern: 'none', filter: 'expired', cameraStyle: 'vintage', stickers: ['film', 'time', 'memory', 'fade', 'grain'], description: 'Beautiful expired film' },

    // CUTE (6 templates)
    'cute-pastel': { id: 'cute-pastel', category: 'cute', name: 'Pastel Dreams', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'blush', framePattern: 'hearts', filter: 'pastel-dream', cameraStyle: 'korean-blush', stickers: ['heart', 'flower', 'star', 'cloud', 'rainbow'], description: 'Soft pastel aesthetic' },
    'cute-sanrio': { id: 'cute-sanrio', category: 'cute', name: 'Sanrio Style', layout: 'square', frame: 'rounded', frameColor: 'pink', framePattern: 'hearts', filter: 'dreamy', cameraStyle: 'korean-blush', stickers: ['hello-kitty', 'heart', 'star', 'flower', 'ribbon'], description: 'Cute Sanrio-inspired' },
    'cute-animal': { id: 'cute-animal', category: 'cute', name: 'Animal Friends', layout: 'booth', frame: 'rounded', frameColor: 'cream', framePattern: 'dots', filter: 'warm', cameraStyle: 'korean-butter', stickers: ['cat', 'dog', 'bunny', 'bear', 'paw'], description: 'Adorable animal theme' },
    'cute-food': { id: 'cute-food', category: 'cute', name: 'Cute Food', layout: '2x2-grid', frame: 'rounded', frameColor: 'yellow', framePattern: 'dots', filter: 'bright', cameraStyle: 'korean-butter', stickers: ['icecream', 'donut', 'cake', 'cookie', 'candy'], description: 'Sweet food theme' },
    'cute-space': { id: 'cute-space', category: 'cute', name: 'Space Cute', layout: 'story-strip', frame: 'rounded', frameColor: 'sky', framePattern: 'dots', filter: 'cool-tone', cameraStyle: 'korean-sky', stickers: ['rocket', 'star', 'planet', 'alien', 'astronaut'], description: 'Cute space theme' },
    'cute-magic': { id: 'cute-magic', category: 'cute', name: 'Magic Sparkle', layout: 'polaroid', frame: 'polaroid', frameColor: 'white', framePattern: 'hearts', filter: 'rose', cameraStyle: 'polaroid', stickers: ['wand', 'star', 'sparkles', 'heart', 'magic'], description: 'Magical sparkle theme' },

    // PINK (5 templates)
    'pink-barbie': { id: 'pink-barbie', category: 'pink', name: 'Barbie Pink', layout: 'square', frame: 'rounded', frameColor: 'pink', framePattern: 'hearts', filter: 'vivid', cameraStyle: 'korean-blush', stickers: ['heart', 'star', 'crown', 'sparkles', 'lipstick'], description: 'Hot pink Barbie aesthetic' },
    'pink-soft': { id: 'pink-soft', category: 'pink', name: 'Soft Pink', layout: 'puri-4-cut', frame: 'rounded', frameColor: 'blush', framePattern: 'hearts', filter: 'rose', cameraStyle: 'korean-blush', stickers: ['heart', 'flower', 'ribbon', 'star', 'kiss'], description: 'Soft blush pink' },
    'pink-y2k': { id: 'pink-y2k', category: 'pink', name: 'Y2K Pink', layout: '6-cut', frame: 'modern', frameColor: 'pink', framePattern: 'none', filter: 'y2k-chrome', cameraStyle: 'korean-blush', stickers: ['butterfly', 'heart', 'star', 'phone', 'sparkles'], description: 'Y2K pink chrome' },
    'pink-valentine': { id: 'pink-valentine', category: 'pink', name: 'Valentine Pink', layout: 'double-polaroid', frame: 'polaroid', frameColor: 'pink', framePattern: 'hearts', filter: 'warm-glow', cameraStyle: 'polaroid', stickers: ['heart', 'rose', 'kiss', 'love', 'ring'], description: 'Romantic Valentine' },
    'pink-aesthetic': { id: 'pink-aesthetic', category: 'pink', name: 'Pink Aesthetic', layout: 'story-strip', frame: 'instagram', frameColor: 'pink', framePattern: 'gingham', filter: 'pastel-vibrant', cameraStyle: 'korean-blush', stickers: ['heart', 'flower', 'coffee', 'book', 'sun'], description: 'Pink minimal aesthetic' },

    // BLACK & WHITE (5 templates)
    'bw-classic': { id: 'bw-classic', category: 'bw', name: 'Classic B&W', layout: 'classic', frame: 'classic', frameColor: 'white', framePattern: 'none', filter: 'bw', cameraStyle: 'default', stickers: ['heart', 'star', 'sparkles', 'music', 'date'], description: 'Timeless black & white' },
    'bw-noir': { id: 'bw-noir', category: 'bw', name: 'Noir', layout: 'cinematic', frame: 'cinematic', frameColor: 'black', framePattern: 'none', filter: 'noir-enhanced', cameraStyle: 'default', stickers: ['shadow', 'light', 'smoke', 'hat', 'mystery'], description: 'Film noir dramatic' },
    'bw-film': { id: 'bw-film', category: 'bw', name: 'B&W Film', layout: 'vintage', frame: 'film', frameColor: 'white', framePattern: 'none', filter: 'bw-enhanced', cameraStyle: 'vintage', stickers: ['film', 'camera', 'grain', 'texture', 'contrast'], description: 'Authentic B&W film' },
    'bw-minimal': { id: 'bw-minimal', category: 'bw', name: 'Minimal B&W', layout: 'duo', frame: 'minimal', frameColor: 'white', framePattern: 'none', filter: 'soft-mono', cameraStyle: 'korean-clean', stickers: ['line', 'shape', 'space', 'light', 'shadow'], description: 'Minimalist monochrome' },
    'bw-high-contrast': { id: 'bw-high-contrast', category: 'bw', name: 'High Contrast', layout: 'square', frame: 'modern', frameColor: 'black', framePattern: 'none', filter: 'drama', cameraStyle: 'default', stickers: ['bold', 'contrast', 'light', 'dark', 'edge'], description: 'High contrast dramatic' },

    // GRADUATION (5 templates)
    'grad-classic': { id: 'grad-classic', category: 'graduation', name: 'Classic Grad', layout: 'classic', frame: 'ornate', frameColor: 'gold', framePattern: 'none', filter: 'golden', cameraStyle: 'default', stickers: ['cap', 'diploma', 'star', 'year', 'tassel'], description: 'Classic gold graduation' },
    'grad-fun': { id: 'grad-fun', category: 'graduation', name: 'Fun Grad', layout: 'square', frame: 'rounded', frameColor: 'blue', framePattern: 'dots', filter: 'bright', cameraStyle: 'korean-sky', stickers: ['cap', 'glasses', 'diploma', 'star', 'confetti'], description: 'Playful blue graduation' },
    'grad-vintage': { id: 'grad-vintage', category: 'graduation', name: 'Vintage Grad', layout: 'vintage', frame: 'vintage', frameColor: 'cream', framePattern: 'none', filter: 'portra-400', cameraStyle: 'vintage', stickers: ['cap', 'diploma', 'flower', 'year', 'memory'], description: 'Vintage film graduation' },
    'grad-polaroid': { id: 'grad-polaroid', category: 'graduation', name: 'Polaroid Grad', layout: 'polaroid', frame: 'polaroid', frameColor: 'white', framePattern: 'none', filter: 'polaroid-faded', cameraStyle: 'polaroid', stickers: ['cap', 'diploma', 'tassel', 'year', 'smile'], description: 'Polaroid graduation memory' },
    'grad-story': { id: 'grad-story', category: 'graduation', name: 'Grad Story', layout: 'story-strip', frame: 'instagram', frameColor: 'gold', framePattern: 'none', filter: 'sun-kissed', cameraStyle: 'default', stickers: ['cap', 'diploma', 'star', 'year', 'future'], description: 'Instagram story graduation' }
  };

  // Frame configurations
  const frames = {
    classic: { name: 'Classic', border: 10, radius: 0, style: 'solid' },
    vintage: { name: 'Vintage', border: 12, radius: 4, style: 'dashed' },
    modern: { name: 'Modern', border: 3, radius: 16, style: 'solid' },
    polaroid: { name: 'Polaroid', border: 16, radius: 4, style: 'solid', bottom: 40 },
    cinematic: { name: 'Cinematic', border: 0, radius: 0, style: 'bars' },
    ornate: { name: 'Ornate', border: 20, radius: 8, style: 'double' },
    minimal: { name: 'Minimal', border: 1, radius: 0, style: 'solid' },
    rounded: { name: 'Rounded', border: 6, radius: 36, style: 'rounded' },
    film: { name: 'Film', border: 10, radius: 2, style: 'sprockets' },
    instagram: { name: 'Instagram', border: 12, radius: 16, style: 'solid' },
    none: { name: 'None', border: 0, radius: 0, style: 'none' }
  };

  // Frame colors
  const frameColors = {
    classic: '#ffffff',
    white: '#ffffff',
    black: '#1a1a1a',
    cyan: '#06b6d4',
    pink: '#ec4899',
    gold: '#fbbf24',
    silver: '#94a3b8',
    red: '#ef4444',
    blue: '#3b82f6',
    green: '#22c55e',
    purple: '#a855f7',
    orange: '#f97316',
    cream: '#f7f0e4',
    blush: '#f6dfe6',
    sky: '#dfeaf6'
  };

  // Camera border styles
  const cameraStyles = {
    default: { name: 'Default', icon: '📷', class: '' },
    cyberpunk: { name: 'Cyberpunk', icon: '🔵', class: 'camera-border-cyberpunk' },
    vintage: { name: 'Vintage Film', icon: '🎞️', class: 'camera-border-vintage' },
    'korean-clean': { name: 'Clean White', icon: '⬜', class: 'camera-border-korean-clean' },
    'korean-blush': { name: 'Blush Hearts', icon: '💗', class: 'camera-border-korean-blush' },
    'korean-butter': { name: 'Butter Doodles', icon: '🧈', class: 'camera-border-korean-butter' },
    'korean-sky': { name: 'Sky Sparkle', icon: '✨', class: 'camera-border-korean-sky' },
    'korean-midnight': { name: 'Midnight Stars', icon: '⭐', class: 'camera-border-korean-midnight' },
    polaroid: { name: 'Polaroid', icon: '📸', class: 'camera-border-polaroid' },
    glass: { name: 'Glassmorphism', icon: '🧊', class: 'camera-border-glass' }
  };

  // Filter configurations
  const filters = {
    none: { name: 'None', css: 'none' },
    vintage: { name: 'Vintage', css: 'sepia(0.6) contrast(1.1) brightness(0.95)' },
    bw: { name: 'B&W', css: 'grayscale(1) contrast(1.15)' },
    cool: { name: 'Cool', css: 'hue-rotate(180deg) saturate(0.8)' },
    warm: { name: 'Warm', css: 'sepia(0.3) saturate(1.2) brightness(1.05)' },
    vivid: { name: 'Vivid', css: 'saturate(1.5) contrast(1.1)' },
    dramatic: { name: 'Dramatic', css: 'contrast(1.3) brightness(0.9) saturate(1.2)' },
    fade: { name: 'Fade', css: 'contrast(0.8) brightness(1.1) saturate(0.7)' },
    noir: { name: 'Noir', css: 'grayscale(1) contrast(1.4) brightness(0.8)' },
    retro: { name: 'Retro', css: 'sepia(0.4) contrast(0.9) saturate(1.1) hue-rotate(-10deg)' },
    cyberpunk: { name: 'Cyberpunk', css: 'hue-rotate(90deg) saturate(1.5) contrast(1.2)' },
    pastel: { name: 'Pastel', css: 'saturate(0.6) brightness(1.15) contrast(0.9)' },
    golden: { name: 'Golden Hour', css: 'sepia(0.35) saturate(1.3) brightness(1.05) hue-rotate(-10deg)' },
    film: { name: 'Film', css: 'contrast(1.1) saturate(0.9) sepia(0.15) brightness(1.03)' },
    vhs: { name: 'VHS', css: 'contrast(1.2) saturate(1.4) hue-rotate(-8deg)' },
    y2k: { name: 'Y2K Chrome', css: 'saturate(1.6) contrast(1.25) brightness(1.1) hue-rotate(5deg)' },
    thermal: { name: 'Thermal', css: 'invert(1) hue-rotate(180deg) saturate(3) contrast(1.2)' },
    nightvision: { name: 'Night Vision', css: 'grayscale(1) brightness(1.3) contrast(1.5) sepia(0.9) hue-rotate(60deg)' },
    glitch: { name: 'Glitch', css: 'hue-rotate(45deg) saturate(2) contrast(1.3)' },
    cctv: { name: 'CCTV', css: 'grayscale(1) contrast(1.5) brightness(1.1) sepia(0.2)' },
    // RollBooth parity filters
    'portra-400': { name: 'Portra 400', css: 'sepia(0.2) saturate(1.1) contrast(1.05) brightness(1.02)' },
    'velvia-50': { name: 'Velvia 50', css: 'saturate(1.7) contrast(1.2) brightness(0.98)' },
    'kodachrome': { name: 'Kodachrome', css: 'sepia(0.25) saturate(1.4) contrast(1.15)' },
    'lomo': { name: 'Lomo', css: 'contrast(1.4) saturate(1.3) brightness(0.9)' },
    'soft-matte': { name: 'Soft Matte', css: 'contrast(0.85) brightness(1.05) saturate(0.85)' },
    'ccd-200': { name: 'CCD 2000s', css: 'contrast(1.2) brightness(1.05) saturate(1.1) sepia(0.1)' },
    'dv-cam': { name: 'DV Cam', css: 'contrast(1.25) saturate(1.2) hue-rotate(-5deg)' },
    'sunset-duo': { name: 'Sunset Duo', css: 'sepia(0.7) hue-rotate(330deg) saturate(1.8)' },
    'polaroid-faded': { name: 'Polaroid Faded', css: 'sepia(0.4) brightness(1.1) contrast(0.9) saturate(0.9)' },
    'halftone': { name: 'Halftone', css: 'contrast(1.8) grayscale(1)' },
    'grain-teal': { name: 'Grain Teal', css: 'hue-rotate(160deg) saturate(1.2) contrast(1.1)' },
    'grain-pink': { name: 'Grain Pink', css: 'hue-rotate(300deg) saturate(1.3) contrast(1.05)' },
    'prism': { name: 'Prism', css: 'hue-rotate(40deg) saturate(1.5) brightness(1.05)' },
    'vaporwave': { name: 'Vapor', css: 'hue-rotate(280deg) saturate(1.4) contrast(1.1)' },
    'bright': { name: 'Bright', css: 'brightness(1.2) saturate(1.1)' },
    'warm-glow': { name: 'Warm Glow', css: 'sepia(0.3) brightness(1.1) saturate(1.2)' },
    'cool-tone': { name: 'Cool Tone', css: 'hue-rotate(190deg) saturate(0.9) brightness(1.05)' },
    'soft-skin': { name: 'Soft Skin', css: 'brightness(1.1) contrast(0.9) saturate(0.95)' },
    'rose': { name: 'Rosé', css: 'sepia(0.2) hue-rotate(320deg) saturate(1.2) brightness(1.05)' },
    'pastel-dream': { name: 'Pastel Dream', css: 'brightness(1.15) saturate(0.7) contrast(0.9)' },
    'dark-room': { name: 'Dark Room', css: 'contrast(1.4) brightness(0.85) sepia(0.1)' },
    'soft-mono': { name: 'Soft Mono', css: 'grayscale(1) contrast(0.9) brightness(1.1)' },
    'sun-kissed': { name: 'Sun Kissed', css: 'sepia(0.35) saturate(1.3) brightness(1.08)' },
    'autumn': { name: 'Autumn', css: 'sepia(0.5) saturate(1.2) hue-rotate(-20deg)' },
    'cinematic-film': { name: 'Cinematic', css: 'contrast(1.2) saturate(0.9) brightness(0.95) sepia(0.2)' },
    // BopBooth parity filters
    'aura': { name: 'Aura', css: 'hue-rotate(330deg) saturate(1.3) brightness(1.1) contrast(0.9)' },
    'disposable': { name: 'Disposable', css: 'sepia(0.3) contrast(0.9) saturate(1.1) brightness(0.95) film' },
    'mocha': { name: 'Mocha', css: 'sepia(0.4) saturate(0.9) brightness(1.05) contrast(1.05)' },
    'sage': { name: 'Sage', css: 'sepia(0.1) saturate(0.7) brightness(1.1) contrast(0.85) hue-rotate(5deg)' },
    'twilight': { name: 'Twilight', css: 'hue-rotate(200deg) saturate(0.8) brightness(0.9) contrast(1.1)' },
    'y2k-chrome': { name: 'Y2K Chrome', css: 'saturate(1.6) contrast(1.25) brightness(1.1) hue-rotate(5deg)' },
    'b&w-enhanced': { name: 'B&W Enhanced', css: 'grayscale(1) contrast(1.25) brightness(0.95)' },
    'sunrise': { name: 'Sunrise', css: 'sepia(0.3) hue-rotate(-20deg) saturate(1.4) brightness(1.1)' },
    'sunset': { name: 'Sunset', css: 'sepia(0.5) hue-rotate(-15deg) saturate(1.3) brightness(1.05)' },
    'dreamy': { name: 'Dreamy', css: 'brightness(1.15) saturate(0.8) contrast(0.9)' },
    'drama': { name: 'Drama', css: 'contrast(1.4) brightness(0.85) saturate(1.2)' },
    'pastel-vibrant': { name: 'Pastel Vibrant', css: 'saturate(0.6) brightness(1.15) contrast(0.9) hue-rotate(10deg)' },
    'punch': { name: 'Punch', css: 'saturate(1.8) hue-rotate(-10deg) contrast(1.2)' },
    'chrome': { name: 'Chrome', css: 'saturate(1.7) hue-rotate(20deg) contrast(1.25)' },
    'glow': { name: 'Glow', css: 'brightness(1.2) saturate(1.1) hue-rotate(5deg)' },
    'honey': { name: 'Honey', css: 'sepia(0.3) hue-rotate(10deg) saturate(1.3) brightness(1.12)' },
    'blue-hour': { name: 'Blue Hour', css: 'grayscale(1) sepia(0.2) hue-rotate(180deg) saturate(2) brightness(0.85)' },
    'noir-enhanced': { name: 'Noir Enhanced', css: 'grayscale(1) contrast(1.5) brightness(0.8) sepia(0.1)' },
    'fade-enhanced': { name: 'Fade Enhanced', css: 'contrast(0.75) brightness(1.15) saturate(0.8)' }
  };

  // Card size configurations
  const cardSizes = {
    classic: { name: 'Classic', width: 340, height: 440, photoWidth: 260, photoHeight: 260, bottomStrip: 80 },
    wide: { name: 'Wide', width: 440, height: 340, photoWidth: 300, photoHeight: 220, bottomStrip: 60 },
    mini: { name: 'Mini', width: 220, height: 320, photoWidth: 160, photoHeight: 160, bottomStrip: 60 }
  };

  // Film look configurations
  const filmLooks = {
    original: { name: 'Original', css: 'none' },
    color: { name: 'Color', css: 'sepia(0.25) contrast(1.05) saturate(1.1) brightness(1.02)' },
    bw: { name: 'B&W', css: 'grayscale(1) contrast(1.15) brightness(1.05)' },
    cool: { name: 'Cool', css: 'hue-rotate(170deg) saturate(0.85) contrast(1.1)' },
    expired: { name: 'Expired', css: 'sepia(0.4) contrast(0.85) brightness(1.1) saturate(0.8)' },
    blueduo: { name: 'Blue Duo', css: 'grayscale(1) sepia(0.3) hue-rotate(180deg) saturate(3)' },
    redduo: { name: 'Red Duo', css: 'grayscale(1) sepia(0.8) hue-rotate(320deg) saturate(4)' }
  };

  // Frame pattern configurations
  const framePatterns = {
    none: { name: 'None', draw: null },
    christmas: { name: 'Christmas', draw: drawChristmasPattern },
    everyday: { name: 'Everyday', draw: drawEverydayPattern },
    gingham: { name: 'Gingham', draw: drawGinghamPattern },
    floral: { name: 'Floral', draw: drawFloralPattern },
    dots: { name: 'Polka Dots', draw: drawDotsPattern },
    hearts: { name: 'Hearts', draw: drawHeartsPattern },
    daisies: { name: 'Daisies', draw: drawDaisiesPattern },
    leopard: { name: 'Leopard', draw: drawLeopardPattern },
    cherries: { name: 'Cherries', draw: drawCherriesPattern }
  };

  // Caption colors offered in the results editor
  const captionColors = [
    { id: 'black', value: '#111111' },
    { id: 'white', value: '#ffffff' },
    { id: 'cream', value: '#f7f0e4' },
    { id: 'cyan', value: '#06b6d4' },
    { id: 'pink', value: '#ec4899' }
  ];

  // Sticker configurations - Expanded to 70+ themed stickers
  const stickers = [
    // Basic
    { id: 'heart', emoji: '❤️', name: 'Heart' },
    { id: 'star', emoji: '⭐', name: 'Star' },
    { id: 'sparkles', emoji: '✨', name: 'Sparkles' },
    { id: 'party', emoji: '🎉', name: 'Party' },
    { id: 'cake', emoji: '🎂', name: 'Cake' },
    { id: 'balloon', emoji: '🎈', name: 'Balloon' },
    { id: 'gift', emoji: '🎁', name: 'Gift' },
    { id: 'confetti', emoji: '🎊', name: 'Confetti' },
    { id: 'fire', emoji: '🔥', name: 'Fire' },
    { id: 'clover', emoji: '🍀', name: 'Clover' },
    { id: 'sun', emoji: '☀️', name: 'Sun' },
    { id: 'rainbow', emoji: '🌈', name: 'Rainbow' },
    { id: 'flower', emoji: '🌸', name: 'Flower' },
    { id: 'crown', emoji: '👑', name: 'Crown' },
    { id: 'sunglasses', emoji: '😎', name: 'Cool' },
    { id: 'kiss', emoji: '💋', name: 'Kiss' },
    { id: 'thumbs', emoji: '👍', name: 'Thumbs Up' },
    { id: 'peace', emoji: '✌️', name: 'Peace' },
    { id: 'music', emoji: '🎵', name: 'Music' },
    { id: 'camera', emoji: '📷', name: 'Camera' },
    
    // Weather & Nature
    { id: 'cloud', emoji: '☁️', name: 'Cloud' },
    { id: 'lightning', emoji: '⚡', name: 'Lightning' },
    { id: 'snowflake', emoji: '❄️', name: 'Snowflake' },
    { id: 'umbrella', emoji: '☂️', name: 'Umbrella' },
    { id: 'leaf', emoji: '🍂', name: 'Leaf' },
    { id: 'cherry', emoji: '🌸', name: 'Cherry Blossom' },
    { id: 'tulip', emoji: '🌷', name: 'Tulip' },
    { id: 'rose', emoji: '🌹', name: 'Rose' },
    { id: 'sunflower', emoji: '🌻', name: 'Sunflower' },
    { id: 'mushroom', emoji: '🍄', name: 'Mushroom' },
    
    // Food & Drinks
    { id: 'coffee', emoji: '☕', name: 'Coffee' },
    { id: 'tea', emoji: '🍵', name: 'Tea' },
    { id: 'beer', emoji: '🍺', name: 'Beer' },
    { id: 'wine', emoji: '🍷', name: 'Wine' },
    { id: 'cocktail', emoji: '🍸', name: 'Cocktail' },
    { id: 'pizza', emoji: '🍕', name: 'Pizza' },
    { id: 'burger', emoji: '🍔', name: 'Burger' },
    { id: 'fries', emoji: '🍟', name: 'Fries' },
    { id: 'sushi', emoji: '🍣', name: 'Sushi' },
    { id: 'ramen', emoji: '🍜', name: 'Ramen' },
    { id: 'icecream', emoji: '🍦', name: 'Ice Cream' },
    { id: 'donut', emoji: '🍩', name: 'Donut' },
    { id: 'cookie', emoji: '🍪', name: 'Cookie' },
    { id: 'candy', emoji: '🍬', name: 'Candy' },
    { id: 'lollipop', emoji: '🍭', name: 'Lollipop' },
    
    // Music & Entertainment
    { id: 'vinyl', emoji: '🎧', name: 'Headphones' },
    { id: 'microphone', emoji: '🎤', name: 'Microphone' },
    { id: 'clapboard', emoji: '🎬', name: 'Clapboard' },
    { id: 'popcorn', emoji: '🍿', name: 'Popcorn' },
    { id: 'ticket', emoji: '🎫', name: 'Ticket' },
    { id: 'game', emoji: '🎮', name: 'Game' },
    { id: 'dice', emoji: '🎲', name: 'Dice' },
    
    // Love & Couple
    { id: 'ring', emoji: '💍', name: 'Ring' },
    { id: 'love', emoji: '💘', name: 'Love Arrow' },
    { id: 'couple', emoji: '💑', name: 'Couple' },
    { id: 'wedding', emoji: '💒', name: 'Wedding' },
    { id: 'dove', emoji: '🕊️', name: 'Dove' },
    
    // Work & Study
    { id: 'laptop', emoji: '💻', name: 'Laptop' },
    { id: 'money', emoji: '💰', name: 'Money' },
    { id: 'briefcase', emoji: '💼', name: 'Briefcase' },
    { id: 'boss', emoji: '😎', name: 'Boss Mode' },
    
    // Travel & Places
    { id: 'plane', emoji: '✈️', name: 'Plane' },
    { id: 'passport', emoji: '🛂', name: 'Passport' },
    { id: 'camera2', emoji: '📸', name: 'Camera 2' },
    { id: 'map', emoji: '🗺️', name: 'Map' },
    
    // Sports & Activities
    { id: 'soccer', emoji: '⚽', name: 'Soccer' },
    { id: 'basketball', emoji: '🏀', name: 'Basketball' },
    { id: 'tennis', emoji: '🎾', name: 'Tennis' },
    { id: 'trophy', emoji: '🏆', name: 'Trophy' },
    { id: 'medal', emoji: '🥇', name: 'Medal' },
    
    // Tech & Y2K
    { id: 'phone', emoji: '📱', name: 'Phone' },
    { id: 'tv', emoji: '📺', name: 'TV' },
    { id: 'battery', emoji: '🔋', name: 'Battery' },
    { id: 'wifi', emoji: '📶', name: 'WiFi' },
    { id: 'robot', emoji: '🤖', name: 'Robot' },
    { id: 'alien', emoji: '👽', name: 'Alien' },
    { id: 'ghost', emoji: '👻', name: 'Ghost' },
    
    // Text & Speech Bubbles
    { id: 'speech', emoji: '💬', name: 'Speech' },
    { id: 'thought', emoji: '💭', name: 'Thought' },
    { id: 'zap', emoji: '⚡', name: 'Zap' },
    { id: 'boom', emoji: '💥', name: 'Boom' },
    { id: 'wow', emoji: '😲', name: 'Wow' },
    { id: 'lol', emoji: '😂', name: 'LOL' },
    { id: 'cry', emoji: '😭', name: 'Cry' },
    { id: 'angry', emoji: '😡', name: 'Angry' }
  ];

  // Pose Challenges (inspired by Picapica)
  const poseCategories = {
    'best-friends': {
      name: 'Best Friends',
      icon: '👯',
      challenges: [
        { id: 'normal-besties', name: 'Normal Besties', poses: ['Normal', 'Silly', 'Serious', 'Group Hug'] },
        { id: 'main-character', name: 'Main Character', poses: ['Main Character', 'Sidekick', 'Villain', 'Narrator'] },
        { id: 'inside-joke', name: 'Inside Joke', poses: ['The Joke', 'Laughing', 'Explaining', 'Facepalm'] },
        { id: 'album-cover', name: 'Album Cover', poses: ['Cover Art', 'Track 1', 'Track 2', 'Hidden Track'] }
      ]
    },
    'vibe-check': {
      name: 'Vibe Check',
      icon: '✨',
      challenges: [
        { id: 'serious', name: 'Serious', poses: ['Serious', 'Intense', 'Mysterious', 'Cool'] },
        { id: 'smile', name: 'Smile', poses: ['Big Smile', 'Subtle Smile', 'Laughing', 'Cheeks Up'] },
        { id: 'chaos', name: 'Chaos', poses: ['Wild', 'Mid-Action', 'Surprised', 'Messy'] },
        { id: 'final-form', name: 'Final Form', poses: ['Power Up', 'Ultimate', 'Victory', 'Legend'] }
      ]
    },
    'date-night': {
      name: 'Date Night',
      icon: '💑',
      challenges: [
        { id: 'look-away', name: 'Look Away', poses: ['Looking Away', 'Shy', 'Caught Looking', 'Eye Contact'] },
        { id: 'smile', name: 'Sweet Smile', poses: ['Warm Smile', 'Whispering', 'Cheek Kiss', 'Forehead Touch'] },
        { id: 'movie-poster', name: 'Movie Poster', poses: ['Romantic Lead', 'Action Duo', 'Comedy Pair', 'Drama Scene'] },
        { id: 'soft-launch', name: 'Soft Launch', poses: ['Hands Only', 'Side Profile', 'Back View', 'Silhouette'] }
      ]
    },
    'party': {
      name: 'Party',
      icon: '🎉',
      challenges: [
        { id: 'arrival', name: 'Arrival', poses: ['Just Walked In', 'Drink in Hand', 'Hype', 'Squad Entrance'] },
        { id: 'best-angle', name: 'Best Angle', poses: ['Left Side', 'Right Side', 'Chin Up', 'Over Shoulder'] },
        { id: 'group-chaos', name: 'Group Chaos', poses: ['Pile Up', 'Human Pyramid', 'All Talking', 'Candid'] },
        { id: 'afterparty', name: 'Afterparty', poses: ['Tired Happy', 'Late Night', 'Last Song', 'Going Home'] }
      ]
    },
    'aesthetic': {
      name: 'Aesthetic',
      icon: '🌸',
      challenges: [
        { id: 'soft-face', name: 'Soft Face', poses: ['Soft Gaze', 'Eyes Closed', 'Profile', 'Dreamy'] },
        { id: 'look-down', name: 'Look Down', poses: ['Downward Gaze', 'Reading', 'Thoughtful', 'Modest'] },
        { id: 'detail-shot', name: 'Detail Shot', poses: ['Hands', 'Accessories', 'Outfit Detail', 'Texture'] },
        { id: 'cover-photo', name: 'Cover Photo', poses: ['Wide Shot', 'Centered', 'Rule of Thirds', 'Minimalist'] }
      ]
    },
    'wedding': {
      name: 'Wedding',
      icon: '💒',
      challenges: [
        { id: 'bride-groom', name: 'Bride & Groom', poses: ['First Look', 'Veil Lift', 'Ring Exchange', 'Kiss'] },
        { id: 'wedding-party', name: 'Wedding Party', poses: ['Bridesmaids', 'Groomsmen', 'Full Party', 'Toss'] },
        { id: 'family', name: 'Family', poses: ['Parents', 'Grandparents', 'Generations', 'Group'] },
        { id: 'reception', name: 'Reception', poses: ['First Dance', 'Cake Cut', 'Toast', 'Dancing'] }
      ]
    },
    'kpop': {
      name: 'K-Pop / 4-Cut',
      icon: '🎤',
      challenges: [
        { id: 'heart-fingers', name: 'Heart Fingers', poses: ['Small Heart', 'Big Heart', 'Finger Heart', 'Double Heart'] },
        { id: 'peace-signs', name: 'Peace Signs', poses: ['Classic V', 'Side Peace', 'Chin Peace', 'Double Peace'] },
        { id: 'cover-face', name: 'Cover Face', poses: ['Hands Over Eyes', 'Peekaboo', 'Mask On', 'Sunglasses'] },
        { id: 'concept-photo', name: 'Concept Photo', poses: ['Teaser 1', 'Teaser 2', 'Highlight', 'Group'] }
      ]
    },
    'meme': {
      name: 'Meme Booth',
      icon: '😂',
      challenges: [
        { id: 'distracted-bf', name: 'Distracted Boyfriend', poses: ['Looking Back', 'Disapproving', 'Confident', 'Realization'] },
        { id: 'drake', name: 'Drake Hotline Bling', poses: ['Reject', 'Approve', 'Strong Reject', 'Strong Approve'] },
        { id: 'change-mind', name: 'Change My Mind', poses: ['Sitting Confident', 'Arms Crossed', 'Listening', 'Conceding'] },
        { id: 'surprised-pikachu', name: 'Surprised Pikachu', poses: ['Neutral', 'Surprised', 'Shocked', 'Realization'] },
        { id: 'this-is-fine', name: 'This Is Fine', poses: ['Sipping Coffee', 'Fire Starts', 'Ignoring', 'Melting'] },
        { id: 'expanding-brain', name: 'Expanding Brain', poses: ['Small Brain', 'Normal Brain', 'Glowing Brain', 'Galaxy Brain'] },
        { id: 'woman-yelling-cat', name: 'Woman Yelling at Cat', poses: ['Yelling', 'Pointing', 'Confused Cat', 'Calm Cat'] },
        { id: 'success-kid', name: 'Success Kid', poses: ['Determined', 'Fist Pump', 'Victory', 'Smug'] },
        { id: 'mocking-spongebob', name: 'Mocking SpongeBob', poses: ['Normal', 'Mocking', 'Retort', 'Confused'] },
        { id: 'two-buttons', name: 'Two Buttons', poses: ['Sweating', 'First Choice', 'Second Choice', 'Panic'] }
      ]
    }
  };

  // Date formats
  const dateFormats = [
    { id: 'short', label: 'MM/DD/YYYY', format: (d) => d.toLocaleDateString('en-US') },
    { id: 'long', label: 'Month DD, YYYY', format: (d) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) },
    { id: 'iso', label: 'YYYY-MM-DD', format: (d) => d.toISOString().split('T')[0] },
    { id: 'european', label: 'DD/MM/YYYY', format: (d) => d.toLocaleDateString('en-GB') },
    { id: 'time', label: 'MM/DD/YYYY HH:mm', format: (d) => d.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit' }) }
  ];

  // Initialize
  // Hide swipe hint after user interaction or timeout
  function hideSwipeHint() {
    const hint = document.getElementById('layout-swipe-hint');
    if (hint) hint.style.opacity = '0';
  }

  async function init() {
    // Initialize accessibility preferences FIRST
    initAccessibilityPreferences();
    initAllKeyboardNavigation();
    
    await setupCamera();
    setupEventListeners();
    renderLayoutOptions();
    renderFrameOptions();
    renderFrameColorOptions();
    renderCameraStyleOptions();
    renderFilterOptions();
    renderStickerOptions();
    renderDateFormatOptions();
    renderCardSizeOptions();
    renderFilmLookOptions();
    renderFramePatternOptions();
    renderCaptionColorOptions();
    // Initialize template selector
    renderTemplateCategoryTabs();
    renderTemplateOptions();
    setCountdownSeconds(state.countdownSeconds);
    applyMirror();
    updateShotCounter();
    loadSounds();
    updateUILanguage(); // Apply saved language
    // Auto-hide swipe hint after 5 seconds
    setTimeout(hideSwipeHint, 5000);
    
    // Announce app ready
    announceToScreenReader('SnapGrid photo booth ready. Use Tab to navigate, Enter or Space to activate buttons.');
  }

  async function setupCamera() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: state.facingMode, width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false
      });
      video.srcObject = stream;
      await video.play();
      // Back cameras should not mirror by default; front cameras should.
      if (state.facingMode === 'environment') {
        state.mirror = false;
      }
      applyMirror();
      playOverlay.classList.add('hidden');
    } catch (err) {
      console.error('Camera access denied:', err);
      playOverlay.innerHTML = '<div class="text-white text-center"><p class="text-lg font-medium mb-2">Camera access required</p><p class="text-sm text-[var(--color-text-secondary)]">Please allow camera permissions to use the photobooth</p><button onclick="location.reload()" class="mt-4 px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary-hover)]">Retry</button></div>';
      playOverlay.classList.remove('hidden');
    }
  }

  // Dual Camera (BeReal style) - front + back camera simultaneously
  let backCameraStream = null;
  
  async function setupDualCamera() {
    if (!state.duoMode) {
      // Clean up back camera if it exists
      if (backCameraStream) {
        backCameraStream.getTracks().forEach(track => track.stop());
        backCameraStream = null;
      }
      cameraDisplayBack.classList.add('hidden');
      cameraDisplayBack.srcObject = null;
      dualCamToggleBtn.classList.remove('bg-[var(--color-primary)]', 'text-white');
      dualCamToggleBtn.setAttribute('aria-pressed', 'false');
      return;
    }
    
    try {
      // Request back camera
      backCameraStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 960 } },
        audio: false
      });
      
      cameraDisplayBack.srcObject = backCameraStream;
      await cameraDisplayBack.play();
      cameraDisplayBack.classList.remove('hidden');
      
      // Show both cameras side by side (stack vertically for mobile)
      cameraContainer.style.display = 'flex';
      cameraContainer.style.flexDirection = 'column';
      video.style.flex = '1';
      cameraDisplayBack.style.flex = '1';
      
      dualCamToggleBtn.classList.add('bg-[var(--color-primary)]', 'text-white');
      dualCamToggleBtn.setAttribute('aria-pressed', 'true');
      
      // Adjust layout for dual camera
      cameraContainer.classList.add('dual-cam-active');
      
    } catch (err) {
      console.error('Back camera access denied:', err);
      state.duoMode = false;
      showToast('Back camera not available. Using front camera only.');
      setupDualCamera();
    }
  }
  
  async function captureDualPhoto() {
    if (!video || !video.videoWidth) return;
    
    playSound('shutter');
    
    // Flash effect on both cameras
    const flash1 = document.createElement('div');
    flash1.className = 'absolute inset-0 bg-white z-30 pointer-events-none';
    flash1.style.animation = 'flash 0.1s ease-out';
    cameraContainer.appendChild(flash1);
    setTimeout(() => flash1.remove(), 100);
    
    if (state.duoMode && cameraDisplayBack && cameraDisplayBack.videoWidth) {
      const flash2 = document.createElement('div');
      flash2.className = 'absolute inset-0 bg-white z-30 pointer-events-none';
      flash2.style.animation = 'flash 0.1s ease-out';
      cameraDisplayBack.parentElement?.appendChild(flash2);
      setTimeout(() => flash2.remove(), 100);
    }
    
    // Capture front camera
    const frontCanvas = document.createElement('canvas');
    frontCanvas.width = video.videoWidth;
    frontCanvas.height = video.videoHeight;
    const frontCtx = frontCanvas.getContext('2d');
    
    if (state.mirror) {
      frontCtx.translate(frontCanvas.width, 0);
      frontCtx.scale(-1, 1);
    }
    frontCtx.drawImage(video, 0, 0);
    frontCtx.setTransform(1, 0, 0, 1, 0, 0);
    
    // Apply filter if set
    if (state.filter !== 'none' && filters[state.filter]) {
      const filterCanvas = document.createElement('canvas');
      filterCanvas.width = frontCanvas.width;
      filterCanvas.height = frontCanvas.height;
      const filterCtx = filterCanvas.getContext('2d');
      filterCtx.filter = filters[state.filter].css;
      filterCtx.drawImage(frontCanvas, 0, 0);
      frontCtx.drawImage(filterCanvas, 0, 0);
    }
    
    const frontDataUrl = frontCanvas.toDataURL('image/png');
    
    // Capture back camera if in dual mode
    let backDataUrl = null;
    if (state.duoMode && cameraDisplayBack && cameraDisplayBack.videoWidth) {
      const backCanvas = document.createElement('canvas');
      backCanvas.width = cameraDisplayBack.videoWidth;
      backCanvas.height = cameraDisplayBack.videoHeight;
      const backCtx = backCanvas.getContext('2d');
      
      // Back camera is not mirrored
      backCtx.drawImage(cameraDisplayBack, 0, 0);
      
      // Apply same filter
      if (state.filter !== 'none' && filters[state.filter]) {
        const filterCanvas = document.createElement('canvas');
        filterCanvas.width = backCanvas.width;
        filterCanvas.height = backCanvas.height;
        const filterCtx = filterCanvas.getContext('2d');
        filterCtx.filter = filters[state.filter].css;
        filterCtx.drawImage(backCanvas, 0, 0);
        backCtx.drawImage(filterCanvas, 0, 0);
      }
      
      backDataUrl = backCanvas.toDataURL('image/png');
    }
    
    // Add photos to state (front first, then back)
    state.photos.push(frontDataUrl);
    state.photoPan.push({ x: 0, y: 0 });
    state.photoZoom.push(1);
    
    if (backDataUrl) {
      state.photos.push(backDataUrl);
      state.photoPan.push({ x: 0, y: 0 });
      state.photoZoom.push(1);
    }
    
    state.currentShot = state.photos.length;
    updateShotCounter();
    
    // Show preview
    await showPhotoPreview(frontDataUrl);
    
    if (backDataUrl) {
      await showPhotoPreview(backDataUrl);
    }
    
    if (state.photos.length >= state.totalShots) {
      await showResults();
    }
  }
  
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 bg-[var(--color-text)] text-[var(--color-bg)] px-6 py-3 rounded-xl shadow-xl z-50 animate-slide-up';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('animate-fade-out');
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }
  
  function loadSounds() {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    const shutterOsc = audioCtx.createOscillator();
    const shutterGain = audioCtx.createGain();
    shutterOsc.connect(shutterGain);
    shutterGain.connect(audioCtx.destination);
    shutterOsc.type = 'square';
    shutterOsc.frequency.setValueAtTime(800, audioCtx.currentTime);
    shutterOsc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.1);
    shutterGain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    shutterGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
    
    window.playShutterSound = () => {
      if (!state.soundEnabled) return;
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'square';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.15);
    };

    window.playSuccessSound = () => {
      if (!state.soundEnabled) return;
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);
    };
  }

  // AI Background Removal with MediaPipe Selfie Segmentation
  let selfieSegmentation = null;
  let bgRemovalModelLoaded = false;

  async function loadBackgroundRemovalModel() {
    if (bgRemovalModelLoaded) return true;
    
    try {
      // Load MediaPipe Selfie Segmentation from CDN
      const { SelfieSegmentation } = await import('https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1652457679/selfie_segmentation.js');
      
      selfieSegmentation = new SelfieSegmentation({
        locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1652457679/${file}`
      });
      
      selfieSegmentation.setOptions({
        modelSelection: 1, // 0: general, 1: landscape (better for full body)
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });
      
      selfieSegmentation.onResults(onSegmentationResults);
      
      bgRemovalModelLoaded = true;
      console.log('MediaPipe Selfie Segmentation loaded');
      return true;
    } catch (err) {
      console.error('Failed to load background removal model:', err);
      // Fallback: create a simple canvas-based segmentation
      bgRemovalModelLoaded = false;
      return false;
    }
  }

  let segmentationCallback = null;
  let pendingSegmentationImage = null;

  function onSegmentationResults(results) {
    if (segmentationCallback && pendingSegmentationImage) {
      const { segmentationMask } = results;
      segmentationCallback(segmentationMask, pendingSegmentationImage);
      segmentationCallback = null;
      pendingSegmentationImage = null;
    }
  }

  async function removeBackgroundFromImage(imageDataUrl, replacementColor = 'transparent') {
    // Check if model is loaded
    if (!bgRemovalModelLoaded) {
      const loaded = await loadBackgroundRemovalModel();
      if (!loaded) {
        // Fallback: simple color-based removal (not AI)
        return await simpleBackgroundRemoval(imageDataUrl, replacementColor);
      }
    }
    
    return new Promise((resolve) => {
      const img = new Image();
      img.src = imageDataUrl;
      img.onload = () => {
        // Create canvas for segmentation
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        
        pendingSegmentationImage = canvas;
        
        segmentationCallback = (mask, sourceCanvas) => {
          // Create output canvas with background removed
          const outputCanvas = document.createElement('canvas');
          outputCanvas.width = sourceCanvas.width;
          outputCanvas.height = sourceCanvas.height;
          const outCtx = outputCanvas.getContext('2d');
          
          // Get mask data
          const maskCtx = document.createElement('canvas').getContext('2d');
          const maskCanvas = maskCtx.canvas;
          maskCanvas.width = mask.width;
          maskCanvas.height = mask.height;
          maskCtx.drawImage(mask, 0, 0);
          const maskData = maskCtx.getImageData(0, 0, mask.width, mask.height);
          
          // Get source image data
          const sourceData = sourceCanvas.getContext('2d').getImageData(0, 0, sourceCanvas.width, sourceCanvas.height);
          
          // Apply mask to create transparent background
          const outputData = outCtx.createImageData(outputCanvas.width, outputCanvas.height);
          const scaleX = sourceCanvas.width / mask.width;
          const scaleY = sourceCanvas.height / mask.height;
          
          for (let y = 0; y < outputCanvas.height; y++) {
            for (let x = 0; x < outputCanvas.width; x++) {
              const mx = Math.floor(x / scaleX);
              const my = Math.floor(y / scaleY);
              const maskIdx = (my * mask.width + mx) * 4;
              const outIdx = (y * outputCanvas.width + x) * 4;
              const srcIdx = (y * sourceCanvas.width + x) * 4;
              
              // Use red channel of mask as alpha (MediaPipe outputs grayscale in RGB)
              const alpha = maskData.data[maskIdx] / 255;
              
              if (alpha > 0.5) {
                // Person - keep original
                outputData.data[outIdx] = sourceData.data[srcIdx];
                outputData.data[outIdx + 1] = sourceData.data[srcIdx + 1];
                outputData.data[outIdx + 2] = sourceData.data[srcIdx + 2];
                outputData.data[outIdx + 3] = sourceData.data[srcIdx + 3];
              } else {
                // Background - apply replacement
                if (replacementColor === 'transparent') {
                  outputData.data[outIdx] = 0;
                  outputData.data[outIdx + 1] = 0;
                  outputData.data[outIdx + 2] = 0;
                  outputData.data[outIdx + 3] = 0;
                } else {
                  // Parse replacement color
                  const color = parseColor(replacementColor);
                  outputData.data[outIdx] = color.r;
                  outputData.data[outIdx + 1] = color.g;
                  outputData.data[outIdx + 2] = color.b;
                  outputData.data[outIdx + 3] = 255;
                }
              }
            }
          }
          
          outCtx.putImageData(outputData, 0, 0);
          resolve(outputCanvas.toDataURL('image/png'));
        };
        
        // Send to MediaPipe
        selfieSegmentation.send({ image: canvas });
      };
      img.onerror = () => resolve(imageDataUrl); // Return original on error
    });
  }

  // Simple fallback background removal (color-based)
  async function simpleBackgroundRemoval(imageDataUrl, replacementColor) {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = imageDataUrl;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        
        // Simple threshold-based removal (assumes light background)
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const brightness = (r + g + b) / 3;
          
          // If pixel is very bright (likely background), make transparent or replace
          if (brightness > 240) {
            if (replacementColor === 'transparent') {
              data[i + 3] = 0;
            } else {
              const color = parseColor(replacementColor);
              data[i] = color.r;
              data[i + 1] = color.g;
              data[i + 2] = color.b;
              data[i + 3] = 255;
            }
          }
        }
        
        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = () => resolve(imageDataUrl);
    });
  }

  function parseColor(color) {
    if (color.startsWith('#')) {
      const hex = color.slice(1);
      if (hex.length === 3) {
        return {
          r: parseInt(hex[0] + hex[0], 16),
          g: parseInt(hex[1] + hex[1], 16),
          b: parseInt(hex[2] + hex[2], 16)
        };
      } else if (hex.length === 6) {
        return {
          r: parseInt(hex.slice(0, 2), 16),
          g: parseInt(hex.slice(2, 4), 16),
          b: parseInt(hex.slice(4, 6), 16)
        };
      }
    }
    // Default white
    return { r: 255, g: 255, b: 255 };
  }

  function playSound(soundName) {
    if (!state.soundEnabled) return;
    if (soundName === 'shutter' && window.playShutterSound) {
      window.playShutterSound();
    } else if (soundName === 'success' && window.playSuccessSound) {
      window.playSuccessSound();
    }
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    const btn = document.getElementById('sound-toggle-btn');
    const icon = document.getElementById('sound-icon');
    if (btn && icon) {
      btn.setAttribute('aria-pressed', String(state.soundEnabled));
      if (state.soundEnabled) {
        icon.innerHTML = '<path d="M11 5L6 9H2v6h4l5 4V5zM19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />';
        btn.classList.remove('bg-white/80');
        btn.classList.add('bg-[var(--color-primary)]', 'text-white');
      } else {
        icon.innerHTML = '<path d="M11 5L6 9H2v6h4l5 4V5zM17 9L7 19" />';
        btn.classList.remove('bg-[var(--color-primary)]', 'text-white');
        btn.classList.add('bg-white/80');
      }
    }
  }

  function setupEventListeners() {
    captureBtn?.addEventListener('click', () => {
      if (state.duoMode) {
        captureDualPhoto();
      } else {
        capturePhoto();
      }
    });
    retakeBtn?.addEventListener('click', retakePhoto);
    keepBtn?.addEventListener('click', keepPhoto);
    downloadBtn?.addEventListener('click', downloadStrip);
    resetBtn?.addEventListener('click', resetPhotobooth);

    // Upload photos (local only, never sent anywhere)
    uploadBtn?.addEventListener('click', () => uploadInput?.click());
    uploadInput?.addEventListener('change', (e) => handleUploadFiles(e.target.files));

    // Mirror preview toggle
    mirrorToggleBtn?.addEventListener('click', () => {
      state.mirror = !state.mirror;
      applyMirror();
    });

    // Dual Camera (BeReal style) toggle
    dualCamToggleBtn?.addEventListener('click', async () => {
      state.duoMode = !state.duoMode;
      await setupDualCamera();
    });

    // Countdown length selector
    countdownSelector?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-seconds]');
      if (!btn) return;
      setCountdownSeconds(Number(btn.dataset.seconds));
    });

    // Caption controls
    captionInput?.addEventListener('input', (e) => {
      state.caption = e.target.value;
      scheduleCaptionRender();
    });
    captionFontSelect?.addEventListener('change', (e) => {
      state.captionFont = e.target.value;
      scheduleCaptionRender();
    });

    // Share + story export
    shareResultsBtn?.addEventListener('click', () => {
      openModal(shareModal);
    });
    communityShareResultsBtn?.addEventListener('click', async () => {
      // Directly save current strip to community gallery
      try {
        const canvas = state.cardMode ? await composeCardsCanvas() : await composeStripCanvas();
        const dataUrl = canvas.toDataURL('image/png');
        
        // Get or prompt for username
        let user = JSON.parse(localStorage.getItem('snapgrid-community-user') || 'null');
        if (!user) {
          const username = prompt('Enter your username to share to community:');
          if (!username) return;
          user = { username: username.trim(), avatar: username.trim()[0].toUpperCase(), createdAt: Date.now() };
          localStorage.setItem('snapgrid-community-user', JSON.stringify(user));
          state.communityUser = user;
        }
        
        const strips = JSON.parse(localStorage.getItem('snapgrid-community') || '[]');
        const stripId = 'strip_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        strips.unshift({
          id: stripId,
          dataUrl,
          timestamp: Date.now(),
          layout: state.layout,
          filter: state.filter,
          frameStyle: state.frameStyle,
          frameColor: state.frameColor,
          framePattern: state.framePattern,
          cameraStyle: state.cameraStyle,
          template: state.template,
          username: user.username,
          featured: false
        });
        if (strips.length > 50) strips.length = 50;
        localStorage.setItem('snapgrid-community', JSON.stringify(strips));
        
        state.communityStrips = strips;
        playSound('success');
        showToast('Shared to Community Gallery! 🎉');
        
        // Brief visual feedback
        const originalText = communityShareResultsBtn.innerHTML;
        communityShareResultsBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          <span>Shared!</span>
        `;
        setTimeout(() => {
          communityShareResultsBtn.innerHTML = originalText;
        }, 2000);
      } catch (err) {
        console.error('Failed to share to community:', err);
      }
    });
    storyResultsBtn?.addEventListener('click', downloadStory);
    postResultsBtn?.addEventListener('click', downloadPostExport);
    printResultsBtn?.addEventListener('click', printStrip);
    gifResultsBtn?.addEventListener('click', () => {
      state.downloadFormat = 'gif';
      downloadStrip();
    });
    mp4ResultsBtn?.addEventListener('click', () => {
      downloadVideo('mp4');
    });
    webmResultsBtn?.addEventListener('click', () => {
      downloadVideo('webm');
    });
    
    // Pose challenges button
    const poseChallengesBtn = document.getElementById('pose-challenges-btn');
    poseChallengesBtn?.addEventListener('click', openPoseModal);
    
    // Results panel buttons
    downloadResultsBtn?.addEventListener('click', downloadStrip);
    resetFromResultsBtn?.addEventListener('click', resetPhotobooth);
    editPhotosBtn?.addEventListener('click', () => {
      resultsEditControls.classList.remove('hidden');
      editPhotosBtn.classList.add('hidden');
      resetFromResultsBtn.classList.add('hidden');
      cardSizeContainer.classList.toggle('hidden', !state.cardMode);
      filmLookContainer.classList.toggle('hidden', !state.cardMode);
      framePatternContainer.classList.toggle('hidden', !state.cardMode);
      zoomContainer.classList.toggle('hidden', !state.cardMode);
      renderResultsFrameOptions();
      renderResultsFrameColorOptions();
      renderResultsFilterOptions();
      renderResultsDateOptions();
      renderCardSizeOptions();
      renderFilmLookOptions();
      renderFramePatternOptions();
      renderCaptionColorOptions();
      syncCaptionControls();
      // Initialize pan/zoom for all photos if not already set
      while (state.photoPan.length < state.photos.length) {
        state.photoPan.push({ x: 0, y: 0 });
        state.photoZoom.push(1.0);
      }
      // Set zoom slider to first photo's zoom
      if (state.photos.length > 0) {
        zoomSlider.value = state.photoZoom[0];
        zoomValue.textContent = state.photoZoom[0].toFixed(1) + 'x';
      }
    });
    
    doneEditingBtn?.addEventListener('click', () => {
      resultsEditControls.classList.add('hidden');
      editPhotosBtn.classList.remove('hidden');
      resetFromResultsBtn.classList.remove('hidden');
    });
    
    downloadResultsStripBtn?.addEventListener('click', downloadStrip);
    
    // Track which photo is being edited in results panel
    resultsStripCanvas?.addEventListener('click', (e) => {
      if (state.cardMode && state.photos.length > 0) {
        const rect = resultsStripCanvas.getBoundingClientRect();
        const y = e.clientY - rect.top;
        const sizeConfig = cardSizes[state.cardSize];
        const cardWithBottomStrip = sizeConfig.height + sizeConfig.bottomStrip;
        const scale = resultsStripCanvas.width / rect.width;
        const cardIndex = Math.floor((y * scale) / cardWithBottomStrip);
        if (cardIndex >= 0 && cardIndex < state.photos.length) {
          setSelectedPhotoIndex(cardIndex);
        }
      }
    });
    
    // Drag to pan photo
    let isDragging = false;
    let dragStart = { x: 0, y: 0 };
    
    resultsStripCanvas?.addEventListener('mousedown', (e) => {
      if (state.cardMode && state.photos.length > 0) {
        const selectedIdx = getSelectedPhotoIndex();
        if (selectedIdx >= 0) {
          isDragging = true;
          dragStart = { x: e.clientX, y: e.clientY };
          resultsStripCanvas.style.cursor = 'grabbing';
        }
      }
    });
    
    document.addEventListener('mousemove', (e) => {
      if (isDragging && state.cardMode) {
        const selectedIdx = getSelectedPhotoIndex();
        if (selectedIdx >= 0) {
          const dx = (e.clientX - dragStart.x) / state.photoZoom[selectedIdx];
          const dy = (e.clientY - dragStart.y) / state.photoZoom[selectedIdx];
          state.photoPan[selectedIdx].x += dx;
          state.photoPan[selectedIdx].y += dy;
          dragStart = { x: e.clientX, y: e.clientY };
          renderResultsStrip();
        }
      }
    });
    
    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        resultsStripCanvas.style.cursor = 'default';
      }
    });
    
    // Touch support for drag
    resultsStripCanvas?.addEventListener('touchstart', (e) => {
      if (state.cardMode && state.photos.length > 0) {
        const selectedIdx = getSelectedPhotoIndex();
        if (selectedIdx >= 0) {
          isDragging = true;
          const touch = e.touches[0];
          dragStart = { x: touch.clientX, y: touch.clientY };
        }
      }
    }, { passive: true });
    
    document.addEventListener('touchmove', (e) => {
      if (isDragging && state.cardMode) {
        const selectedIdx = getSelectedPhotoIndex();
        if (selectedIdx >= 0) {
          const touch = e.touches[0];
          const dx = (touch.clientX - dragStart.x) / state.photoZoom[selectedIdx];
          const dy = (touch.clientY - dragStart.y) / state.photoZoom[selectedIdx];
          state.photoPan[selectedIdx].x += dx;
          state.photoPan[selectedIdx].y += dy;
          dragStart = { x: touch.clientX, y: touch.clientY };
          renderResultsStrip();
        }
      }
    }, { passive: true });
    
    document.addEventListener('touchend', () => {
      isDragging = false;
    });
    
    cardModeToggleBtn?.addEventListener('click', toggleCardMode);
    
    layoutToggleBtn?.addEventListener('click', () => {
      const expanded = layoutToggleBtn.getAttribute('aria-expanded') === 'true';
      layoutToggleBtn.setAttribute('aria-expanded', String(!expanded));
      layoutSelector.classList.toggle('hidden');
    });
    
    templateToggleBtn?.addEventListener('click', () => {
      const expanded = templateToggleBtn.getAttribute('aria-expanded') === 'true';
      templateToggleBtn.setAttribute('aria-expanded', String(!expanded));
      templateSelector.classList.toggle('hidden');
      templateCategoryTabs.classList.toggle('hidden');
      templateSwipeHint.classList.toggle('hidden');
      if (!expanded) {
        renderTemplateCategoryTabs();
        renderTemplateOptions();
      }
    });
    
    tabFrame?.addEventListener('click', () => switchTab('frame'));
    tabFrameBuilder?.addEventListener('click', () => switchTab('frame-builder'));
    tabFilter?.addEventListener('click', () => switchTab('filter'));
    tabSticker?.addEventListener('click', () => switchTab('sticker'));
    tabDoodle?.addEventListener('click', () => switchTab('doodle'));
    tabAI?.addEventListener('click', () => switchTab('ai'));
    tabDate?.addEventListener('click', () => switchTab('date'));
    tabAdjust?.addEventListener('click', () => switchTab('adjust'));
    tabShape?.addEventListener('click', () => switchTab('shape'));
    tabWatermark?.addEventListener('click', () => switchTab('watermark'));
    
    formatPng?.addEventListener('click', () => setFormat('png'));
    formatPdf?.addEventListener('click', () => setFormat('pdf'));
    formatGif?.addEventListener('click', () => setFormat('gif'));
    formatStory?.addEventListener('click', () => setFormat('story'));
    formatPost?.addEventListener('click', () => setFormat('post'));
    
    zoomSlider?.addEventListener('input', (e) => {
      const zoom = parseFloat(e.target.value);
      const selectedIdx = getSelectedPhotoIndex();
      if (selectedIdx >= 0) {
        state.photoZoom[selectedIdx] = zoom;
        zoomValue.textContent = zoom.toFixed(1) + 'x';
        renderResultsStrip();
      }
    });
    
    dateToggle?.addEventListener('change', (e) => {
      state.dateOverlay = e.target.checked ? dateFormats[0] : null;
      dateFormatOptions.classList.toggle('hidden', !e.target.checked);
    });
    
    const soundToggleBtn = document.getElementById('sound-toggle-btn');
    soundToggleBtn?.addEventListener('click', toggleSound);
    
    // Language Selector
    const languageToggleBtn = document.getElementById('language-toggle-btn');
    const languageDropdown = document.getElementById('language-dropdown');
    const languageCurrent = document.getElementById('language-current');
    
    languageToggleBtn?.addEventListener('click', () => {
      const isOpen = !languageDropdown.classList.contains('hidden');
      languageDropdown.classList.toggle('hidden');
      languageToggleBtn.setAttribute('aria-expanded', !isOpen);
    });
    
    languageDropdown?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lang]');
      if (btn) {
        const lang = btn.dataset.lang;
        setLanguage(lang);
        languageDropdown.classList.add('hidden');
        languageToggleBtn.setAttribute('aria-expanded', 'false');
        // Update current language display
        const flags = { en: '🇺🇸', es: '🇪🇸', fr: '🇫🇷', de: '🇩🇪', pt: '🇵🇹', it: '🇮🇹', ja: '🇯🇵', ko: '🇰🇷', zh: '🇨🇳', hi: '🇮🇳', ar: '🇸🇦', ru: '🇷🇺' };
        languageCurrent.textContent = lang.toUpperCase();
      }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!languageToggleBtn?.contains(e.target) && !languageDropdown?.contains(e.target)) {
        languageDropdown.classList.add('hidden');
        languageToggleBtn?.setAttribute('aria-expanded', 'false');
      }
    });
    
    // Initialize language display
    const flags = { en: '🇺🇸', es: '🇪🇸', fr: '🇫🇷', de: '🇩🇪', pt: '🇵🇹', it: '🇮🇹', ja: '🇯🇵', ko: '🇰🇷', zh: '🇨🇳', hi: '🇮🇳', ar: '🇸🇦', ru: '🇷🇺' };
    const currentFlag = flags[state.language] || '🇺🇸';
    languageCurrent.textContent = state.language.toUpperCase();
    
    closeStickerModal?.addEventListener('click', () => closeModal(stickerModal));
    stickerModal?.addEventListener('click', (e) => {
      if (e.target === stickerModal) closeModal(stickerModal);
    });
    
    playOverlay?.addEventListener('click', setupCamera);
    
    // AI Background Removal toggle
    bgRemoveToggle?.addEventListener('click', async () => {
      if (state.bgRemoved) {
        // Cancel background removal
        state.bgRemoved = false;
        bgRemoveToggle.textContent = 'Remove BG';
        bgRemoveToggle.classList.remove('bg-[var(--color-primary)]', 'text-white');
        bgRemoveToggle.classList.add('bg-[var(--color-bg-secondary)]', 'text-[var(--color-text)]');
        bgRemoveCancel.classList.add('hidden');
        bgRemoveStatus.classList.add('hidden');
        bgColorOptions.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        bgColorOptions.querySelector('[data-bg-color="transparent"]').classList.add('active');
        state.bgReplacementColor = 'transparent';
        // Re-render results with original photos
        await renderResultsStrip();
      } else {
        // Apply background removal to all photos
        bgRemoveToggle.textContent = 'Processing...';
        bgRemoveToggle.disabled = true;
        bgRemoveStatus.classList.remove('hidden');
        bgRemoveCancel.classList.remove('hidden');
        
        try {
          const processedPhotos = [];
          for (let i = 0; i < state.photos.length; i++) {
            bgRemoveStatus.textContent = `Processing photo ${i + 1} of ${state.photos.length}...`;
            const processed = await removeBackgroundFromImage(state.photos[i], state.bgReplacementColor);
            processedPhotos.push(processed);
          }
          state.photos = processedPhotos;
          state.bgRemoved = true;
          bgRemoveToggle.textContent = 'BG Removed ✓';
          bgRemoveToggle.classList.add('bg-[var(--color-primary)]', 'text-white');
          bgRemoveToggle.classList.remove('bg-[var(--color-bg-secondary)]', 'text-[var(--color-text)]');
          bgRemoveStatus.textContent = 'Done!';
          setTimeout(() => bgRemoveStatus.classList.add('hidden'), 2000);
          await renderResultsStrip();
        } catch (err) {
          console.error('Background removal failed:', err);
          bgRemoveToggle.textContent = 'Remove BG';
          bgRemoveToggle.disabled = false;
          bgRemoveStatus.textContent = 'Failed - try again';
          bgRemoveStatus.style.color = 'var(--color-error)';
        }
      }
    });
    
    bgRemoveCancel?.addEventListener('click', () => {
      state.bgRemoved = false;
      bgRemoveToggle.textContent = 'Remove BG';
      bgRemoveToggle.classList.remove('bg-[var(--color-primary)]', 'text-white');
      bgRemoveToggle.classList.add('bg-[var(--color-bg-secondary)]', 'text-[var(--color-text)]');
      bgRemoveCancel.classList.add('hidden');
      bgRemoveStatus.classList.add('hidden');
      bgRemoveToggle.disabled = false;
    });
    
    // Background color options
    bgColorOptions?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-bg-color]');
      if (!btn) return;
      
      const color = btn.dataset.bgColor;
      state.bgReplacementColor = color;
      
      bgColorOptions.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      if (color === 'custom') {
        customBgColorPicker.classList.remove('hidden');
      } else {
        customBgColorPicker.classList.add('hidden');
      }
      
      // If already removed, re-apply with new color
      if (state.bgRemoved && state.photos.length > 0) {
        applyBackgroundColorToPhotos(color);
      }
    });
    
    customBgColor?.addEventListener('input', (e) => {
      state.customBgColor = e.target.value;
      state.bgReplacementColor = 'custom';
      if (state.bgRemoved && state.photos.length > 0) {
        applyBackgroundColorToPhotos('custom');
      }
    });
    
    async function applyBackgroundColorToPhotos(color) {
      bgRemoveToggle.textContent = 'Updating...';
      bgRemoveToggle.disabled = true;
      bgRemoveStatus.classList.remove('hidden');
      bgRemoveStatus.textContent = 'Applying background...';
      
      try {
        // For simplicity, re-apply to original captured photos
        // In a full implementation, we'd keep originals
        const processedPhotos = [];
        for (let i = 0; i < state.photos.length; i++) {
          bgRemoveStatus.textContent = `Updating photo ${i + 1}...`;
          const processed = await removeBackgroundFromImage(state.photos[i], color);
          processedPhotos.push(processed);
        }
        state.photos = processedPhotos;
        bgRemoveStatus.textContent = 'Updated!';
        setTimeout(() => bgRemoveStatus.classList.add('hidden'), 1500);
        await renderResultsStrip();
      } catch (err) {
        console.error('Background color update failed:', err);
        bgRemoveStatus.textContent = 'Failed';
        bgRemoveStatus.style.color = 'var(--color-error)';
      } finally {
        bgRemoveToggle.textContent = 'BG Removed ✓';
        bgRemoveToggle.disabled = false;
      }
    }
    
    // Community Gallery
    communityGalleryBtn?.addEventListener('click', () => {
      openModal(communityModal);
      renderCommunityGallery();
    });
    
    closeCommunityModal?.addEventListener('click', () => {
      closeModal(communityModal);
    });
    
    communityModal?.addEventListener('click', (e) => {
      if (e.target === communityModal) closeModal(communityModal);
    });
    
    // Community tab handlers
    [communityTabAll, communityTabFeatured, communityTabFollowing, communityTabMine].forEach(btn => {
      if (btn) {
        btn.addEventListener('click', () => {
          state.communityTab = btn.dataset.tab;
          renderCommunityGallery();
        });
      }
    });
    
    communitySaveCurrent?.addEventListener('click', async () => {
      try {
        const canvas = state.cardMode ? await composeCardsCanvas() : await composeStripCanvas();
        const dataUrl = canvas.toDataURL('image/png');
        
        // Get or prompt for username
        let user = JSON.parse(localStorage.getItem('snapgrid-community-user') || 'null');
        if (!user) {
          const username = prompt('Enter your username to save to community gallery:');
          if (!username) return;
          user = { username: username.trim(), avatar: username.trim()[0].toUpperCase(), createdAt: Date.now() };
          localStorage.setItem('snapgrid-community-user', JSON.stringify(user));
          state.communityUser = user;
        }
        
        // Save to localStorage with full metadata
        const strips = JSON.parse(localStorage.getItem('snapgrid-community') || '[]');
        const stripId = 'strip_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        strips.unshift({
          id: stripId,
          dataUrl,
          timestamp: Date.now(),
          layout: state.layout,
          filter: state.filter,
          frameStyle: state.frameStyle,
          frameColor: state.frameColor,
          framePattern: state.framePattern,
          cameraStyle: state.cameraStyle,
          template: state.template,
          username: user.username,
          featured: false
        });
        // Keep only last 50
        if (strips.length > 50) strips.length = 50;
        localStorage.setItem('snapgrid-community', JSON.stringify(strips));
        
        state.communityStrips = strips;
        renderCommunityGallery();
        playSound('success');
        
        // Show feedback
        const originalText = communitySaveCurrent.innerHTML;
        communitySaveCurrent.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20 6L9 17l-5-5"></path>
          </svg>
          Saved!
        `;
        setTimeout(() => {
          communitySaveCurrent.innerHTML = originalText;
        }, 2000);
      } catch (err) {
        console.error('Failed to save to community:', err);
      }
    });
    
    communityClearAll?.addEventListener('click', () => {
      if (confirm('Clear all saved strips from the community gallery? This cannot be undone.')) {
        localStorage.removeItem('snapgrid-community');
        state.communityStrips = [];
        renderCommunityGallery();
      }
    });
    
    // Adjust Panel - Reposition Photos
    adjustPhotoSelector?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-photo-index]');
      if (!btn) return;
      state.adjustPhotoIndex = parseInt(btn.dataset.photoIndex);
      updateAdjustPhotoSelector();
      loadAdjustControls();
    });
    
    adjustZoom?.addEventListener('input', (e) => {
      const zoom = parseFloat(e.target.value);
      adjustZoomValue.textContent = zoom.toFixed(1) + 'x';
      if (!state.photoZoom[state.adjustPhotoIndex]) state.photoZoom[state.adjustPhotoIndex] = 1;
      state.photoZoom[state.adjustPhotoIndex] = zoom;
      renderResultsStrip();
    });
    
    adjustPanX?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      adjustPanXValue.textContent = val + '%';
      if (!state.photoPan[state.adjustPhotoIndex]) state.photoPan[state.adjustPhotoIndex] = { x: 0, y: 0 };
      state.photoPan[state.adjustPhotoIndex].x = val / 100;
      renderResultsStrip();
    });
    
    adjustPanY?.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      adjustPanYValue.textContent = val + '%';
      if (!state.photoPan[state.adjustPhotoIndex]) state.photoPan[state.adjustPhotoIndex] = { x: 0, y: 0 };
      state.photoPan[state.adjustPhotoIndex].y = val / 100;
      renderResultsStrip();
    });
    
    adjustReset?.addEventListener('click', () => {
      if (state.photoZoom[state.adjustPhotoIndex]) state.photoZoom[state.adjustPhotoIndex] = 1;
      if (state.photoPan[state.adjustPhotoIndex]) state.photoPan[state.adjustPhotoIndex] = { x: 0, y: 0 };
      loadAdjustControls();
      renderResultsStrip();
    });
    
    adjustResetAll?.addEventListener('click', () => {
      state.photoZoom = [];
      state.photoPan = [];
      for (let i = 0; i < state.photos.length; i++) {
        state.photoZoom[i] = 1;
        state.photoPan[i] = { x: 0, y: 0 };
      }
      loadAdjustControls();
      renderResultsStrip();
    });
    
    // Shape Panel
    shapeOptions?.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-shape]');
      if (!btn) return;
      state.photoShape = btn.dataset.shape;
      renderShapeOptions();
      renderResultsStrip();
    });
    
    shapeBorderColor?.addEventListener('input', (e) => {
      state.shapeBorderColor = e.target.value;
      renderResultsStrip();
    });
    
    shapeBorderWidth?.addEventListener('input', (e) => {
      state.shapeBorderWidth = parseInt(e.target.value);
      shapeBorderWidthValue.textContent = state.shapeBorderWidth + 'px';
      renderResultsStrip();
    });
    
    // Watermark Panel
    watermarkText?.addEventListener('input', (e) => {
      state.watermarkText = e.target.value;
      renderResultsStrip();
    });
    
    watermarkFont?.addEventListener('change', (e) => {
      state.watermarkFont = e.target.value;
      renderResultsStrip();
    });
    
    watermarkColor?.addEventListener('input', (e) => {
      state.watermarkColor = e.target.value;
      renderResultsStrip();
    });
    
    watermarkOpacity?.addEventListener('input', (e) => {
      state.watermarkOpacity = parseInt(e.target.value) / 100;
      watermarkOpacityValue.textContent = parseInt(e.target.value) + '%';
      renderResultsStrip();
    });
    
    watermarkSize?.addEventListener('input', (e) => {
      state.watermarkSize = parseInt(e.target.value);
      watermarkSizeValue.textContent = state.watermarkSize + 'px';
      renderResultsStrip();
    });
    
    watermarkDiagonal?.addEventListener('change', (e) => {
      state.watermarkDiagonal = e.target.checked;
      renderResultsStrip();
    });
    
    // Doodle Panel
    const doodleToggle = document.getElementById('doodle-toggle');
    const doodleClear = document.getElementById('doodle-clear');
    const doodleUndo = document.getElementById('doodle-undo');
    const doodleColor = document.getElementById('doodle-color');
    const doodleBrushSize = document.getElementById('doodle-brush-size');
    const doodleBrushSizeValue = document.getElementById('doodle-brush-size-value');
    const doodleToggleText = document.getElementById('doodle-toggle-text');
    
    doodleColor?.addEventListener('input', (e) => {
      state.drawingColor = e.target.value;
    });
    
    doodleBrushSize?.addEventListener('input', (e) => {
      state.drawingBrushSize = parseInt(e.target.value);
      doodleBrushSizeValue.textContent = state.drawingBrushSize + 'px';
    });
    
    doodleToggle?.addEventListener('click', () => {
      state.isDrawing = !state.isDrawing;
      drawingCanvas.classList.toggle('hidden', !state.isDrawing);
      doodleToggle.classList.toggle('btn-primary', state.isDrawing);
      doodleToggle.classList.toggle('btn-secondary', !state.isDrawing);
      doodleToggle.setAttribute('aria-pressed', String(state.isDrawing));
      doodleToggleText.textContent = state.isDrawing ? 'Stop Drawing' : 'Start Drawing';
      if (state.isDrawing) {
        initDoodleCanvas();
      }
    });
    
    doodleClear?.addEventListener('click', () => {
      state.drawings = [];
      initDoodleCanvas();
      renderResultsStrip();
    });
    
    doodleUndo?.addEventListener('click', () => {
      if (state.drawings.length > 0) {
        state.drawings.pop();
        initDoodleCanvas();
        renderResultsStrip();
      }
    });
    
    // AI Labs Panel
    const aiThemePrompt = document.getElementById('ai-theme-prompt');
    const aiGenerateTheme = document.getElementById('ai-generate-theme');
    
    aiThemePrompt?.addEventListener('input', (e) => {
      state.aiThemePrompt = e.target.value;
      aiGenerateTheme.disabled = !e.target.value.trim();
    });
    
    aiGenerateTheme?.addEventListener('click', async () => {
      if (!state.aiThemePrompt.trim()) return;
      aiGenerateTheme.textContent = 'Generating...';
      aiGenerateTheme.disabled = true;
      
      // Simulate AI theme generation (in production, call an API)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate a simple theme based on prompt
      const prompt = state.aiThemePrompt.toLowerCase();
      let theme = { primary: '#3b82f6', secondary: '#64748b', accent: '#f59e0b', frames: [] };
      
      if (prompt.includes('cyber') || prompt.includes('neon') || prompt.includes('futur')) {
        theme = { primary: '#06b6d4', secondary: '#1e1b4b', accent: '#f472b6', frames: ['cyberpunk'] };
      } else if (prompt.includes('vintage') || prompt.includes('70s') || prompt.includes('retro')) {
        theme = { primary: '#d4a574', secondary: '#3d2b1f', accent: '#fef08a', frames: ['vintage'] };
      } else if (prompt.includes('kawaii') || prompt.includes('pastel') || prompt.includes('cute')) {
        theme = { primary: '#f472b6', secondary: '#fdf2f8', accent: '#a7f3d0', frames: ['korean-blush'] };
      } else if (prompt.includes('dark') || prompt.includes('midnight') || prompt.includes('moody')) {
        theme = { primary: '#1e1b4b', secondary: '#312e81', accent: '#818cf8', frames: ['korean-midnight'] };
      } else if (prompt.includes('wedding') || prompt.includes('elegant') || prompt.includes('romantic')) {
        theme = { primary: '#ec4899', secondary: '#fdf2f8', accent: '#fbbf24', frames: ['polaroid'] };
      }
      
      state.aiTheme = theme;
      applyAITheme(theme);
      
      aiGenerateTheme.textContent = 'Theme Applied!';
      setTimeout(() => {
        aiGenerateTheme.textContent = 'Generate Theme';
        aiGenerateTheme.disabled = true;
      }, 2000);
      
      playSound('success');
      showToast('AI theme applied!');
    });
    
    function applyAITheme(theme) {
      // Apply theme colors to UI elements
      document.documentElement.style.setProperty('--color-primary', theme.primary);
      document.documentElement.style.setProperty('--color-primary-hover', adjustColor(theme.primary, -20));
      document.documentElement.style.setProperty('--color-accent', theme.accent);
      
      // Apply frame style if available
      if (theme.frames.length > 0) {
        state.frameStyle = theme.frames[0];
        updateLayoutSelectorUI();
        renderResultsStrip();
      }
    }
    
    function adjustColor(color, amount) {
      const hex = color.replace('#', '');
      const num = parseInt(hex, 16);
      const r = Math.max(0, Math.min(255, (num >> 16) + amount));
      const g = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amount));
      const b = Math.max(0, Math.min(255, (num & 0x0000FF) + amount));
      return '#' + (r << 16 | g << 8 | b).toString(16).padStart(6, '0');
    }
    
    // Initialize doodle canvas
    function initDoodleCanvas() {
      if (!drawingCanvas) return;
      const resultsContainer = document.getElementById('results-strip-container');
      if (!resultsContainer) return;
      
      const rect = resultsContainer.getBoundingClientRect();
      drawingCanvas.width = rect.width;
      drawingCanvas.height = rect.height;
      drawingCanvas.style.width = rect.width + 'px';
      drawingCanvas.style.height = rect.height + 'px';
      
      const ctx = drawingCanvas.getContext('2d');
      ctx.clearRect(0, 0, drawingCanvas.width, drawingCanvas.height);
      
      // Redraw all strokes
      state.drawings.forEach(stroke => {
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = stroke.size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        stroke.points.forEach((pt, i) => {
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
      });
    }
    
    // Frame Builder functionality
    let fbState = {
      borderWidth: 10,
      borderRadius: 0,
      borderStyle: 'solid',
      bottomExt: 0,
      pattern: 'none',
      patternOpacity: 0.5,
      topText: '',
      bottomText: '',
      textColor: '#111111',
      textFont: 'Inter',
      baseFrameStyle: 'polaroid',
      communityFrames: []
    };
    
    function initFrameBuilder() {
      // Render frame style options
      renderFBFrameStyleOptions();
      // Render pattern options
      renderFBPatternOptions();
      // Set up event listeners
      setupFBEventListeners();
      // Initial preview render
      renderFBPreview();
      
      // Load community frames from localStorage
      loadFBCommunityFrames();
    }
    
    function renderFBFrameStyleOptions() {
      const container = document.getElementById('fb-frame-style-options');
      if (!container) return;
      
      const frameStyles = [
        { id: 'none', name: 'None', preview: '□' },
        { id: 'classic', name: 'Classic', preview: '▢' },
        { id: 'vintage', name: 'Vintage', preview: '⬜' },
        { id: 'polaroid', name: 'Polaroid', preview: '▭' },
        { id: 'instagram', name: 'Instagram', preview: '◻️' },
        { id: 'rounded', name: 'Rounded', preview: '⬜' },
        { id: 'square', name: 'Square', preview: '■' },
        { id: 'cinematic', name: 'Cinematic', preview: '▭' },
        { id: 'booth', name: 'Booth Strip', preview: '▮' },
        { id: 'framed', name: 'Framed', preview: '⬜' },
        { id: 'minimal', name: 'Minimal', preview: '▢' },
        { id: 'shadow', name: 'Shadow', preview: '▪' }
      ];
      
      container.innerHTML = frameStyles.map(fs => `
        <button data-style="${fs.id}" 
          class="fb-style-btn px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all whitespace-nowrap 
            ${fbState.baseFrameStyle === fs.id 
              ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white' 
              : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] hover:border-[var(--color-primary)]'}"
          aria-pressed="${fbState.baseFrameStyle === fs.id}"
          aria-label="Select ${fs.name} frame style">
          ${fs.preview} ${fs.name}
        </button>
      `).join('');
    }
    
    function renderFBPatternOptions() {
      const container = document.getElementById('fb-pattern-options');
      if (!container) return;
      
      const patterns = [
        { id: 'none', name: 'None' },
        { id: 'christmas', name: 'Christmas' },
        { id: 'wedding', name: 'Wedding' },
        { id: 'valentine', name: 'Valentine' },
        { id: 'birthday', name: 'Birthday' },
        { id: 'halloween', name: 'Halloween' },
        { id: 'newyear', name: 'New Year' },
        { id: 'summer', name: 'Summer' },
        { id: 'autumn', name: 'Autumn' },
        { id: 'everyday', name: 'Everyday' },
        { id: 'gingham', name: 'Gingham' },
        { id: 'floral', name: 'Floral' },
        { id: 'dots', name: 'Polka Dots' },
        { id: 'hearts', name: 'Hearts' },
        { id: 'daisies', name: 'Daisies' },
        { id: 'leopard', name: 'Leopard' },
        { id: 'cherries', name: 'Cherries' }
      ];
      
      container.innerHTML = patterns.map(p => `
        <button data-pattern="${p.id}" 
          class="fb-pattern-btn px-3 py-2 rounded-lg border-2 text-xs font-medium transition-all whitespace-nowrap 
            ${fbState.pattern === p.id 
              ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white' 
              : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] hover:border-[var(--color-primary)]'}"
          aria-pressed="${fbState.pattern === p.id}"
          aria-label="Select ${p.name} pattern">
          ${p.name}
        </button>
      `).join('');
    }
    
    function setupFBEventListeners() {
      // Frame style selection
      document.querySelectorAll('#fb-frame-style-options .fb-style-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          fbState.baseFrameStyle = btn.dataset.style;
          renderFBFrameStyleOptions();
          renderFBPreview();
        });
      });
      
      // Pattern selection
      document.querySelectorAll('#fb-pattern-options .fb-pattern-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          fbState.pattern = btn.dataset.pattern;
          renderFBPatternOptions();
          renderFBPreview();
        });
      });
      
      // Border width
      const borderWidthEl = document.getElementById('fb-border-width');
      const borderWidthValueEl = document.getElementById('fb-border-width-value');
      borderWidthEl?.addEventListener('input', (e) => {
        fbState.borderWidth = parseInt(e.target.value);
        borderWidthValueEl.textContent = fbState.borderWidth;
        renderFBPreview();
      });
      
      // Border radius
      const borderRadiusEl = document.getElementById('fb-border-radius');
      const borderRadiusValueEl = document.getElementById('fb-border-radius-value');
      borderRadiusEl?.addEventListener('input', (e) => {
        fbState.borderRadius = parseInt(e.target.value);
        borderRadiusValueEl.textContent = fbState.borderRadius;
        renderFBPreview();
      });
      
      // Border style
      const borderStyleEl = document.getElementById('fb-border-style');
      borderStyleEl?.addEventListener('change', (e) => {
        fbState.borderStyle = e.target.value;
        renderFBPreview();
      });
      
      // Bottom extension
      const bottomExtEl = document.getElementById('fb-bottom-ext');
      const bottomExtValueEl = document.getElementById('fb-bottom-ext-value');
      bottomExtEl?.addEventListener('input', (e) => {
        fbState.bottomExt = parseInt(e.target.value);
        bottomExtValueEl.textContent = fbState.bottomExt + 'px';
        renderFBPreview();
      });
      
      // Pattern opacity
      const patternOpacityEl = document.getElementById('fb-pattern-opacity');
      const patternOpacityValueEl = document.getElementById('fb-pattern-opacity-value');
      patternOpacityEl?.addEventListener('input', (e) => {
        fbState.patternOpacity = parseInt(e.target.value) / 100;
        patternOpacityValueEl.textContent = Math.round(fbState.patternOpacity * 100) + '%';
        renderFBPreview();
      });
      
      // Text inputs
      document.getElementById('fb-top-text')?.addEventListener('input', (e) => {
        fbState.topText = e.target.value;
        renderFBPreview();
      });
      
      document.getElementById('fb-bottom-text')?.addEventListener('input', (e) => {
        fbState.bottomText = e.target.value;
        renderFBPreview();
      });
      
      document.getElementById('fb-text-color')?.addEventListener('input', (e) => {
        fbState.textColor = e.target.value;
        renderFBPreview();
      });
      
      document.getElementById('fb-text-font')?.addEventListener('change', (e) => {
        fbState.textFont = e.target.value;
        renderFBPreview();
      });
      
      // Save frame button
      document.getElementById('fb-save-frame')?.addEventListener('click', () => {
        saveFBCustomFrame();
      });
      
      // Browse community frames
      document.getElementById('fb-load-community')?.addEventListener('click', () => {
        toggleFBCommunityGallery();
      });
      
      // Close community gallery
      document.getElementById('fb-close-community')?.addEventListener('click', () => {
        document.getElementById('fb-community-gallery')?.classList.add('hidden');
      });
    }
    
    function renderFBPreview() {
      const canvas = document.getElementById('fb-preview-canvas');
      if (!canvas) return;
      
      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      
      // Preview dimensions (aspect ratio 3:4 for photo)
      const previewWidth = 300;
      const previewHeight = 400;
      
      canvas.width = previewWidth * dpr;
      canvas.height = previewHeight * dpr;
      canvas.style.width = previewWidth + 'px';
      canvas.style.height = previewHeight + 'px';
      ctx.scale(dpr, dpr);
      
      // Clear
      ctx.clearRect(0, 0, previewWidth, previewHeight);
      
      // Draw background
      ctx.fillStyle = '#f5f5f5';
      ctx.fillRect(0, 0, previewWidth, previewHeight);
      
      // Calculate frame dimensions
      const borderW = fbState.borderWidth;
      const bottomExt = fbState.bottomExt;
      const frameWidth = previewWidth - borderW * 2;
      const frameHeight = previewHeight - borderW * 2 - bottomExt;
      const frameX = borderW;
      const frameY = borderW;
      
      // Draw frame background
      ctx.fillStyle = '#ffffff';
      drawRoundedRect(ctx, frameX, frameY, frameWidth, frameHeight, fbState.borderRadius);
      ctx.fill();
      
      // Draw border
      if (fbState.borderStyle !== 'none' && borderW > 0) {
        ctx.strokeStyle = '#333333';
        ctx.lineWidth = borderW;
        ctx.setLineDash(getLineDash(fbState.borderStyle, borderW));
        drawRoundedRect(ctx, frameX + borderW/2, frameY + borderW/2, frameWidth - borderW, frameHeight - borderW, fbState.borderRadius - borderW/2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      
      // Draw pattern
      if (fbState.pattern !== 'none') {
        drawFBPattern(ctx, frameX, frameY, frameWidth, frameHeight, fbState.borderRadius, fbState.patternOpacity);
      }
      
      // Draw bottom extension (Polaroid style)
      if (bottomExt > 0) {
        const extY = frameY + frameHeight;
        ctx.fillStyle = '#ffffff';
        drawRoundedRect(ctx, frameX, extY, frameWidth, bottomExt, 0);
        ctx.fill();
        
        if (fbState.borderStyle !== 'none' && borderW > 0) {
          ctx.strokeStyle = '#333333';
          ctx.lineWidth = borderW;
          ctx.setLineDash(getLineDash(fbState.borderStyle, borderW));
          ctx.beginPath();
          ctx.moveTo(frameX + borderW/2, extY);
          ctx.lineTo(frameX + borderW/2, extY + bottomExt);
          ctx.lineTo(frameX + frameWidth - borderW/2, extY + bottomExt);
          ctx.lineTo(frameX + frameWidth - borderW/2, extY);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        
        // Draw bottom text
        if (fbState.bottomText) {
          ctx.fillStyle = fbState.textColor;
          ctx.font = `bold ${Math.max(12, bottomExt * 0.4)}px ${fbState.textFont}`;
          ctx.textAlign = 'center';
          ctx.fillText(fbState.bottomText, previewWidth / 2, extY + bottomExt * 0.65);
        }
      }
      
      // Draw top text
      if (fbState.topText) {
        ctx.fillStyle = fbState.textColor;
        ctx.font = `bold ${Math.max(12, borderW * 0.8)}px ${fbState.textFont}`;
        ctx.textAlign = 'center';
        ctx.fillText(fbState.topText, previewWidth / 2, frameY - 5);
      }
      
      // Draw "Photo Area" placeholder
      ctx.fillStyle = '#e0e0e0';
      ctx.font = '14px Inter';
      ctx.textAlign = 'center';
      ctx.fillText('📷 Photo Area', previewWidth / 2, previewHeight / 2);
    }
    
    function drawRoundedRect(ctx, x, y, width, height, radius) {
      if (radius <= 0) {
        ctx.beginPath();
        ctx.rect(x, y, width, height);
        return;
      }
      const r = Math.min(radius, width / 2, height / 2);
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + width - r, y);
      ctx.quadraticCurveTo(x + width, y, x + width, y + r);
      ctx.lineTo(x + width, y + height - r);
      ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
      ctx.lineTo(x + r, y + height);
      ctx.quadraticCurveTo(x, y + height, x, y + height - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
    
    function getLineDash(style, width) {
      switch (style) {
        case 'dashed': return [width * 3, width * 2];
        case 'dotted': return [width, width * 2];
        case 'double': return [width, width, width * 2, width];
        default: return [];
      }
    }
    
    function drawFBPattern(ctx, x, y, width, height, radius, opacity) {
      ctx.save();
      ctx.globalAlpha = opacity;
      
      // Clip to rounded rect
      drawRoundedRect(ctx, x, y, width, height, radius);
      ctx.clip();
      
      const patternType = fbState.pattern;
      
      switch (patternType) {
        case 'dots':
          drawDotsPattern(ctx, x, y, width, height);
          break;
        case 'hearts':
          drawHeartsPattern(ctx, x, y, width, height);
          break;
        case 'daisies':
          drawDaisiesPattern(ctx, x, y, width, height);
          break;
        case 'gingham':
          drawGinghamPattern(ctx, x, y, width, height);
          break;
        case 'floral':
          drawFloralPattern(ctx, x, y, width, height);
          break;
        case 'leopard':
          drawLeopardPattern(ctx, x, y, width, height);
          break;
        case 'cherries':
          drawCherriesPattern(ctx, x, y, width, height);
          break;
        case 'christmas':
          drawChristmasPattern(ctx, x, y, width, height);
          break;
        case 'wedding':
          drawWeddingPattern(ctx, x, y, width, height);
          break;
        case 'valentine':
          drawValentinePattern(ctx, x, y, width, height);
          break;
        case 'birthday':
          drawBirthdayPattern(ctx, x, y, width, height);
          break;
        case 'halloween':
          drawHalloweenPattern(ctx, x, y, width, height);
          break;
        case 'newyear':
          drawNewYearPattern(ctx, x, y, width, height);
          break;
        case 'summer':
          drawSummerPattern(ctx, x, y, width, height);
          break;
        case 'autumn':
          drawAutumnPattern(ctx, x, y, width, height);
          break;
        case 'everyday':
          drawEverydayPattern(ctx, x, y, width, height);
          break;
      }
      
      ctx.restore();
    }
    
    // Pattern drawing functions (simplified versions for preview)
    function drawDotsPattern(ctx, x, y, w, h) {
      ctx.fillStyle = '#ec4899';
      const spacing = 20;
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          ctx.beginPath();
          ctx.arc(i, j, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    
    function drawHeartsPattern(ctx, x, y, w, h) {
      ctx.fillStyle = '#ef4444';
      const spacing = 30;
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          drawHeart(ctx, i, j, 6);
        }
      }
    }
    
    function drawHeart(ctx, x, y, size) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x - size/2, y - size/2, x - size, y + size/3, x, y + size);
      ctx.bezierCurveTo(x + size, y + size/3, x + size/2, y - size/2, x, y);
      ctx.fill();
    }
    
    function drawDaisiesPattern(ctx, x, y, w, h) {
      ctx.fillStyle = '#22c55e';
      const spacing = 25;
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          drawDaisy(ctx, i, j, 5);
        }
      }
    }
    
    function drawDaisy(ctx, x, y, size) {
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI * 2) / 8;
        const px = x + Math.cos(angle) * size;
        const py = y + Math.sin(angle) * size;
        ctx.beginPath();
        ctx.arc(px, py, size/2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(x, y, size/2, 0, Math.PI * 2);
      ctx.fill();
    }
    
    function drawGinghamPattern(ctx, x, y, w, h) {
      ctx.strokeStyle = '#6b7280';
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3;
      const spacing = 15;
      for (let i = x; i < x + w; i += spacing) {
        ctx.beginPath();
        ctx.moveTo(i, y);
        ctx.lineTo(i, y + h);
        ctx.stroke();
      }
      for (let j = y; j < y + h; j += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, j);
        ctx.lineTo(x + w, j);
        ctx.stroke();
      }
    }
    
    function drawFloralPattern(ctx, x, y, w, h) {
      ctx.fillStyle = '#f472b6';
      const spacing = 30;
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          drawFlower(ctx, i, j, 6);
        }
      }
    }
    
    function drawFlower(ctx, x, y, size) {
      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5 - Math.PI/2;
        const px = x + Math.cos(angle) * size;
        const py = y + Math.sin(angle) * size;
        ctx.beginPath();
        ctx.arc(px, py, size/1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(x, y, size/2, 0, Math.PI * 2);
      ctx.fill();
    }
    
    function drawLeopardPattern(ctx, x, y, w, h) {
      ctx.fillStyle = '#78350f';
      const spacing = 35;
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          const offsetX = (Math.random() - 0.5) * 10;
          const offsetY = (Math.random() - 0.5) * 10;
          ctx.beginPath();
          ctx.ellipse(i + offsetX, j + offsetY, 8 + Math.random() * 4, 4 + Math.random() * 3, Math.random() * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    
    function drawCherriesPattern(ctx, x, y, w, h) {
      ctx.fillStyle = '#dc2626';
      const spacing = 30;
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          ctx.beginPath();
          ctx.arc(i - 3, j, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
          ctx.arc(i + 3, j, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = '#65a30d';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(i - 3, j - 5);
          ctx.quadraticCurveTo(i, j - 10, i + 3, j - 5);
          ctx.stroke();
        }
      }
    }
    
    function drawChristmasPattern(ctx, x, y, w, h) {
      const icons = ['❄️', '🎄', '⭐', '🎁', '🔔'];
      const spacing = 35;
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          ctx.fillText(icons[Math.floor(Math.random() * icons.length)], i, j);
        }
      }
    }
    
    function drawWeddingPattern(ctx, x, y, w, h) {
      ctx.fillStyle = '#ec4899';
      const spacing = 30;
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          drawHeart(ctx, i, j, 5);
        }
      }
    }
    
    function drawValentinePattern(ctx, x, y, w, h) {
      drawHeartsPattern(ctx, x, y, w, h);
    }
    
    function drawBirthdayPattern(ctx, x, y, w, h) {
      const icons = ['🎂', '🎈', '🎉', '🎁', '🥳'];
      const spacing = 35;
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          ctx.fillText(icons[Math.floor(Math.random() * icons.length)], i, j);
        }
      }
    }
    
    function drawHalloweenPattern(ctx, x, y, w, h) {
      const icons = ['🎃', '👻', '🕷️', '🦇', '🍬'];
      const spacing = 35;
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          ctx.fillText(icons[Math.floor(Math.random() * icons.length)], i, j);
        }
      }
    }
    
    function drawNewYearPattern(ctx, x, y, w, h) {
      const icons = ['🎆', '🥂', '🎊', '✨', '2026'];
      const spacing = 35;
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          ctx.fillText(icons[Math.floor(Math.random() * icons.length)], i, j);
        }
      }
    }
    
    function drawSummerPattern(ctx, x, y, w, h) {
      const icons = ['☀️', '🌊', '🏖️', '🍉', '🕶️'];
      const spacing = 35;
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          ctx.fillText(icons[Math.floor(Math.random() * icons.length)], i, j);
        }
      }
    }
    
    function drawAutumnPattern(ctx, x, y, w, h) {
      const icons = ['🍂', '🍁', '🎃', '☕', '🧣'];
      const spacing = 35;
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          ctx.fillText(icons[Math.floor(Math.random() * icons.length)], i, j);
        }
      }
    }
    
    function drawEverydayPattern(ctx, x, y, w, h) {
      ctx.strokeStyle = '#9ca3af';
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.2;
      const spacing = 20;
      for (let i = x; i < x + w; i += spacing) {
        for (let j = y; j < y + h; j += spacing) {
          ctx.beginPath();
          ctx.arc(i, j, 2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
    
    function saveFBCustomFrame() {
      const frameData = {
        id: 'custom-' + Date.now(),
        name: 'Custom Frame ' + new Date().toLocaleDateString(),
        ...fbState,
        createdAt: new Date().toISOString()
      };
      
      fbState.communityFrames.unshift(frameData);
      if (fbState.communityFrames.length > 50) {
        fbState.communityFrames = fbState.communityFrames.slice(0, 50);
      }
      
      localStorage.setItem('snapgrid-custom-frames', JSON.stringify(fbState.communityFrames));
      renderFBCommunityFrames();
      
      // Show success feedback
      const btn = document.getElementById('fb-save-frame');
      const originalText = btn.textContent;
      btn.textContent = 'Saved! ✓';
      btn.classList.add('bg-green-600');
      setTimeout(() => {
        btn.textContent = originalText;
        btn.classList.remove('bg-green-600');
      }, 2000);
    }
    
    function loadFBCommunityFrames() {
      try {
        const saved = localStorage.getItem('snapgrid-custom-frames');
        if (saved) {
          fbState.communityFrames = JSON.parse(saved);
        }
      } catch (e) {
        console.warn('Failed to load community frames:', e);
      }
    }
    
    function toggleFBCommunityGallery() {
      const gallery = document.getElementById('fb-community-gallery');
      if (!gallery) return;
      
      if (gallery.classList.contains('hidden')) {
        renderFBCommunityFrames();
        gallery.classList.remove('hidden');
      } else {
        gallery.classList.add('hidden');
      }
    }
    
    function renderFBCommunityFrames() {
      const container = document.getElementById('fb-community-grid');
      if (!container) return;
      
      if (fbState.communityFrames.length === 0) {
        container.innerHTML = '<div class="text-center text-[var(--color-text-secondary)] py-8 px-4">No community frames yet. Be the first to create one!</div>';
        return;
      }
      
      container.innerHTML = fbState.communityFrames.map((frame, index) => `
        <button data-frame-index="${index}" 
          class="fb-community-frame flex-shrink-0 w-32 h-40 bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border)] p-2 flex flex-col items-center cursor-pointer transition-all hover:border-[var(--color-primary)] hover:shadow-lg"
          aria-label="Use ${frame.name} frame">
          <canvas class="w-full h-24 mx-auto" data-fb-preview="${frame.id}"></canvas>
          <span class="text-xs text-center mt-1 text-[var(--color-text)] truncate w-full">${frame.name}</span>
        </button>
      `).join('');
      
      // Render mini previews for each community frame
      fbState.communityFrames.forEach((frame, index) => {
        const canvas = container.querySelector(`canvas[data-fb-preview="${frame.id}"]`);
        if (canvas) renderFBCommunityMiniPreview(canvas, frame);
      });
      
      // Add click handlers
      container.querySelectorAll('.fb-community-frame').forEach(btn => {
        btn.addEventListener('click', () => {
          const index = parseInt(btn.dataset.frameIndex);
          applyFBCommunityFrame(index);
        });
      });
    }
    
    function renderFBCommunityMiniPreview(canvas, frame) {
      const ctx = canvas.getContext('2d');
      const dpr = window.devicePixelRatio || 1;
      const w = 100;
      const h = 130;
      
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.scale(dpr, dpr);
      
      // Simplified version of renderFBPreview
      ctx.fillStyle = '#f5f5f5';
      ctx.fillRect(0, 0, w, h);
      
      const borderW = Math.min(frame.borderWidth || 10, 8);
      const bottomExt = Math.min(frame.bottomExt || 0, 30);
      const frameWidth = w - borderW * 2;
      const frameHeight = h - borderW * 2 - bottomExt;
      const frameX = borderW;
      const frameY = borderW;
      
      ctx.fillStyle = '#ffffff';
      drawRoundedRect(ctx, frameX, frameY, frameWidth, frameHeight, frame.borderRadius || 0);
      ctx.fill();
      
      if (frame.borderStyle !== 'none' && borderW > 0) {
        ctx.strokeStyle = '#333333';
        ctx.lineWidth = borderW;
        ctx.setLineDash(getLineDash(frame.borderStyle, borderW));
        drawRoundedRect(ctx, frameX + borderW/2, frameY + borderW/2, frameWidth - borderW, frameHeight - borderW, (frame.borderRadius || 0) - borderW/2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      
      if (frame.pattern && frame.pattern !== 'none') {
        drawFBPattern(ctx, frameX, frameY, frameWidth, frameHeight, frame.borderRadius || 0, frame.patternOpacity || 0.5);
      }
    }
    
    function applyFBCommunityFrame(index) {
      const frame = fbState.communityFrames[index];
      if (!frame) return;
      
      fbState = { ...fbState, ...frame };
      
      // Update UI
      renderFBFrameStyleOptions();
      renderFBPatternOptions();
      document.getElementById('fb-border-width').value = fbState.borderWidth;
      document.getElementById('fb-border-width-value').textContent = fbState.borderWidth;
      document.getElementById('fb-border-radius').value = fbState.borderRadius;
      document.getElementById('fb-border-radius-value').textContent = fbState.borderRadius;
      document.getElementById('fb-border-style').value = fbState.borderStyle;
      document.getElementById('fb-bottom-ext').value = fbState.bottomExt;
      document.getElementById('fb-bottom-ext-value').textContent = fbState.bottomExt + 'px';
      document.getElementById('fb-pattern-opacity').value = Math.round(fbState.patternOpacity * 100);
      document.getElementById('fb-pattern-opacity-value').textContent = Math.round(fbState.patternOpacity * 100) + '%';
      document.getElementById('fb-top-text').value = fbState.topText || '';
      document.getElementById('fb-bottom-text').value = fbState.bottomText || '';
      document.getElementById('fb-text-color').value = fbState.textColor;
      document.getElementById('fb-text-font').value = fbState.textFont;
      
      renderFBPreview();
      
      // Close gallery
      document.getElementById('fb-community-gallery')?.classList.add('hidden');
      
      // Also apply to the main frame selection
      state.frame = fbState.baseFrameStyle;
      state.frameColor = 'white';
      state.framePattern = fbState.pattern;
      renderFrameOptions();
      renderFramePatternOptions();
      renderResultsStrip();
    }
    
    // Drawing event handlers
    let isDrawing = false;
    let currentStroke = null;
    
    drawingCanvas?.addEventListener('pointerdown', (e) => {
      if (!state.isDrawing) return;
      isDrawing = true;
      const rect = drawingCanvas.getBoundingClientRect();
      currentStroke = {
        color: state.drawingColor,
        size: state.drawingBrushSize,
        points: [{ x: e.clientX - rect.left, y: e.clientY - rect.top }]
      };
    });
    
    drawingCanvas?.addEventListener('pointermove', (e) => {
      if (!isDrawing || !currentStroke) return;
      const rect = drawingCanvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      currentStroke.points.push({ x, y });
      
      // Draw in real-time
      const ctx = drawingCanvas.getContext('2d');
      ctx.strokeStyle = currentStroke.color;
      ctx.lineWidth = currentStroke.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const lastPt = currentStroke.points[currentStroke.points.length - 2];
      if (lastPt) {
        ctx.beginPath();
        ctx.moveTo(lastPt.x, lastPt.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      }
    });
    
    drawingCanvas?.addEventListener('pointerup', () => {
      if (isDrawing && currentStroke) {
        state.drawings.push(currentStroke);
        currentStroke = null;
        isDrawing = false;
        renderResultsStrip();
      }
    });
    
    drawingCanvas?.addEventListener('pointerleave', () => {
      if (isDrawing && currentStroke) {
        state.drawings.push(currentStroke);
        currentStroke = null;
        isDrawing = false;
        renderResultsStrip();
      }
    });
    
    // Pose Challenges Modal
    const poseModal = document.getElementById('pose-modal');
    const closePoseModal = document.getElementById('close-pose-modal');
    const poseCategoryTabs = document.getElementById('pose-category-tabs');
    const poseChallengesGrid = document.getElementById('pose-challenges-grid');
    
    // Add pose challenge button to results panel (we'll do this in HTML)
    // For now, let's add keyboard shortcut 'P' for pose challenges
    document.addEventListener('keydown', (e) => {
      if (e.code === 'KeyP' && !controlsPanel.classList.contains('hidden') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        openPoseModal();
      }
    });
    
    closePoseModal?.addEventListener('click', () => {
      closeModal(poseModal);
    });
    
    poseModal?.addEventListener('click', (e) => {
      if (e.target === poseModal) closeModal(poseModal);
    });
    
    function openPoseModal() {
      openModal(poseModal);
      renderPoseCategories();
      // Default to first category
      const firstCategory = Object.keys(poseCategories)[0];
      renderPoseChallenges(firstCategory);
    }
    
    function renderPoseCategories() {
      if (!poseCategoryTabs) return;
      poseCategoryTabs.innerHTML = Object.entries(poseCategories).map(([id, cat]) => `
        <button data-category="${id}" class="px-3 py-1.5 text-sm rounded-lg border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors whitespace-nowrap ${id === Object.keys(poseCategories)[0] ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' : 'text-[var(--color-text)]'}">${cat.icon} ${cat.name}</button>
      `).join('');
      
      poseCategoryTabs.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          const categoryId = btn.dataset.category;
          renderPoseChallenges(categoryId);
          poseCategoryTabs.querySelectorAll('button').forEach(b => {
            b.classList.toggle('bg-[var(--color-primary)]', b.dataset.category === categoryId);
            b.classList.toggle('text-white', b.dataset.category === categoryId);
            b.classList.toggle('text-[var(--color-text)]', b.dataset.category !== categoryId);
            b.classList.toggle('border-[var(--color-primary)]', b.dataset.category === categoryId);
            b.classList.toggle('border-[var(--color-border)]', b.dataset.category !== categoryId);
          });
        });
      });
    }
    
    function renderPoseChallenges(categoryId) {
      if (!poseChallengesGrid) return;
      const category = poseCategories[categoryId];
      if (!category) return;
      
      poseChallengesGrid.innerHTML = category.challenges.map(challenge => `
        <div class="bg-[var(--color-bg-secondary)] rounded-xl p-4 border border-[var(--color-border)] cursor-pointer hover:border-[var(--color-primary)] transition-colors" data-challenge='${JSON.stringify(challenge).replace(/'/g, '&apos;')}' data-category="${categoryId}">
          <div class="font-medium text-sm text-[var(--color-text)] mb-2">${challenge.name}</div>
          <div class="flex flex-wrap gap-1">
            ${challenge.poses.map(pose => `<span class="text-xs px-2 py-1 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full">${pose}</span>`).join('')}
          </div>
        </div>
      `).join('');
      
      poseChallengesGrid.querySelectorAll('[data-challenge]').forEach(el => {
        el.addEventListener('click', () => {
          const challenge = JSON.parse(el.dataset.challenge.replace(/&apos;/g, "'"));
          applyPoseChallenge(challenge);
        });
      });
    }
    
    function applyPoseChallenge(challenge) {
      // Set the layout to match the number of poses
      const poseCount = challenge.poses.length;
      let targetLayout = 'classic';
      
      // Find a layout that matches the pose count
      for (const [id, layout] of Object.entries(layouts)) {
        if (layout.shots === poseCount && !layout.animated) {
          targetLayout = id;
          break;
        }
      }
      
      state.layout = targetLayout;
      state.totalShots = poseCount;
      totalShotsEl.textContent = state.totalShots;
      updateLayoutSelectorUI();
      
      // Show the poses as guidance
      alert(`Pose Challenge: ${challenge.name}\n\nFollow these ${poseCount} poses:\n${challenge.poses.map((p, i) => `${i + 1}. ${p}`).join('\n')}\n\nLayout set to ${layouts[targetLayout].name} (${poseCount} shots).`);
      
      poseModal.classList.add('hidden');
    }
    
    // Share Modal
    const shareModal = document.getElementById('share-modal');
    const closeShareModal = document.getElementById('close-share-modal');
    
    closeShareModal?.addEventListener('click', () => {
      shareModal.classList.add('hidden');
    });
    
    shareModal?.addEventListener('click', (e) => {
      if (e.target === shareModal) shareModal.classList.add('hidden');
    });
    
    // Share modal buttons
    const shareNativeBtn = document.getElementById('share-native');
    const shareCopyImageBtn = document.getElementById('share-copy-image');
    const shareCopyLinkBtn = document.getElementById('share-copy-link');
    const shareDownloadBtn = document.getElementById('share-download');
    const shareGifBtn = document.getElementById('share-gif');
    
    shareNativeBtn?.addEventListener('click', async () => {
      shareModal.classList.add('hidden');
      await shareResults();
    });
    
    shareCopyImageBtn?.addEventListener('click', async () => {
      try {
        const canvas = state.cardMode ? await composeCardsCanvas() : await composeStripCanvas();
        const blob = await canvasToBlob(canvas);
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        playSound('success');
        showToast('Image copied to clipboard!');
      } catch (err) {
        console.error('Copy image failed:', err);
        showToast('Failed to copy image');
      }
      shareModal.classList.add('hidden');
    });
    
    shareCopyLinkBtn?.addEventListener('click', () => {
      navigator.clipboard.writeText(window.location.href);
      playSound('success');
      showToast('Link copied!');
      shareModal.classList.add('hidden');
    });
    
    shareDownloadBtn?.addEventListener('click', () => {
      shareModal.classList.add('hidden');
      downloadStrip();
    });
    
    shareGifBtn?.addEventListener('click', () => {
      shareModal.classList.add('hidden');
      state.downloadFormat = 'gif';
      downloadStrip();
    });
    
    // ==================== MULTIPLAYER / REMOTE BOOTH (WebRTC) ====================
    
    // Multiplayer DOM Elements
    const multiplayerToggleBtn = document.getElementById('multiplayer-toggle-btn');
    const multiplayerModal = document.getElementById('multiplayer-modal');
    const closeMultiplayerModal = document.getElementById('close-multiplayer-modal');
    const multiplayerContent = document.getElementById('multiplayer-content');
    const multiplayerCreateView = document.getElementById('multiplayer-create-view');
    const multiplayerJoinView = document.getElementById('multiplayer-join-view');
    const multiplayerWaitingView = document.getElementById('multiplayer-waiting-view');
    const multiplayerActiveView = document.getElementById('multiplayer-active-view');
    const multiplayerNameInput = document.getElementById('multiplayer-name');
    const multiplayerCountSelect = document.getElementById('multiplayer-count');
    const multiplayerCreateBtn = document.getElementById('multiplayer-create-btn');
    const multiplayerJoinNameInput = document.getElementById('multiplayer-join-name');
    const multiplayerRoomCodeInput = document.getElementById('multiplayer-room-code');
    const multiplayerJoinBtn = document.getElementById('multiplayer-join-btn');
    const multiplayerBackToCreateBtn = document.getElementById('multiplayer-back-to-create');
    const multiplayerRoomCodeDisplay = document.getElementById('multiplayer-room-code-display');
    const multiplayerInviteLinkInput = document.getElementById('multiplayer-invite-link');
    const multiplayerCopyLinkBtn = document.getElementById('multiplayer-copy-link');
    const multiplayerQrBtn = document.getElementById('multiplayer-qr-btn');
    const multiplayerParticipantCount = document.getElementById('multiplayer-participant-count');
    const multiplayerMaxParticipants = document.getElementById('multiplayer-max-participants');
    const multiplayerParticipantsList = document.getElementById('multiplayer-participants-list');
    const multiplayerStartBtn = document.getElementById('multiplayer-start-btn');
    const multiplayerLeaveBtn = document.getElementById('multiplayer-leave-btn');
    const multiplayerActiveRoomCode = document.getElementById('multiplayer-active-room-code');
    const multiplayerActiveCount = document.getElementById('multiplayer-active-count');
    const multiplayerPeerPreviews = document.getElementById('multiplayer-peer-previews');
    const multiplayerEndBtn = document.getElementById('multiplayer-end-btn');
    const multiplayerSessionStatus = document.getElementById('multiplayer-session-status');
    const multiplayerQrModal = document.getElementById('multiplayer-qr-modal');
    const closeMultiplayerQrModal = document.getElementById('close-multiplayer-qr-modal');
    const multiplayerQrCode = document.getElementById('multiplayer-qr-code');
    const multiplayerQrRoomCode = document.getElementById('multiplayer-qr-room-code');
    
    // WebRTC Configuration
    const RTC_CONFIG = {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
      ],
      iceCandidatePoolSize: 10,
    };
    
    // Simple signaling using BroadcastChannel (works for same-origin tabs)
    // For production, use a proper signaling server (WebSocket, Firebase, etc.)
    const SIGNALING_CHANNEL_NAME = 'snapgrid-multiplayer-signaling';
    let signalingChannel = null;
    
    function initSignalingChannel() {
      if (signalingChannel) return signalingChannel;
      
      try {
        signalingChannel = new BroadcastChannel(SIGNALING_CHANNEL_NAME);
        signalingChannel.onmessage = handleSignalingMessage;
        console.log('[Multiplayer] Signaling channel initialized');
      } catch (e) {
        console.warn('[Multiplayer] BroadcastChannel not available, using localStorage fallback');
        // Fallback to localStorage polling for signaling
        initLocalStorageSignaling();
      }
      return signalingChannel;
    }
    
    function initLocalStorageSignaling() {
      // Poll localStorage for signaling messages
      window.addEventListener('storage', (e) => {
        if (e.key && e.key.startsWith('snapgrid-signal-')) {
          try {
            const message = JSON.parse(e.newValue);
            if (message && message.targetRoom === state.multiplayerRoomCode) {
              handleSignalingMessage({ data: message });
            }
            // Clear after processing
            localStorage.removeItem(e.key);
          } catch (err) {
            console.error('[Multiplayer] Failed to parse signaling message:', err);
          }
        }
      });
    }
    
    function sendSignalingMessage(message) {
      const fullMessage = {
        ...message,
        targetRoom: state.multiplayerRoomCode,
        senderId: state.multiplayerPeerId || generatePeerId(),
        timestamp: Date.now(),
      };
      
      if (signalingChannel) {
        signalingChannel.postMessage(fullMessage);
      } else {
        // localStorage fallback
        const key = `snapgrid-signal-${fullMessage.targetRoom}-${fullMessage.timestamp}-${Math.random().toString(36).substr(2, 9)}`;
        localStorage.setItem(key, JSON.stringify(fullMessage));
      }
    }
    
    function generatePeerId() {
      return 'peer_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
    }
    
    function generateRoomCode() {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // No confusing chars
      let code = '';
      for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return code;
    }
    
    function handleSignalingMessage(event) {
      const message = event.data;
      if (!message || message.targetRoom !== state.multiplayerRoomCode) return;
      if (message.senderId === state.multiplayerPeerId) return; // Ignore own messages
      
      console.log('[Multiplayer] Received signaling message:', message.type, message.senderId);
      
      switch (message.type) {
        case 'offer':
          handleOffer(message);
          break;
        case 'answer':
          handleAnswer(message);
          break;
        case 'candidate':
          handleCandidate(message);
          break;
        case 'join':
          handlePeerJoin(message);
          break;
        case 'leave':
          handlePeerLeave(message);
          break;
        case 'start-countdown':
          handleStartCountdown(message);
          break;
        case 'capture':
          handleRemoteCapture(message);
          break;
        case 'photo-data':
          handlePeerPhoto(message);
          break;
        case 'end-session':
          handleEndSession(message);
          break;
      }
    }
    
    async function handleOffer(message) {
      const peerId = message.senderId;
      let peer = state.multiplayerPeers.get(peerId);
      
      if (!peer) {
        peer = await createPeerConnection(peerId, false);
        state.multiplayerPeers.set(peerId, peer);
      }
      
      try {
        await peer.pc.setRemoteDescription(new RTCSessionDescription(message.offer));
        const answer = await peer.pc.createAnswer();
        await peer.pc.setLocalDescription(answer);
        
        sendSignalingMessage({
          type: 'answer',
          answer: peer.pc.localDescription,
          targetPeer: peerId,
        });
        
        // Send any pending candidates
        const pending = state.multiplayerPendingCandidates.get(peerId) || [];
        for (const candidate of pending) {
          sendSignalingMessage({
            type: 'candidate',
            candidate,
            targetPeer: peerId,
          });
        }
        state.multiplayerPendingCandidates.delete(peerId);
        
      } catch (err) {
        console.error('[Multiplayer] Failed to handle offer:', err);
      }
    }
    
    async function handleAnswer(message) {
      const peerId = message.senderId;
      const peer = state.multiplayerPeers.get(peerId);
      
      if (!peer) return;
      
      try {
        await peer.pc.setRemoteDescription(new RTCSessionDescription(message.answer));
        
        // Send any pending candidates
        const pending = state.multiplayerPendingCandidates.get(peerId) || [];
        for (const candidate of pending) {
          sendSignalingMessage({
            type: 'candidate',
            candidate,
            targetPeer: peerId,
          });
        }
        state.multiplayerPendingCandidates.delete(peerId);
        
      } catch (err) {
        console.error('[Multiplayer] Failed to handle answer:', err);
      }
    }
    
    async function handleCandidate(message) {
      const peerId = message.senderId;
      const peer = state.multiplayerPeers.get(peerId);
      
      if (!peer || !peer.pc) {
        // Queue for later
        const pending = state.multiplayerPendingCandidates.get(peerId) || [];
        pending.push(message.candidate);
        state.multiplayerPendingCandidates.set(peerId, pending);
        return;
      }
      
      try {
        await peer.pc.addIceCandidate(new RTCIceCandidate(message.candidate));
      } catch (err) {
        console.error('[Multiplayer] Failed to add ICE candidate:', err);
      }
    }
    
    function handlePeerJoin(message) {
      const peerId = message.senderId;
      const peerName = message.name;
      
      if (state.multiplayerRole === 'host') {
        // Host creates connection to new peer
        createPeerConnection(peerId, true).then(peer => {
          peer.name = peerName;
          state.multiplayerPeers.set(peerId, peer);
          updateParticipantsUI();
          
          // Create offer for the new peer
          return peer.pc.createOffer();
        }).then(offer => {
          if (offer) {
            const peer = state.multiplayerPeers.get(peerId);
            if (peer) {
              return peer.pc.setLocalDescription(offer);
            }
          }
        }).then(() => {
          const peer = state.multiplayerPeers.get(peerId);
          if (peer && peer.pc.localDescription) {
            sendSignalingMessage({
              type: 'offer',
              offer: peer.pc.localDescription,
              targetPeer: peerId,
            });
          }
        });
      }
      
      updateParticipantsUI();
    }
    
    function handlePeerLeave(message) {
      const peerId = message.senderId;
      const peer = state.multiplayerPeers.get(peerId);
      
      if (peer) {
        if (peer.pc) peer.pc.close();
        if (peer.videoEl) peer.videoEl.remove();
        state.multiplayerPeers.delete(peerId);
      }
      
      updateParticipantsUI();
      
      if (state.multiplayerRole === 'peer') {
        // Peer lost host - end session
        leaveMultiplayerSession();
        showToast('Host left the session');
      }
    }
    
    function handleStartCountdown(message) {
      if (state.multiplayerRole === 'peer') {
        // Start synchronized countdown
        state.multiplayerCountdownSync = message.countdownSeconds;
        startSynchronizedCountdown(message.countdownSeconds);
      }
    }
    
    function handleRemoteCapture(message) {
      if (state.multiplayerRole === 'peer') {
        // Trigger capture on peer
        capturePhoto();
      }
    }
    
    function handlePeerPhoto(message) {
      const peerId = message.senderId;
      state.multiplayerPeerPhotos.set(peerId, message.photoData);
      
      // Check if all photos received
      const expectedCount = state.multiplayerMaxPeers;
      if (state.multiplayerPeerPhotos.size >= expectedCount - 1) { // -1 for local
        composeMultiplayerStrip();
      }
    }
    
    function handleEndSession(message) {
      leaveMultiplayerSession();
      showToast('Session ended by host');
    }
    
    async function createPeerConnection(peerId, isInitiator) {
      const pc = new RTCPeerConnection(RTC_CONFIG);
      
      // Add local stream tracks
      if (state.multiplayerLocalStream) {
        state.multiplayerLocalStream.getTracks().forEach(track => {
          pc.addTrack(track, state.multiplayerLocalStream);
        });
      }
      
      // Handle incoming stream
      pc.ontrack = (event) => {
        const peer = state.multiplayerPeers.get(peerId);
        if (peer && event.streams[0]) {
          peer.stream = event.streams[0];
          if (peer.videoEl) {
            peer.videoEl.srcObject = event.streams[0];
          }
        }
      };
      
      // Handle ICE candidates
      pc.onicecandidate = (event) => {
        if (event.candidate) {
          sendSignalingMessage({
            type: 'candidate',
            candidate: event.candidate.toJSON(),
            targetPeer: peerId,
          });
        }
      };
      
      // Connection state
      pc.onconnectionstatechange = () => {
        console.log(`[Multiplayer] Connection state with ${peerId}:`, pc.connectionState);
        if (pc.connectionState === 'connected') {
          updatePeerStatus(peerId, 'connected');
        } else if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed') {
          updatePeerStatus(peerId, 'disconnected');
        }
      };
      
      const peer = { pc, stream: null, name: '', videoEl: null, isHost: isInitiator };
      return peer;
    }
    
    function updatePeerStatus(peerId, status) {
      const peer = state.multiplayerPeers.get(peerId);
      if (!peer) return;
      
      if (peer.videoEl) {
        const statusEl = peer.videoEl.parentElement.querySelector('.peer-status');
        if (statusEl) {
          statusEl.textContent = status;
          statusEl.className = 'peer-status text-xs px-2 py-1 rounded-full ' + 
            (status === 'connected' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400');
        }
      }
    }
    
    // Multiplayer UI Functions
    function openMultiplayerModal() {
      if (!multiplayerModal) return;
      
      // Reset to create view
      showMultiplayerView('create');
      openModal(multiplayerModal);
      
      // Pre-fill name if available
      if (state.multiplayerName) {
        multiplayerNameInput.value = state.multiplayerName;
      }
    }
    
    function closeMultiplayerModal() {
      if (multiplayerModal) closeModal(multiplayerModal);
      if (multiplayerQrModal) closeModal(multiplayerQrModal);
    }
    
    function showMultiplayerView(view) {
      const views = ['create', 'join', 'waiting', 'active'];
      views.forEach(v => {
        const el = document.getElementById(`multiplayer-${v}-view`);
        if (el) el.classList.toggle('hidden', v !== view);
      });
    }
    
    // Multiplayer Toggle Button
    multiplayerToggleBtn?.addEventListener('click', () => {
      if (state.multiplayerMode) {
        // Already in multiplayer - show active session or end
        if (state.multiplayerRole === 'host') {
          openMultiplayerModal();
        } else {
          showToast('You are in a remote session. Ask the host to end it.');
        }
      } else {
        openMultiplayerModal();
      }
    });
    
    closeMultiplayerModal?.addEventListener('click', closeMultiplayerModal);
    multiplayerModal?.addEventListener('click', (e) => {
      if (e.target === multiplayerModal) closeMultiplayerModal();
    });
    
    closeMultiplayerQrModal?.addEventListener('click', () => {
      closeModal(multiplayerQrModal);
    });
    multiplayerQrModal?.addEventListener('click', (e) => {
      if (e.target === multiplayerQrModal) closeModal(multiplayerQrModal);
    });
    
    // Create Room
    multiplayerCreateBtn?.addEventListener('click', async () => {
      const name = multiplayerNameInput.value.trim();
      if (!name) {
        showToast('Please enter your name');
        multiplayerNameInput.focus();
        return;
      }
      
      const maxPeers = parseInt(multiplayerCountSelect.value);
      if (maxPeers < 2 || maxPeers > 4) {
        showToast('Invalid participant count');
        return;
      }
      
      state.multiplayerName = name;
      state.multiplayerMaxPeers = maxPeers;
      state.multiplayerRole = 'host';
      state.multiplayerRoomCode = generateRoomCode();
      state.multiplayerPeerId = generatePeerId();
      
      // Initialize signaling
      initSignalingChannel();
      
      // Get local camera stream
      try {
        state.multiplayerLocalStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
      } catch (err) {
        console.error('[Multiplayer] Failed to get camera:', err);
        showToast('Camera access required for remote booth');
        return;
      }
      
      // Update UI
      multiplayerRoomCodeDisplay.textContent = state.multiplayerRoomCode;
      multiplayerMaxParticipants.textContent = maxPeers;
      multiplayerInviteLinkInput.value = `${window.location.origin}${window.location.pathname}?room=${state.multiplayerRoomCode}`;
      
      showMultiplayerView('waiting');
      updateParticipantsUI();
      
      // Listen for room parameter in URL for direct joins
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('room') === state.multiplayerRoomCode) {
        // Someone joined via link
        console.log('[Multiplayer] Join via URL detected');
      }
      
      showToast(`Room created! Code: ${state.multiplayerRoomCode}`);
    });
    
    // Join Room
    multiplayerJoinBtn?.addEventListener('click', async () => {
      const name = multiplayerJoinNameInput.value.trim();
      const roomCode = multiplayerRoomCodeInput.value.trim().toUpperCase();
      
      if (!name) {
        showToast('Please enter your name');
        multiplayerJoinNameInput.focus();
        return;
      }
      
      if (!roomCode || roomCode.length !== 6) {
        showToast('Please enter a valid 6-character room code');
        multiplayerRoomCodeInput.focus();
        return;
      }
      
      state.multiplayerName = name;
      state.multiplayerRole = 'peer';
      state.multiplayerRoomCode = roomCode;
      state.multiplayerPeerId = generatePeerId();
      
      // Initialize signaling
      initSignalingChannel();
      
      // Get local camera stream
      try {
        state.multiplayerLocalStream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
      } catch (err) {
        console.error('[Multiplayer] Failed to get camera:', err);
        showToast('Camera access required for remote booth');
        return;
      }
      
      // Send join message
      sendSignalingMessage({
        type: 'join',
        name: state.multiplayerName,
      });
      
      showMultiplayerView('waiting');
      showToast(`Joining room ${roomCode}...`);
    });
    
    multiplayerBackToCreateBtn?.addEventListener('click', () => {
      showMultiplayerView('create');
    });
    
    // Copy Invite Link
    multiplayerCopyLinkBtn?.addEventListener('click', () => {
      navigator.clipboard.writeText(multiplayerInviteLinkInput.value);
      showToast('Invite link copied!');
    });
    
    // Show QR Code
    multiplayerQrBtn?.addEventListener('click', () => {
      if (!multiplayerQrCode || !state.multiplayerRoomCode) return;
      
      const inviteUrl = `${window.location.origin}${window.location.pathname}?room=${state.multiplayerRoomCode}`;
      
      // Generate QR code using a simple approach
      multiplayerQrCode.innerHTML = '';
      const qrSize = 200;
      
      // Use QRCode.js if available, otherwise generate via API
      if (window.QRCode) {
        new window.QRCode(multiplayerQrCode, {
          text: inviteUrl,
          width: qrSize,
          height: qrSize,
          colorDark: '#000000',
          colorLight: '#ffffff',
          correctLevel: window.QRCode.CorrectLevel.H,
        });
      } else {
        // Fallback: use Google Charts API
        const qrUrl = `https://chart.googleapis.com/chart?cht=qr&chl=${encodeURIComponent(inviteUrl)}&chs=${qrSize}x${qrSize}&choe=UTF-8`;
        multiplayerQrCode.innerHTML = `<img src="${qrUrl}" alt="QR Code" class="mx-auto" width="${qrSize}" height="${qrSize}">`;
      }
      
      multiplayerQrRoomCode.textContent = state.multiplayerRoomCode;
      multiplayerQrModal.classList.remove('hidden');
    });
    
    // Leave Room
    multiplayerLeaveBtn?.addEventListener('click', () => {
      leaveMultiplayerSession();
      closeMultiplayerModal();
    });
    
    // Start Booth (Host only)
    multiplayerStartBtn?.addEventListener('click', async () => {
      if (state.multiplayerRole !== 'host') return;
      
      const peerCount = state.multiplayerPeers.size + 1; // +1 for host
      if (peerCount < 2) {
        showToast('Wait for at least one more person to join');
        return;
      }
      
      // Notify all peers to start
      sendSignalingMessage({
        type: 'start-session',
      });
      
      // Switch to active view
      showMultiplayerView('active');
      multiplayerActiveRoomCode.textContent = state.multiplayerRoomCode;
      multiplayerActiveCount.textContent = peerCount;
      
      // Show peer previews
      renderPeerPreviews();
      
      // Start the booth for host
      state.multiplayerMode = true;
      multiplayerToggleBtn.classList.add('bg-[var(--color-primary)]', 'text-white');
      multiplayerToggleBtn.setAttribute('aria-pressed', 'true');
      
      // Hide camera controls, show multiplayer session
      closeMultiplayerModal();
      
      // Start camera for host
      await startCamera();
      
      showToast('Session started! All cameras are live.');
    });
    
    // End Session (Host only)
    multiplayerEndBtn?.addEventListener('click', () => {
      if (state.multiplayerRole !== 'host') return;
      
      sendSignalingMessage({
        type: 'end-session',
      });
      
      leaveMultiplayerSession();
      showToast('Session ended');
    });
    
    function renderPeerPreviews() {
      if (!multiplayerPeerPreviews) return;
      
      multiplayerPeerPreviews.innerHTML = '';
      
      // Host's own preview
      const hostPreview = createPeerPreview(state.multiplayerPeerId, state.multiplayerName + ' (You)', true);
      multiplayerPeerPreviews.appendChild(hostPreview);
      
      // Peer previews
      state.multiplayerPeers.forEach((peer, peerId) => {
        const preview = createPeerPreview(peerId, peer.name, false, peer.videoEl);
        multiplayerPeerPreviews.appendChild(preview);
      });
    }
    
    function createPeerPreview(peerId, name, isLocal, videoEl = null) {
      const div = document.createElement('div');
      div.className = 'relative bg-black rounded-lg overflow-hidden aspect-[3/4]';
      div.dataset.peerId = peerId;
      
      const video = document.createElement('video');
      video.className = 'w-full h-full object-cover';
      video.playsInline = true;
      video.muted = true;
      video.autoplay = true;
      
      if (isLocal && state.multiplayerLocalStream) {
        video.srcObject = state.multiplayerLocalStream;
      } else if (videoEl) {
        video.srcObject = videoEl.srcObject;
      }
      
      div.appendChild(video);
      
      // Name overlay
      const nameOverlay = document.createElement('div');
      nameOverlay.className = 'absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 text-white text-xs text-center';
      nameOverlay.textContent = name;
      div.appendChild(nameOverlay);
      
      // Status indicator
      const status = document.createElement('span');
      status.className = 'peer-status absolute top-2 right-2 text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400';
      status.textContent = 'connecting...';
      div.appendChild(status);
      
      return div;
    }
    
    function updateParticipantsUI() {
      if (!multiplayerParticipantsList || !multiplayerParticipantCount) return;
      
      const count = state.multiplayerPeers.size + 1; // +1 for self
      multiplayerParticipantCount.textContent = count;
      
      multiplayerParticipantsList.innerHTML = '';
      
      // Self
      const selfDiv = document.createElement('div');
      selfDiv.className = 'flex items-center gap-2 p-2 bg-[var(--color-bg-secondary)] rounded-lg';
      selfDiv.innerHTML = `
        <div class="w-8 h-8 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white text-sm font-medium">${state.multiplayerName.charAt(0).toUpperCase()}</div>
        <span class="text-sm font-medium text-[var(--color-text)]">${state.multiplayerName} (You)</span>
        <span class="ml-auto text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded-full">Host</span>
      `;
      multiplayerParticipantsList.appendChild(selfDiv);
      
      // Peers
      state.multiplayerPeers.forEach((peer, peerId) => {
        const peerDiv = document.createElement('div');
        peerDiv.className = 'flex items-center gap-2 p-2 bg-[var(--color-bg-secondary)] rounded-lg';
        peerDiv.dataset.peerId = peerId;
        peerDiv.innerHTML = `
          <div class="w-8 h-8 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center text-[var(--color-primary)] text-sm font-medium">${peer.name?.charAt(0).toUpperCase() || '?'}</div>
          <span class="text-sm text-[var(--color-text)]">${peer.name || 'Connecting...'}</span>
          <span class="ml-auto text-xs px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full peer-status">connecting...</span>
        `;
        multiplayerParticipantsList.appendChild(peerDiv);
      });
      
      // Enable start button if enough participants
      if (multiplayerStartBtn) {
        multiplayerStartBtn.disabled = count < 2;
      }
    }
    
    function leaveMultiplayerSession() {
      // Close all peer connections
      state.multiplayerPeers.forEach((peer, peerId) => {
        if (peer.pc) peer.pc.close();
        if (peer.videoEl) peer.videoEl.remove();
      });
      state.multiplayerPeers.clear();
      
      // Stop local stream
      if (state.multiplayerLocalStream) {
        state.multiplayerLocalStream.getTracks().forEach(track => track.stop());
        state.multiplayerLocalStream = null;
      }
      
      // Reset state
      state.multiplayerMode = false;
      state.multiplayerRole = null;
      state.multiplayerRoomCode = '';
      state.multiplayerPeerPhotos.clear();
      state.multiplayerCountdownSync = null;
      state.multiplayerCapturing = false;
      
      // Reset UI
      multiplayerToggleBtn.classList.remove('bg-[var(--color-primary)]', 'text-white');
      multiplayerToggleBtn.setAttribute('aria-pressed', 'false');
      
      // Close signaling
      if (signalingChannel) {
        signalingChannel.close();
        signalingChannel = null;
      }
    }
    
    // Synchronized Countdown
    async function startSynchronizedCountdown(seconds) {
      if (state.multiplayerCapturing) return;
      state.multiplayerCapturing = true;
      
      const countdownOverlay = document.getElementById('countdown-overlay');
      if (!countdownOverlay) return;
      
      countdownOverlay.classList.remove('hidden');
      const countdownText = countdownOverlay.querySelector('div');
      
      for (let i = seconds; i > 0; i--) {
        if (countdownText) countdownText.textContent = i;
        playSound('shutter');
        await new Promise(r => setTimeout(r, 1000));
      }
      
      countdownOverlay.classList.add('hidden');
      
      // Capture photo
      await capturePhoto();
      
      // Send photo to peers
      const canvas = document.createElement('canvas');
      const video = document.getElementById('camera-display');
      if (video && video.videoWidth) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        if (state.mirror) {
          ctx.translate(canvas.width, 0);
          ctx.scale(-1, 1);
        }
        ctx.drawImage(video, 0, 0);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        
        const photoData = canvas.toDataURL('image/png');
        
        // Send to all peers
        sendSignalingMessage({
          type: 'photo-data',
          photoData,
        });
        
        // Store locally
        state.multiplayerPeerPhotos.set(state.multiplayerPeerId, photoData);
      }
      
      state.multiplayerCapturing = false;
    }
    
    async function composeMultiplayerStrip() {
      // Collect all photos
      const photos = [];
      
      // Add host photo first
      const hostPhoto = state.multiplayerPeerPhotos.get(state.multiplayerPeerId);
      if (hostPhoto) photos.push({ peerId: state.multiplayerPeerId, data: hostPhoto, name: state.multiplayerName });
      
      // Add peer photos in order of joining
      state.multiplayerPeers.forEach((peer, peerId) => {
        const photoData = state.multiplayerPeerPhotos.get(peerId);
        if (photoData) {
          photos.push({ peerId, data: photoData, name: peer.name });
        }
      });
      
      if (photos.length < 2) return;
      
      // Create composite strip
      const stripCanvas = document.createElement('canvas');
      const photoWidth = 400;
      const photoHeight = 400;
      const gap = 10;
      const border = 20;
      
      stripCanvas.width = photos.length * photoWidth + (photos.length - 1) * gap + border * 2;
      stripCanvas.height = photoHeight + border * 2;
      
      const ctx = stripCanvas.getContext('2d');
      
      // Background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, stripCanvas.width, stripCanvas.height);
      
      // Draw photos
      for (let i = 0; i < photos.length; i++) {
        const img = new Image();
        img.src = photos[i].data;
        await new Promise(resolve => { img.onload = resolve; });
        
        const x = border + i * (photoWidth + gap);
        const y = border;
        
        ctx.drawImage(img, x, y, photoWidth, photoHeight);
        
        // Name label
        ctx.fillStyle = '#333333';
        ctx.font = '14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(photos[i].name, x + photoWidth / 2, y + photoHeight + 20);
      }
      
      // Convert to blob and download
      const blob = await new Promise(resolve => stripCanvas.toBlob(resolve, 'image/png'));
      const url = URL.createObjectURL(blob);
      
      const a = document.createElement('a');
      a.href = url;
      a.download = `snapgrid-multiplayer-${state.multiplayerRoomCode}-${Date.now()}.png`;
      a.click();
      URL.revokeObjectURL(url);
      
      showToast(`Multiplayer strip saved! (${photos.length} people)`);
      
      // Reset for next round
      state.multiplayerPeerPhotos.clear();
    }
    
    // Handle room code from URL
    const urlParams = new URLSearchParams(window.location.search);
    const roomParam = urlParams.get('room');
    if (roomParam && roomParam.length === 6) {
      // Auto-fill join form
      multiplayerRoomCodeInput.value = roomParam.toUpperCase();
      multiplayerJoinNameInput.focus();
    }
    
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && !controlsPanel.classList.contains('hidden')) {
        e.preventDefault();
        if (state.duoMode) {
          captureDualPhoto();
        } else {
          capturePhoto();
        }
      }
    });
    
    const urlParams = new URLSearchParams(window.location.search);
    const layoutParam = urlParams.get('layout');
    if (layoutParam && layouts[layoutParam]) {
      state.layout = layoutParam;
      state.totalShots = layouts[layoutParam].shots;
      totalShotsEl.textContent = state.totalShots;
      updateLayoutSelectorUI();
    }
    
    // Handle template parameter from URL
    const templateParam = urlParams.get('template');
    if (templateParam && templates[templateParam]) {
      applyTemplate(templateParam);
    }
  }

  function switchTab(tab) {
    const tabs = { 
      frame: tabFrame, 
      'frame-builder': tabFrameBuilder,
      filter: tabFilter, 
      sticker: tabSticker,
      doodle: tabDoodle,
      ai: tabAI,
      date: tabDate,
      adjust: tabAdjust,
      shape: tabShape,
      watermark: tabWatermark
    };
    const panels = { 
      frame: framePanel, 
      'frame-builder': frameBuilderPanel,
      filter: filterPanel, 
      sticker: stickerPanel,
      doodle: doodlePanel,
      ai: aiPanel,
      date: datePanel,
      adjust: adjustPanel,
      shape: shapePanel,
      watermark: watermarkPanel
    };
    
    Object.keys(tabs).forEach(key => {
      const isActive = key === tab;
      tabs[key]?.classList.toggle('text-[var(--color-primary)]', isActive);
      tabs[key]?.classList.toggle('text-[var(--color-text-secondary)]', !isActive);
      tabs[key]?.setAttribute('aria-selected', String(isActive));
      panels[key]?.classList.toggle('hidden', !isActive);
    });
    
    // Initialize panel content when switching
    if (tab === 'adjust') {
      renderAdjustPhotoSelector();
    }
    if (tab === 'shape') {
      renderShapeOptions();
    }
    if (tab === 'doodle') {
      initDoodleCanvas();
    }
    if (tab === 'frame-builder') {
      initFrameBuilder();
    }
  }

  function setFormat(format) {
    state.downloadFormat = format;
    formatPng.classList.toggle('bg-[var(--color-primary)]', format === 'png');
    formatPng.classList.toggle('text-white', format === 'png');
    formatPng.classList.toggle('bg-[var(--color-bg-secondary)]', format !== 'png');
    formatPng.classList.toggle('text-[var(--color-text)]', format !== 'png');
    formatPdf.classList.toggle('bg-[var(--color-primary)]', format === 'pdf');
    formatPdf.classList.toggle('text-white', format === 'pdf');
    formatPdf.classList.toggle('bg-[var(--color-bg-secondary)]', format !== 'pdf');
    formatPdf.classList.toggle('text-[var(--color-text)]', format !== 'pdf');
    formatGif.classList.toggle('bg-[var(--color-primary)]', format === 'gif');
    formatGif.classList.toggle('text-white', format === 'gif');
    formatGif.classList.toggle('bg-[var(--color-bg-secondary)]', format !== 'gif');
    formatGif.classList.toggle('text-[var(--color-text)]', format !== 'gif');
    formatStory.classList.toggle('bg-[var(--color-primary)]', format === 'story');
    formatStory.classList.toggle('text-white', format === 'story');
    formatStory.classList.toggle('bg-[var(--color-bg-secondary)]', format !== 'story');
    formatStory.classList.toggle('text-[var(--color-text)]', format !== 'story');
    formatPost.classList.toggle('bg-[var(--color-primary)]', format === 'post');
    formatPost.classList.toggle('text-white', format === 'post');
    formatPost.classList.toggle('bg-[var(--color-bg-secondary)]', format !== 'post');
    formatPost.classList.toggle('text-[var(--color-text)]', format !== 'post');
    
    // Update export dimensions based on format
    const formatBtn = document.querySelector(`[data-format="${format}"]`);
    if (formatBtn) {
      state.exportWidth = parseInt(formatBtn.dataset.width) || 1200;
      state.exportHeight = formatBtn.dataset.height === 'auto' ? 'auto' : parseInt(formatBtn.dataset.height) || 'auto';
    }
  }

  function updateShotCounter() {
    currentShotEl.textContent = state.currentShot;
    totalShotsEl.textContent = state.totalShots;
  }

  function setCameraControlsVisible(visible) {
    captureBtn.classList.toggle('hidden', !visible);
    captureControls?.classList.toggle('hidden', !visible);
    shotCounter.classList.toggle('hidden', !visible);
  }

  function applyMirror() {
    if (video) {
      video.style.transform = state.mirror ? 'scaleX(-1)' : 'none';
    }
    if (mirrorToggleBtn) {
      mirrorToggleBtn.setAttribute('aria-pressed', String(state.mirror));
      mirrorToggleBtn.classList.toggle('bg-[var(--color-primary)]', state.mirror);
      mirrorToggleBtn.classList.toggle('text-white', state.mirror);
    }
  }

  function setCountdownSeconds(seconds) {
    state.countdownSeconds = seconds === 5 ? 5 : 3;
    if (!countdownSelector) return;
    countdownSelector.querySelectorAll('button[data-seconds]').forEach(btn => {
      const active = Number(btn.dataset.seconds) === state.countdownSeconds;
      btn.classList.toggle('bg-[var(--color-primary)]', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('text-[var(--color-text-secondary)]', !active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  // Caption helpers: canvas has no ellipsis, so shrink then truncate.
  function captionFontStack(fontId) {
    if (fontId === 'Patrick Hand') return "'Patrick Hand', 'Comic Sans MS', cursive";
    if (fontId === 'monospace') return "'SFMono-Regular', Consolas, 'Liberation Mono', monospace";
    return "'Inter', Arial, sans-serif";
  }

  function drawCaption(ctx, text, centerX, centerY, maxWidth, startSize, fontId, color) {
    const family = captionFontStack(fontId);
    let size = Math.max(10, startSize);
    ctx.font = `bold ${size}px ${family}`;
    while (size > 10 && ctx.measureText(text).width > maxWidth) {
      size -= 2;
      ctx.font = `bold ${size}px ${family}`;
    }
    let output = text;
    if (ctx.measureText(output).width > maxWidth) {
      while (output.length > 1 && ctx.measureText(output + '…').width > maxWidth) {
        output = output.slice(0, -1);
      }
      output = output.trimEnd() + '…';
    }
    ctx.save();
    ctx.font = `bold ${size}px ${family}`;
    ctx.fillStyle = color || '#111111';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(output, centerX, centerY);
    ctx.restore();
  }

  function syncCaptionControls() {
    if (captionInput) captionInput.value = state.caption;
    if (captionFontSelect) captionFontSelect.value = state.captionFont;
  }

  function renderCaptionColorOptions() {
    if (!captionColorOptions) return;
    captionColorOptions.innerHTML = captionColors.map(c => `
      <button type="button" data-caption-color="${c.value}" class="w-8 h-8 rounded-full border-2 transition-all flex-shrink-0 ${state.captionColor === c.value ? 'border-[var(--color-primary)] scale-110' : 'border-[var(--color-border)]'}" style="background-color: ${c.value}" aria-pressed="${state.captionColor === c.value}" aria-label="${c.id} caption color"></button>
    `).join('');
    captionColorOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.captionColor = btn.dataset.captionColor;
        renderCaptionColorOptions();
        renderResultsStrip();
      });
    });
  }

  let captionRenderTimer = null;
  function scheduleCaptionRender() {
    if (captionRenderTimer) clearTimeout(captionRenderTimer);
    captionRenderTimer = setTimeout(() => {
      captionRenderTimer = null;
      renderResultsStrip();
    }, 200);
  }

  function renderLayoutOptions() {
    layoutSelector.innerHTML = Object.entries(layouts).map(([id, config]) => `
      <button data-layout="${id}" class="flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all min-w-[80px] ${state.layout === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.layout === id}">
        <span class="text-xs font-medium ${state.layout === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
        <span class="text-[10px] text-[var(--color-text-secondary)]">${config.shots} shots</span>
      </button>
    `).join('');
    
    layoutSelector.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        hideSwipeHint();
        state.layout = btn.dataset.layout;
        state.totalShots = layouts[state.layout].shots;
        state.currentShot = 0;
        state.photos = [];
        totalShotsEl.textContent = state.totalShots;
        updateShotCounter();
        updateLayoutSelectorUI();
        controlsPanel.classList.add('hidden');
        resultsPanel.classList.add('hidden');
        resultsEditControls.classList.add('hidden');
        editPhotosBtn.classList.remove('hidden');
        resetFromResultsBtn.classList.remove('hidden');
        photoPreviewOverlay.classList.add('hidden');
        uploadQueue = [];
        pendingUploadUrl = null;
        retakeIndex = null;
        lastCaptureIndex = null;
        state.photoPan = [];
        state.photoZoom = [];
        state.drawings = [];
        state.stickerPositions = [];
        cameraContainer.classList.remove('hidden');
        setCameraControlsVisible(true);
        playOverlay.classList.add('hidden');
        
        // Announce layout change for screen readers
        const layoutName = layouts[state.layout]?.name || state.layout;
        announceSettingChange('Layout', layoutName);
        announceToScreenReader(`Layout changed to ${layoutName}. ${state.totalShots} shots required.`);
      });
    });
  }

  function updateLayoutSelectorUI() {
    layoutSelector.querySelectorAll('button').forEach(btn => {
      const isActive = btn.dataset.layout === state.layout;
      btn.classList.toggle('border-[var(--color-primary)]', isActive);
      btn.classList.toggle('bg-[var(--color-primary-light)]', isActive);
      btn.classList.toggle('border-[var(--color-border)]', !isActive);
      btn.setAttribute('aria-pressed', String(isActive));
      btn.querySelector('span').classList.toggle('text-[var(--color-primary)]', isActive);
      btn.querySelector('span').classList.toggle('text-[var(--color-text-secondary)]', !isActive);
    });
  }

  // Template Selector Functions
  let currentTemplateCategory = 'christmas';

  function renderTemplateCategoryTabs() {
    templateCategoryTabs.innerHTML = templateCategories.map(cat => `
      <button data-category="${cat.id}" class="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${currentTemplateCategory === cat.id ? `bg-[${cat.color}] text-white` : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-tertiary)]'}" role="tab" aria-selected="${currentTemplateCategory === cat.id}" style="${currentTemplateCategory === cat.id ? `background-color: ${cat.color};` : ''}">
        <span>${cat.icon}</span>
        <span>${cat.name}</span>
        <span class="text-[10px] opacity-70">${cat.count}</span>
      </button>
    `).join('');

    templateCategoryTabs.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        currentTemplateCategory = btn.dataset.category;
        renderTemplateCategoryTabs();
        renderTemplateOptions();
      });
    });
  }

  function renderTemplateOptions() {
    const categoryTemplates = Object.entries(templates).filter(([_, t]) => t.category === currentTemplateCategory);
    
    templateSelector.innerHTML = categoryTemplates.map(([id, config]) => `
      <button data-template="${id}" class="flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all min-w-[85px] ${state.template === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.template === id}" title="${config.description}">
        <div class="w-16 h-16 rounded-lg bg-[var(--color-bg-secondary)] flex items-center justify-center relative overflow-hidden border border-[var(--color-border)]">
          ${getTemplatePreview(config)}
        </div>
        <span class="text-xs font-medium text-center leading-tight ${state.template === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
        <span class="text-[10px] text-[var(--color-text-secondary)]">${layouts[config.layout]?.shots || 4} shots</span>
      </button>
    `).join('');

    templateSelector.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        hideTemplateSwipeHint();
        applyTemplate(btn.dataset.template);
        updateTemplateSelectorUI();
      });
    });
  }

  function getTemplatePreview(config) {
    const layout = layouts[config.layout];
    if (!layout) return '';
    
    const grid = layout.grid || [4];
    const totalCells = grid.reduce((a, b) => a + b, 0);
    const cols = grid.length > 1 ? grid[0] : Math.ceil(Math.sqrt(totalCells));
    const rows = grid.length > 1 ? grid.length : Math.ceil(totalCells / cols);
    
    const frameConfig = frames[config.frame] || frames.classic;
    const frameColor = frameColors[config.frameColor] || '#ffffff';
    
    let html = '';
    // Draw frame preview
    html += `<div class="absolute inset-0" style="border: ${Math.max(1, frameConfig.border / 3)}px solid ${frameColor}; border-radius: ${Math.max(1, frameConfig.radius / 3)}px;"></div>`;
    
    // Draw photo placeholders
    const cellSize = 14;
    const gap = 2;
    const startX = (64 - (cols * cellSize + (cols - 1) * gap)) / 2;
    const startY = (64 - (rows * cellSize + (rows - 1) * gap)) / 2;
    
    let cellIndex = 0;
    for (let r = 0; r < rows; r++) {
      const colsInRow = grid[r] || cols;
      for (let c = 0; c < colsInRow; c++) {
        if (cellIndex < totalCells) {
          const x = startX + c * (cellSize + gap);
          const y = startY + r * (cellSize + gap);
          html += `<div class="absolute" style="left: ${x}px; top: ${y}px; width: ${cellSize}px; height: ${cellSize}px; background: linear-gradient(135deg, ${adjustColor(frameColor, -30)}, ${adjustColor(frameColor, 30)}); border-radius: 2px; opacity: 0.6;"></div>`;
          cellIndex++;
        }
      }
    }
    
    return html;
  }

  function adjustColor(color, amount) {
    const hex = color.replace('#', '');
    const r = Math.max(0, Math.min(255, parseInt(hex.substr(0, 2), 16) + amount));
    const g = Math.max(0, Math.min(255, parseInt(hex.substr(2, 2), 16) + amount));
    const b = Math.max(0, Math.min(255, parseInt(hex.substr(4, 2), 16) + amount));
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }

  function updateTemplateSelectorUI() {
    templateSelector.querySelectorAll('button').forEach(btn => {
      const isActive = btn.dataset.template === state.template;
      btn.classList.toggle('border-[var(--color-primary)]', isActive);
      btn.classList.toggle('bg-[var(--color-primary-light)]', isActive);
      btn.classList.toggle('border-[var(--color-border)]', !isActive);
      btn.setAttribute('aria-pressed', String(isActive));
      const nameSpan = btn.querySelector('span');
      if (nameSpan) {
        nameSpan.classList.toggle('text-[var(--color-primary)]', isActive);
        nameSpan.classList.toggle('text-[var(--color-text-secondary)]', !isActive);
      }
    });
    
    templateCategoryTabs.querySelectorAll('button').forEach(btn => {
      const isActive = btn.dataset.category === currentTemplateCategory;
      const cat = templateCategories.find(c => c.id === currentTemplateCategory);
      if (isActive && cat) {
        btn.style.backgroundColor = cat.color;
        btn.classList.add('text-white');
        btn.classList.remove('text-[var(--color-text-secondary)]', 'bg-[var(--color-bg-secondary)]');
      } else {
        btn.style.backgroundColor = '';
        btn.classList.remove('text-white');
        btn.classList.add('text-[var(--color-text-secondary)]', 'bg-[var(--color-bg-secondary)]');
      }
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  function hideTemplateSwipeHint() {
    templateSwipeHint.classList.add('hidden');
    sessionStorage.setItem('templateSwipeHintHidden', 'true');
  }

  function applyTemplate(templateId) {
    const template = templates[templateId];
    if (!template) return;
    
    state.template = templateId;
    state.layout = template.layout;
    state.frameStyle = template.frame;
    state.frameColor = template.frameColor;
    state.framePattern = template.framePattern;
    state.filter = template.filter;
    state.cameraStyle = template.cameraStyle;
    
    state.totalShots = layouts[template.layout].shots;
    state.currentShot = 0;
    state.photos = [];
    state.photoPan = [];
    state.photoZoom = [];
    state.drawings = [];
    state.stickerPositions = [];
    
    totalShotsEl.textContent = state.totalShots;
    updateShotCounter();
    
    updateLayoutSelectorUI();
    renderFrameOptions();
    renderFrameColorOptions();
    renderFramePatternOptions();
    renderFilterOptions();
    renderCameraStyleOptions();
    
    // Show template-specific sticker suggestions
    if (template.stickers && template.stickers.length > 0) {
      showTemplateStickers(template.stickers);
    }
    
    controlsPanel.classList.add('hidden');
    resultsPanel.classList.add('hidden');
    resultsEditControls.classList.add('hidden');
    editPhotosBtn.classList.remove('hidden');
    resetFromResultsBtn.classList.remove('hidden');
    photoPreviewOverlay.classList.add('hidden');
    uploadQueue = [];
    pendingUploadUrl = null;
    retakeIndex = null;
    lastCaptureIndex = null;
    cameraContainer.classList.remove('hidden');
    setCameraControlsVisible(true);
    playOverlay.classList.add('hidden');
    
    // Auto-hide template selector after selection
    templateSelector.classList.add('hidden');
    templateSwipeHint.classList.add('hidden');
    templateToggleBtn.setAttribute('aria-expanded', 'false');
    
    // Update URL with template parameter for sharing
    const url = new URL(window.location.href);
    url.searchParams.set('template', templateId);
    window.history.replaceState({}, '', url);
  }

  function showTemplateStickers(stickerIds) {
    // Pre-select these stickers in the sticker panel
    stickerIds.forEach((id, index) => {
      const sticker = stickers.find(s => s.id === id);
      if (sticker && index < 5) { // Limit to 5 suggested stickers
        if (!state.stickerPositions[index]) {
          state.stickerPositions[index] = {
            stickerId: sticker.id,
            x: 50 + (index * 15) % 30,
            y: 50 + Math.floor(index / 2) * 20,
            scale: 1,
            rotation: 0,
            photoIndex: 0
          };
        }
      }
    });
    renderStickerOptions();
  }

  function renderFramePatternOptions() {
    framePatternOptions.innerHTML = Object.entries(framePatterns).map(([id, config]) => `
      <button data-pattern="${id}" class="flex flex-col items-center gap-1 p-2.5 rounded-xl border-2 transition-all min-w-[65px] ${state.framePattern === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.framePattern === id}" title="${config.name}">
        <div class="w-10 h-10 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] relative flex items-center justify-center">
          ${config.draw ? '<canvas class="w-full h-full" width="40" height="40"></canvas>' : '<span class="text-xs text-[var(--color-text-secondary)]">None</span>'}
        </div>
        <span class="text-xs font-medium text-center leading-none ${state.framePattern === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    framePatternOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.framePattern = btn.dataset.pattern;
        renderFramePatternOptions();
        renderResultsStrip();
        
        // Draw pattern preview on canvas
        const canvas = btn.querySelector('canvas');
        if (canvas && framePatterns[state.framePattern].draw) {
          const ctx = canvas.getContext('2d');
          framePatterns[state.framePattern].draw(ctx, 40, 40, frameColors[state.frameColor] || '#ffffff');
        }
      });
    });
    
    // Draw initial pattern previews
    framePatternOptions.querySelectorAll('canvas').forEach((canvas, index) => {
      const patternId = Object.keys(framePatterns)[index];
      if (framePatterns[patternId].draw) {
        const ctx = canvas.getContext('2d');
        framePatterns[patternId].draw(ctx, 40, 40, '#ffffff');
      }
    });
  }

  function renderFilterOptions() {
    filterOptions.innerHTML = Object.entries(filters).map(([id, config]) => `
      <button data-filter="${id}" class="flex flex-col items-center gap-1 p-2 rounded-lg border-2 transition-all min-w-[55px] ${state.filter === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.filter === id}">
        <div class="w-14 h-14 rounded-lg bg-gradient-to-br from-[var(--color-primary-light)] to-[var(--color-secondary-light)]" style="filter: ${config.css}"></div>
        <span class="text-xs font-medium text-center leading-none ${state.filter === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    filterOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        renderFilterOptions();
        renderResultsStrip();
        
        // Announce filter change for screen readers
        const filterName = filters[state.filter]?.name || state.filter;
        announceSettingChange('Filter', filterName);
        announceToScreenReader(`Filter changed to ${filterName}`);
      });
    });
  }

  function renderCameraStyleOptions() {
    cameraStyleOptions.innerHTML = Object.entries(cameraStyles).map(([id, config]) => `
      <button data-style="${id}" class="flex flex-col items-center gap-1 p-2.5 rounded-xl border-2 transition-all min-w-[72px] ${state.cameraStyle === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.cameraStyle === id}" title="${config.name}">
        <div class="w-10 h-10 flex items-center justify-center text-lg mb-1">${config.icon}</div>
        <span class="text-xs font-medium text-center leading-none ${state.cameraStyle === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    cameraStyleOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cameraStyle = btn.dataset.style;
        renderCameraStyleOptions();
        updateCameraBorder();
        
        // Announce camera style change
        const styleName = cameraStyles[state.cameraStyle]?.name || state.cameraStyle;
        announceSettingChange('Camera style', styleName);
        announceToScreenReader(`Camera style changed to ${styleName}`);
      });
    });
  }

  function renderFrameOptions() {
    frameOptions.innerHTML = Object.entries(frames).map(([id, config]) => `
      <button data-frame="${id}" class="flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all min-w-[70px] ${state.frameStyle === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.frameStyle === id}">
        <div class="w-12 h-12 rounded-lg border-2 border-[var(--color-border)] flex items-center justify-center bg-[var(--color-bg-secondary)] relative" style="border-width: ${config.border}px; border-radius: ${config.radius}px;">
          ${config.style === 'double' ? '<div class="w-full h-full rounded-lg border-2 border-[var(--color-border)]" style="border-radius: ' + (config.radius - 4) + 'px;"></div>' : ''}
        </div>
        <span class="text-xs font-medium ${state.frameStyle === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    frameOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.frameStyle = btn.dataset.frame;
        renderFrameOptions();
        renderResultsStrip();
        
        // Announce frame change
        const frameName = frames[state.frameStyle]?.name || state.frameStyle;
        announceSettingChange('Frame', frameName);
        announceToScreenReader(`Frame changed to ${frameName}`);
      });
    });
  }

  function renderFrameColorOptions() {
    frameColorOptions.innerHTML = Object.entries(frameColors).map(([id, color]) => `
      <button data-color="${id}" class="w-12 h-12 rounded-full border-3 transition-all flex-shrink-0 ${state.frameColor === id ? 'border-[var(--color-primary)] scale-110' : 'border-transparent hover:border-[var(--color-text-secondary)]'}" style="background-color: ${color}" aria-pressed="${state.frameColor === id}" aria-label="${id}"></button>
    `).join('');
    
    frameColorOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.frameColor = btn.dataset.color;
        renderFrameColorOptions();
        renderResultsStrip();
        
        // Announce frame color change
        announceSettingChange('Frame color', state.frameColor);
        announceToScreenReader(`Frame color changed to ${state.frameColor}`);
      });
    });
  }

  function renderCameraStyleOptions() {
    cameraStyleOptions.innerHTML = Object.entries(cameraStyles).map(([id, config]) => `
      <button data-style="${id}" class="flex flex-col items-center gap-1 p-2.5 rounded-xl border-2 transition-all min-w-[72px] ${state.cameraStyle === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.cameraStyle === id}" title="${config.name}">
        <div class="w-10 h-10 flex items-center justify-center text-lg mb-1">${config.icon}</div>
        <span class="text-xs font-medium text-center leading-none ${state.cameraStyle === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    cameraStyleOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cameraStyle = btn.dataset.style;
        renderCameraStyleOptions();
        applyCameraStyle();
      });
    });
  }

  function applyCameraStyle() {
    const container = document.getElementById('camera-container');
    const classes = Object.values(cameraStyles).map(s => s.class).filter(Boolean);
    container.classList.remove(...classes);
    
    const style = cameraStyles[state.cameraStyle];
    if (style.class) {
      container.classList.add(style.class);
    }
  }

  function renderFilterOptions() {
    filterOptions.innerHTML = Object.entries(filters).map(([id, config]) => `
      <button data-filter="${id}" class="flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all min-w-[70px] ${state.filter === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.filter === id}">
        <div class="w-20 h-15 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300" style="filter: ${config.css}"></div>
        <span class="text-xs font-medium ${state.filter === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    filterOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        renderFilterOptions();
        renderResultsStrip();
      });
    });
  }

  function renderStickerOptions() {
    stickerOptions.innerHTML = stickers.map(sticker => `
      <button data-sticker="${sticker.id}" class="w-12 h-12 rounded-xl border-2 border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors flex items-center justify-center text-2xl" aria-label="${sticker.name}">
        ${sticker.emoji}
      </button>
    `).join('');
    
    stickerOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const stickerId = btn.dataset.sticker;
        const sticker = stickers.find(s => s.id === stickerId);
        if (sticker && state.photos.length > 0) {
          openStickerModal(sticker);
        }
      });
    });
  }

  function renderDateFormatOptions() {
    dateFormatOptions.innerHTML = dateFormats.map(fmt => `
      <button data-format="${fmt.id}" class="px-3 py-1.5 text-sm rounded-lg border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors ${state.dateOverlay?.id === fmt.id ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' : 'text-[var(--color-text)]'}">${fmt.label}</button>
    `).join('');
    
    dateFormatOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const fmt = dateFormats.find(f => f.id === btn.dataset.format);
        state.dateOverlay = fmt;
        renderDateFormatOptions();
        renderResultsStrip();
      });
    });
  }

  // Results panel inline edit render functions
  function renderResultsFrameOptions() {
    resultsFrameOptions.innerHTML = Object.entries(frames).map(([id, config]) => `
      <button data-frame="${id}" class="flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all min-w-[70px] ${state.frameStyle === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.frameStyle === id}">
        <div class="w-12 h-12 rounded-lg border-2 border-[var(--color-border)] flex items-center justify-center bg-[var(--color-bg-secondary)] relative" style="border-width: ${config.border}px; border-radius: ${config.radius}px;">
          ${config.style === 'double' ? '<div class="w-full h-full rounded-lg border-2 border-[var(--color-border)]" style="border-radius: ' + (config.radius - 4) + 'px;"></div>' : ''}
        </div>
        <span class="text-xs font-medium ${state.frameStyle === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    resultsFrameOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.frameStyle = btn.dataset.frame;
        renderResultsFrameOptions();
        renderResultsStrip();
      });
    });
  }

  function renderResultsFrameColorOptions() {
    resultsFrameColorOptions.innerHTML = Object.entries(frameColors).map(([id, color]) => `
      <button data-color="${id}" class="w-12 h-12 rounded-full border-3 transition-all flex-shrink-0 ${state.frameColor === id ? 'border-[var(--color-primary)] scale-110' : 'border-transparent hover:border-[var(--color-text-secondary)]'}" style="background-color: ${color}" aria-pressed="${state.frameColor === id}" aria-label="${id}"></button>
    `).join('');
    
    resultsFrameColorOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.frameColor = btn.dataset.color;
        renderResultsFrameColorOptions();
        renderResultsStrip();
      });
    });
  }

  function renderResultsFilterOptions() {
    resultsFilterOptions.innerHTML = Object.entries(filters).map(([id, config]) => `
      <button data-filter="${id}" class="flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all min-w-[70px] ${state.filter === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.filter === id}">
        <div class="w-20 h-15 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300" style="filter: ${config.css}"></div>
        <span class="text-xs font-medium ${state.filter === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    resultsFilterOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filter = btn.dataset.filter;
        renderResultsFilterOptions();
        renderResultsStrip();
      });
    });
  }

  function renderResultsDateOptions() {
    resultsDateOptions.innerHTML = dateFormats.map(fmt => `
      <button data-format="${fmt.id}" class="px-3 py-1.5 text-sm rounded-lg border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors ${state.dateOverlay?.id === fmt.id ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]' : 'text-[var(--color-text)]'}">${fmt.label}</button>
    `).join('');
    
    resultsDateOptions.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const fmt = dateFormats.find(f => f.id === btn.dataset.format);
        state.dateOverlay = fmt;
        renderResultsDateOptions();
        renderResultsStrip();
      });
    });
  }

  // Adjust Panel - Render photo selector
  function renderAdjustPhotoSelector() {
    if (!adjustPhotoSelector) return;
    adjustPhotoSelector.innerHTML = state.photos.map((photo, i) => `
      <button data-photo-index="${i}" class="w-16 h-16 rounded-lg overflow-hidden border-2 flex-shrink-0 ${i === state.adjustPhotoIndex ? 'border-[var(--color-primary)]' : 'border-transparent'} relative" aria-label="Photo ${i + 1}">
        <img src="${photo}" class="w-full h-full object-cover">
        ${i === state.adjustPhotoIndex ? '<div class="absolute inset-0 bg-[var(--color-primary)]/20"></div>' : ''}
      </button>
    `).join('');
    loadAdjustControls();
  }
  
  function loadAdjustControls() {
    if (!adjustControls) return;
    const idx = state.adjustPhotoIndex;
    const zoom = state.photoZoom[idx] || 1;
    const pan = state.photoPan[idx] || { x: 0, y: 0 };
    
    adjustControls.classList.remove('hidden');
    adjustZoom.value = zoom;
    adjustZoomValue.textContent = zoom.toFixed(1) + 'x';
    adjustPanX.value = Math.round(pan.x * 100);
    adjustPanXValue.textContent = Math.round(pan.x * 100) + '%';
    adjustPanY.value = Math.round(pan.y * 100);
    adjustPanYValue.textContent = Math.round(pan.y * 100) + '%';
  }
  
  function updateAdjustPhotoSelector() {
    if (!adjustPhotoSelector) return;
    adjustPhotoSelector.querySelectorAll('button').forEach((btn, i) => {
      btn.classList.toggle('border-[var(--color-primary)]', i === state.adjustPhotoIndex);
      btn.classList.toggle('border-transparent', i !== state.adjustPhotoIndex);
      const overlay = btn.querySelector('.absolute.inset-0');
      if (overlay) overlay.remove();
      if (i === state.adjustPhotoIndex) {
        btn.insertAdjacentHTML('beforeend', '<div class="absolute inset-0 bg-[var(--color-primary)]/20"></div>');
      }
    });
  }

  // Shape Panel
  const shapes = {
    rectangle: { name: 'Rectangle', icon: '▭' },
    circle: { name: 'Circle', icon: '●' },
    rounded: { name: 'Rounded', icon: '▢' },
    heart: { name: 'Heart', icon: '♥' },
    polaroid: { name: 'Polaroid', icon: '▯' },
    square: { name: 'Square', icon: '■' }
  };
  
  function renderShapeOptions() {
    if (!shapeOptions) return;
    shapeOptions.innerHTML = Object.entries(shapes).map(([id, config]) => `
      <button data-shape="${id}" class="flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all min-w-[70px] ${state.photoShape === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.photoShape === id}">
        <span class="text-3xl">${config.icon}</span>
        <span class="text-xs font-medium ${state.photoShape === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
  }

  function toggleCardMode() {
    state.cardMode = !state.cardMode;
    cardModeToggleBtn?.setAttribute('aria-pressed', String(state.cardMode));
    cardModeToggleBtn?.classList.toggle('bg-[var(--color-primary)]', state.cardMode);
    cardModeToggleBtn?.classList.toggle('text-white', state.cardMode);
    cardModeToggleBtn?.classList.toggle('bg-white/80', !state.cardMode);
    
    cardSizeContainer?.classList.toggle('hidden', !state.cardMode);
    filmLookContainer?.classList.toggle('hidden', !state.cardMode);
    framePatternContainer?.classList.toggle('hidden', !state.cardMode);
    zoomContainer?.classList.toggle('hidden', !state.cardMode);
    renderResultsStrip();
  }

  function renderCardSizeOptions() {
    const container = document.getElementById('card-size-options');
    if (!container) return;
    
    container.innerHTML = Object.entries(cardSizes).map(([id, config]) => `
      <button data-size="${id}" class="flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all min-w-[60px] ${state.cardSize === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.cardSize === id}">
        <div class="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300"></div>
        <span class="text-xs font-medium ${state.cardSize === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    container.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cardSize = btn.dataset.size;
        renderCardSizeOptions();
        if (state.cardMode) {
          renderResultsStrip();
        }
      });
    });
  }

  function getSelectedPhotoIndex() {
    return state.selectedPhotoIndex || 0;
  }

  function setSelectedPhotoIndex(index) {
    state.selectedPhotoIndex = index;
    // Update zoom slider for the newly selected photo
    if (state.photoZoom[index] !== undefined) {
      zoomSlider.value = state.photoZoom[index];
      zoomValue.textContent = state.photoZoom[index].toFixed(1) + 'x';
    }
  }

  function renderFilmLookOptions() {
    const container = document.getElementById('film-look-options');
    if (!container) return;
    
    container.innerHTML = Object.entries(filmLooks).map(([id, config]) => `
      <button data-look="${id}" class="flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all min-w-[70px] ${state.filmLook === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.filmLook === id}">
        <div class="w-20 h-15 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300" style="filter: ${config.css}"></div>
        <span class="text-xs font-medium ${state.filmLook === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    container.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.filmLook = btn.dataset.look;
        renderFilmLookOptions();
        renderResultsStrip();
      });
    });
    
    // Film look strength slider
    const slider = document.getElementById('film-strength-slider');
    if (slider) {
      slider.value = state.filmLookStrength * 100;
      slider.addEventListener('input', (e) => {
        state.filmLookStrength = e.target.value / 100;
        renderResultsStrip();
      });
    }
  }

  // Community Gallery rendering with social features
  function renderCommunityGallery() {
    const strips = JSON.parse(localStorage.getItem('snapgrid-community') || '[]');
    state.communityStrips = strips;
    
    if (!communityGalleryGrid) return;
    
    // Load social data from localStorage
    const likes = JSON.parse(localStorage.getItem('snapgrid-community-likes') || '{}');
    const comments = JSON.parse(localStorage.getItem('snapgrid-community-comments') || '{}');
    const user = JSON.parse(localStorage.getItem('snapgrid-community-user') || 'null');
    state.communityLikes = likes;
    state.communityComments = comments;
    state.communityUser = user;
    
    // Filter strips based on current tab
    let filteredStrips = strips;
    if (state.communityTab === 'featured') {
      filteredStrips = strips.filter(s => s.featured === true);
    } else if (state.communityTab === 'mine' && user) {
      filteredStrips = strips.filter(s => s.username === user.username);
    } else if (state.communityTab === 'following' && user) {
      filteredStrips = strips.filter(s => state.communityFollows.includes(s.username));
    }
    
    if (filteredStrips.length === 0) {
      communityGalleryGrid.innerHTML = '';
      communityEmptyState.classList.remove('hidden');
      return;
    }
    
    communityEmptyState.classList.add('hidden');
    
    // Sort: featured first, then by engagement (likes + comments), then by date
    filteredStrips.sort((a, b) => {
      const aFeatured = a.featured ? 1 : 0;
      const bFeatured = b.featured ? 1 : 0;
      if (aFeatured !== bFeatured) return bFeatured - aFeatured;
      
      const aEngagement = (likes[a.id]?.count || 0) + (comments[a.id]?.length || 0);
      const bEngagement = (likes[b.id]?.count || 0) + (comments[b.id]?.length || 0);
      if (aEngagement !== bEngagement) return bEngagement - aEngagement;
      
      return new Date(b.timestamp) - new Date(a.timestamp);
    });
    
    communityGalleryGrid.innerHTML = filteredStrips.map((strip, originalIndex) => {
      const stripLikes = likes[strip.id] || { count: 0, hasLiked: false };
      const stripComments = comments[strip.id] || [];
      const isOwn = user && strip.username === user.username;
      const isFeatured = strip.featured === true;
      
      return `
        <div class="community-gallery-item relative group" data-id="${strip.id}" data-original-index="${strips.indexOf(strip)}">
          <img src="${strip.dataUrl}" alt="Community strip by ${strip.username || 'Anonymous'}" class="w-full h-full object-cover">
          
          ${isFeatured ? '<div class="absolute top-2 left-2 z-10"><span class="bg-yellow-400 text-black text-[10px] font-bold px-1.5 py-0.5 rounded">⭐ Featured</span></div>' : ''}
          
          <!-- Social bar on hover -->
          <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-1.5">
                <!-- Like button -->
                <button data-action="like" data-strip-id="${strip.id}" class="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-white/90 hover:text-white bg-white/10 rounded-full backdrop-blur-sm transition-all ${stripLikes.hasLiked ? 'text-red-400' : ''}" title="${stripLikes.hasLiked ? 'Unlike' : 'Like'}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="${stripLikes.hasLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                  <span class="like-count">${stripLikes.count}</span>
                </button>
                
                <!-- Comment button -->
                <button data-action="comment" data-strip-id="${strip.id}" class="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-white/90 hover:text-white bg-white/10 rounded-full backdrop-blur-sm transition-all" title="Comments">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                  <span class="comment-count">${stripComments.length}</span>
                </button>
                
                <!-- Remix button -->
                <button data-action="remix" data-strip-id="${strip.id}" data-layout="${strip.layout}" data-template="${strip.template || ''}" class="flex items-center gap-1 px-2 py-1 text-[11px] font-medium text-white/90 hover:text-white bg-white/10 rounded-full backdrop-blur-sm transition-all" title="Remix this strip">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 3v12"></path><path d="M3 12h18"></path><path d="M3 3l7.07 7.07"></path><path d="M14 14l7.07 7.07"></path></svg>
                  <span>Remix</span>
                </button>
              </div>
              
              <div class="flex items-center gap-1.5">
                ${isOwn ? `
                  <button data-action="delete" data-strip-id="${strip.id}" class="px-2 py-1 text-[11px] font-medium text-red-400 hover:text-red-300 bg-white/10 rounded-full backdrop-blur-sm transition-all" title="Delete">🗑️</button>
                ` : ''}
                <button data-action="share" data-strip-id="${strip.id}" class="px-2 py-1 text-[11px] font-medium text-white/90 hover:text-white bg-white/10 rounded-full backdrop-blur-sm transition-all" title="Share">📤</button>
              </div>
            </div>
            
            <!-- User info -->
            <div class="flex items-center gap-2 mt-1.5 px-1">
              <div class="w-6 h-6 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white text-[10px] font-bold">${(strip.username || 'A')[0].toUpperCase()}</div>
              <span class="text-[11px] font-medium text-white truncate">${strip.username || 'Anonymous'}</span>
              <span class="text-[10px] text-white/60">${new Date(strip.timestamp).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');
    
    // Add click handlers for social actions
    communityGalleryGrid.querySelectorAll('[data-action="like"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const stripId = btn.dataset.stripId;
        toggleLike(stripId);
      });
    });
    
    communityGalleryGrid.querySelectorAll('[data-action="comment"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const stripId = btn.dataset.stripId;
        openCommentModal(stripId);
      });
    });
    
    communityGalleryGrid.querySelectorAll('[data-action="remix"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const stripId = btn.dataset.stripId;
        const layout = btn.dataset.layout;
        const template = btn.dataset.template;
        remixStrip(stripId, layout, template);
      });
    });
    
    communityGalleryGrid.querySelectorAll('[data-action="delete"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const stripId = btn.dataset.stripId;
        deleteCommunityStripById(stripId);
      });
    });
    
    communityGalleryGrid.querySelectorAll('[data-action="share"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const stripId = btn.dataset.stripId;
        shareCommunityStrip(stripId);
      });
    });
    
    // Click on item opens detail view
    communityGalleryGrid.querySelectorAll('.community-gallery-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (e.target.closest('button')) return; // Don't trigger if clicking a button
        const stripId = item.dataset.id;
        viewCommunityStrip(stripId);
      });
    });
    
    // Update tab UI
    updateCommunityTabUI();
  }
  
  function updateCommunityTabUI() {
    const tabs = { all: communityTabAll, featured: communityTabFeatured, following: communityTabFollowing, mine: communityTabMine };
    Object.entries(tabs).forEach(([tab, btn]) => {
      if (!btn) return;
      const isActive = state.communityTab === tab;
      btn.classList.toggle('bg-[var(--color-primary)]', isActive);
      btn.classList.toggle('text-white', isActive);
      btn.classList.toggle('bg-[var(--color-bg-secondary)]', !isActive);
      btn.classList.toggle('text-[var(--color-text-secondary)]', !isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }
  
  function toggleLike(stripId) {
    const likes = JSON.parse(localStorage.getItem('snapgrid-community-likes') || '{}');
    const user = JSON.parse(localStorage.getItem('snapgrid-community-user') || 'null');
    
    if (!user) {
      promptUsername(() => toggleLike(stripId));
      return;
    }
    
    if (!likes[stripId]) {
      likes[stripId] = { count: 0, users: [] };
    }
    
    const hasLiked = likes[stripId].users.includes(user.username);
    
    if (hasLiked) {
      likes[stripId].users = likes[stripId].users.filter(u => u !== user.username);
      likes[stripId].count = Math.max(0, likes[stripId].count - 1);
    } else {
      likes[stripId].users.push(user.username);
      likes[stripId].count += 1;
    }
    
    localStorage.setItem('snapgrid-community-likes', JSON.stringify(likes));
    state.communityLikes = likes;
    renderCommunityGallery();
  }
  
  function openCommentModal(stripId) {
    const comments = JSON.parse(localStorage.getItem('snapgrid-community-comments') || '{}');
    const stripComments = comments[stripId] || [];
    const user = JSON.parse(localStorage.getItem('snapgrid-community-user') || 'null');
    
    if (!user) {
      promptUsername(() => openCommentModal(stripId));
      return;
    }
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black/50 flex items-center justify-center z-50';
    modal.innerHTML = `
      <div class="bg-[var(--color-card)] rounded-[var(--radius-xl)] max-w-md w-full mx-4 max-h-[80vh] flex flex-col shadow-xl border border-[var(--color-border)]">
        <div class="p-4 border-b border-[var(--color-border)] flex items-center justify-between">
          <h3 class="font-semibold text-lg text-[var(--color-text)]">Comments</h3>
          <button class="close-comment-modal text-[var(--color-text-secondary)] hover:text-[var(--color-text)] text-2xl leading-none">&times;</button>
        </div>
        <div class="p-4 overflow-y-auto flex-1">
          <div class="space-y-3 max-h-64 overflow-y-auto" id="comment-list">
            ${stripComments.length === 0 ? '<p class="text-[var(--color-text-secondary)] text-center py-4">No comments yet. Be the first!</p>' : stripComments.map(c => `
              <div class="flex gap-2">
                <div class="w-7 h-7 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">${c.username[0].toUpperCase()}</div>
                <div class="flex-1 min-w-0">
                  <p class="font-medium text-sm text-[var(--color-text)]">${c.username}</p>
                  <p class="text-sm text-[var(--color-text-secondary)]">${c.text}</p>
                  <p class="text-[10px] text-[var(--color-text-secondary)]">${new Date(c.timestamp).toLocaleDateString()}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="p-4 border-t border-[var(--color-border)]">
          <div class="flex gap-2">
            <input type="text" id="comment-input" placeholder="Write a comment..." class="flex-1 px-4 py-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text)] text-sm focus:outline-none focus:border-[var(--color-primary)]" maxlength="500">
            <button id="comment-submit" class="px-4 py-2 rounded-xl bg-[var(--color-primary)] text-white text-sm font-medium hover:bg-[var(--color-primary-dark)] transition-colors">Post</button>
          </div>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close handlers
    modal.querySelector('.close-comment-modal').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
    
    // Submit comment
    modal.querySelector('#comment-submit').addEventListener('click', () => {
      const input = modal.querySelector('#comment-input');
      const text = input.value.trim();
      if (!text) return;
      
      const comments = JSON.parse(localStorage.getItem('snapgrid-community-comments') || '{}');
      if (!comments[stripId]) comments[stripId] = [];
      
      comments[stripId].push({
        username: user.username,
        text,
        timestamp: Date.now()
      });
      
      localStorage.setItem('snapgrid-community-comments', JSON.stringify(comments));
      state.communityComments = comments;
      modal.remove();
      renderCommunityGallery();
    });
    
    // Enter to submit
    modal.querySelector('#comment-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') modal.querySelector('#comment-submit').click();
    });
    
    // Focus input
    setTimeout(() => modal.querySelector('#comment-input').focus(), 100);
  }
  
  function remixStrip(stripId, layout, template) {
    const strips = JSON.parse(localStorage.getItem('snapgrid-community') || '[]');
    const strip = strips.find(s => s.id === stripId);
    if (!strip) return;
    
    // Apply the template/layout from the strip
    if (template && templates[template]) {
      applyTemplate(template);
    } else if (layout && layouts[layout]) {
      state.layout = layout;
      state.totalShots = layouts[layout].shots;
      totalShotsEl.textContent = state.totalShots;
      updateLayoutSelectorUI();
    }
    
    // Copy other settings
    if (strip.filter) state.filter = strip.filter;
    if (strip.frameStyle) state.frameStyle = strip.frameStyle;
    if (strip.frameColor) state.frameColor = strip.frameColor;
    if (strip.framePattern) state.framePattern = strip.framePattern;
    if (strip.cameraStyle) state.cameraStyle = strip.cameraStyle;
    
    renderFrameOptions();
    renderFrameColorOptions();
    renderFramePatternOptions();
    renderFilterOptions();
    renderCameraStyleOptions();
    
    // Close community modal
    communityModal.classList.add('hidden');
    controlsPanel.classList.add('hidden');
    resultsPanel.classList.add('hidden');
    cameraContainer.classList.remove('hidden');
    setCameraControlsVisible(true);
    playOverlay.classList.add('hidden');
    
    showToast('Remix loaded! Tap to start your version.');
  }
  
  function deleteCommunityStripById(stripId) {
    if (!confirm('Delete this strip?')) return;
    
    let strips = JSON.parse(localStorage.getItem('snapgrid-community') || '[]');
    strips = strips.filter(s => s.id !== stripId);
    localStorage.setItem('snapgrid-community', JSON.stringify(strips));
    
    // Also clean up likes/comments
    const likes = JSON.parse(localStorage.getItem('snapgrid-community-likes') || '{}');
    delete likes[stripId];
    localStorage.setItem('snapgrid-community-likes', JSON.stringify(likes));
    
    const comments = JSON.parse(localStorage.getItem('snapgrid-community-comments') || '{}');
    delete comments[stripId];
    localStorage.setItem('snapgrid-community-comments', JSON.stringify(comments));
    
    renderCommunityGallery();
  }
  
  function shareCommunityStrip(stripId) {
    const strips = JSON.parse(localStorage.getItem('snapgrid-community') || '[]');
    const strip = strips.find(s => s.id === stripId);
    if (!strip) return;
    
    // Create a shareable URL with the strip data
    const shareUrl = `${window.location.origin}${window.location.pathname}?community=${stripId}`;
    
    if (navigator.share) {
      navigator.share({
        title: `SnapGrid Community Strip by ${strip.username || 'Anonymous'}`,
        text: `Check out this photo strip on SnapGrid!`,
        url: shareUrl
      });
    } else {
      navigator.clipboard.writeText(shareUrl);
      showToast('Link copied to clipboard!');
    }
  }
  
  function viewCommunityStrip(stripId) {
    const strips = JSON.parse(localStorage.getItem('snapgrid-community') || '[]');
    const strip = strips.find(s => s.id === stripId);
    if (!strip) return;
    
    const likes = JSON.parse(localStorage.getItem('snapgrid-community-likes') || '{}');
    const comments = JSON.parse(localStorage.getItem('snapgrid-community-comments') || '{}');
    const stripLikes = likes[strip.id] || { count: 0 };
    const stripComments = comments[strip.id] || [];
    
    // Open in new tab/window for full view
    const win = window.open('', '_blank');
    win.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>SnapGrid Community Strip</title>
          <style>
            body { margin: 0; background: #1a1a2e; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; font-family: system-ui; color: white; }
            img { max-width: 90vw; max-height: 70vh; box-shadow: 0 20px 60px rgba(0,0,0,0.5); }
            .info { text-align: center; margin-top: 20px; }
            .stats { display: flex; gap: 20px; justify-content: center; margin-top: 10px; color: #aaa; font-size: 14px; }
            .actions { margin-top: 20px; display: flex; gap: 10px; }
            button { padding: 10px 20px; border: none; border-radius: 8px; cursor: pointer; font-weight: 600; }
            .btn-primary { background: #06b6d4; color: white; }
            .btn-secondary { background: #333; color: white; }
          </style>
        </head>
        <body>
          <img src="${strip.dataUrl}" alt="Community Strip">
          <div class="info">
            <h2>By ${strip.username || 'Anonymous'}</h2>
            <p>Layout: ${layouts[strip.layout]?.name || strip.layout}</p>
            <p>Filter: ${strip.filter || 'None'}</p>
            <p>Saved: ${new Date(strip.timestamp).toLocaleDateString()}</p>
            <div class="stats">
              <span>❤️ ${stripLikes.count} likes</span>
              <span>💬 ${stripComments.length} comments</span>
            </div>
            <div class="actions">
              <button class="btn-primary" onclick="window.opener.postMessage({type:'remix', stripId:'${strip.id}'}, '*'); window.close()">Remix This Strip</button>
              <button class="btn-secondary" onclick="window.close()">Close</button>
            </div>
          </div>
          <script>
            window.addEventListener('message', (e) => {
              if (e.data.type === 'remix') {
                // Handled by opener
              }
            });
          <\/script>
        </body>
      </html>
    `);
    win.document.close();
  }
  
  function promptUsername(callback) {
    const username = prompt('Enter your username to use community features:');
    if (!username) return;
    
    const user = {
      username: username.trim(),
      avatar: username.trim()[0].toUpperCase(),
      createdAt: Date.now()
    };
    
    localStorage.setItem('snapgrid-community-user', JSON.stringify(user));
    state.communityUser = user;
    
    // Initialize follows if not exists
    if (!localStorage.getItem('snapgrid-community-follows')) {
      localStorage.setItem('snapgrid-community-follows', JSON.stringify([]));
    }
    state.communityFollows = JSON.parse(localStorage.getItem('snapgrid-community-follows') || '[]');
    
    if (callback) callback();
  }

  function renderFramePatternOptions() {
    const container = document.getElementById('frame-pattern-options');
    if (!container) return;
    
    container.innerHTML = Object.entries(framePatterns).map(([id, config]) => `
      <button data-pattern="${id}" class="flex flex-col items-center gap-1 p-2 rounded-xl border-2 transition-all min-w-[70px] ${state.framePattern === id ? 'border-[var(--color-primary)] bg-[var(--color-primary-light)]' : 'border-[var(--color-border)] hover:border-[var(--color-text-secondary)]'}" aria-pressed="${state.framePattern === id}">
        <div class="w-20 h-15 rounded-lg bg-gradient-to-br from-gray-200 to-gray-300 pattern-preview" data-pattern="${id}"></div>
        <span class="text-xs font-medium ${state.framePattern === id ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)]'}">${config.name}</span>
      </button>
    `).join('');
    
    // Render pattern previews
    container.querySelectorAll('.pattern-preview').forEach(el => {
      const patternId = el.dataset.pattern;
      const previewCanvas = document.createElement('canvas');
      previewCanvas.width = 80;
      previewCanvas.height = 60;
      const pctx = previewCanvas.getContext('2d');
      if (framePatterns[patternId]?.draw) {
        framePatterns[patternId].draw(pctx, 80, 60);
      }
      el.style.backgroundImage = `url(${previewCanvas.toDataURL()})`;
    });
    
    container.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        state.framePattern = btn.dataset.pattern;
        renderFramePatternOptions();
        renderResultsStrip();
      });
    });
  }

  // Pattern drawing functions
  function drawChristmasPattern(ctx, width, height) {
    // Red background
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 0, width, height);
    // White snowflakes/bells pattern
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let x = 10; x < width; x += 25) {
      for (let y = 10; y < height; y += 25) {
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
        // Cross shape for snowflake
        ctx.fillRect(x - 6, y - 1, 12, 2);
        ctx.fillRect(x - 1, y - 6, 2, 12);
      }
    }
  }

  function drawEverydayPattern(ctx, width, height) {
    // Soft beige background (like card stock)
    ctx.fillStyle = '#fdf6e3';
    ctx.fillRect(0, 0, width, height);
    // Subtle dot pattern (like recycled paper)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    for (let x = 0; x < width; x += 8) {
      for (let y = 0; y < height; y += 8) {
        ctx.beginPath();
        ctx.arc(x, y, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Adjust CSS filter strength by modifying numeric values
  function adjustFilterStrength(css, strength) {
    if (strength >= 1) return css;
    if (strength <= 0) return 'none';
    
    return css.replace(/(-?\d+\.?\d*)/g, (match) => {
      const val = parseFloat(match);
      // Adjust brightness, contrast, saturate, and opacity values
      // Non-numeric functions (sepia, hue-rotate) pass through
      return String(val * strength + (1 - strength));
    });
  }

  function drawGinghamPattern(ctx, width, height) {
    // Light pink/blue gingham
    const colors = ['#fce7f3', '#bfdbfe', '#fdf2f8', '#eff6ff'];
    const squareSize = 15;
    for (let x = 0; x < width; x += squareSize) {
      for (let y = 0; y < height; y += squareSize) {
        const colorIndex = Math.floor(x / squareSize + y / squareSize) % colors.length;
        ctx.fillStyle = colors[colorIndex];
        ctx.fillRect(x, y, squareSize, squareSize);
      }
    }
  }

  function drawFloralPattern(ctx, width, height) {
    // Pastel floral background
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(0, 0, width, height);
    // Simple flower shapes
    ctx.fillStyle = 'rgba(244, 114, 182, 0.6)';
    for (let x = 20; x < width; x += 35) {
      for (let y = 20; y < height; y += 35) {
        // Draw a simple 5-petal flower
        for (let i = 0; i < 5; i++) {
          const angle = (i * Math.PI * 2) / 5;
          const px = x + Math.cos(angle) * 6;
          const py = y + Math.sin(angle) * 6;
          ctx.beginPath();
          ctx.arc(px, py, 4, 0, Math.PI * 2);
          ctx.fill();
        }
        // Center
        ctx.fillStyle = 'rgba(249, 115, 22, 0.8)';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(244, 114, 182, 0.6)';
      }
    }
  }

  function drawDotsPattern(ctx, width, height) {
    // Polka dots
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#ec4899';
    const dotRadius = 5;
    const spacing = 20;
    for (let x = spacing; x < width; x += spacing) {
      for (let y = spacing; y < height; y += spacing) {
        ctx.beginPath();
        ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawHeartsPattern(ctx, width, height) {
    // Cream background with scattered pink hearts
    ctx.fillStyle = '#fdf2f8';
    ctx.fillRect(0, 0, width, height);
    const spacing = 34;
    for (let row = 0; row * spacing < height + spacing; row++) {
      for (let col = 0; col * spacing < width + spacing; col++) {
        const x = col * spacing + (row % 2 === 0 ? 0 : spacing / 2);
        const y = row * spacing;
        const size = 14;
        ctx.fillStyle = row % 2 === 0 ? 'rgba(236, 72, 153, 0.75)' : 'rgba(244, 114, 182, 0.65)';
        ctx.beginPath();
        ctx.moveTo(x, y + size * 0.3);
        ctx.bezierCurveTo(x, y, x - size * 0.5, y, x - size * 0.5, y + size * 0.3);
        ctx.bezierCurveTo(x - size * 0.5, y + size * 0.55, x - size * 0.1, y + size * 0.75, x, y + size);
        ctx.bezierCurveTo(x + size * 0.1, y + size * 0.75, x + size * 0.5, y + size * 0.55, x + size * 0.5, y + size * 0.3);
        ctx.bezierCurveTo(x + size * 0.5, y, x, y, x, y + size * 0.3);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  function drawDaisiesPattern(ctx, width, height) {
    // Soft sage background with white daisies
    ctx.fillStyle = '#eef6ec';
    ctx.fillRect(0, 0, width, height);
    const spacing = 40;
    for (let row = 0; row * spacing < height + spacing; row++) {
      for (let col = 0; col * spacing < width + spacing; col++) {
        const x = col * spacing + (row % 2 === 0 ? 0 : spacing / 2);
        const y = row * spacing;
        // Petals
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        for (let i = 0; i < 8; i++) {
          const angle = (i * Math.PI * 2) / 8;
          ctx.beginPath();
          ctx.ellipse(x + Math.cos(angle) * 6, y + Math.sin(angle) * 6, 4, 7, angle, 0, Math.PI * 2);
          ctx.fill();
        }
        // Center
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawLeopardPattern(ctx, width, height) {
    // Tan background with brown rosettes
    ctx.fillStyle = '#e8c99b';
    ctx.fillRect(0, 0, width, height);
    const spacing = 46;
    for (let row = 0; row * spacing < height + spacing; row++) {
      for (let col = 0; col * spacing < width + spacing; col++) {
        const x = col * spacing + (row % 2 === 0 ? 0 : spacing / 2);
        const y = row * spacing;
        // Rosette: ring of dark blobs around a lighter centre
        ctx.fillStyle = '#7c4a21';
        for (let i = 0; i < 5; i++) {
          const angle = (i * Math.PI * 2) / 5 + (row + col) * 0.4;
          ctx.beginPath();
          ctx.arc(x + Math.cos(angle) * 11, y + Math.sin(angle) * 9, 5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#d9a86b';
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
        // Small solid flecks between rosettes
        ctx.fillStyle = '#7c4a21';
        ctx.beginPath();
        ctx.arc(x + spacing / 2, y + spacing / 2, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawCherriesPattern(ctx, width, height) {
    // Blush background with cherry pairs
    ctx.fillStyle = '#fde8ee';
    ctx.fillRect(0, 0, width, height);
    const spacing = 56;
    for (let row = 0; row * spacing < height + spacing; row++) {
      for (let col = 0; col * spacing < width + spacing; col++) {
        const x = col * spacing + (row % 2 === 0 ? 0 : spacing / 2);
        const y = row * spacing;
        // Stems
        ctx.strokeStyle = '#4d7c0f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x, y + 18);
        ctx.quadraticCurveTo(x + 4, y + 6, x + 14, y + 4);
        ctx.moveTo(x, y + 18);
        ctx.quadraticCurveTo(x - 2, y + 8, x - 10, y + 6);
        ctx.stroke();
        // Cherries
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(x - 10, y + 12, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 14, y + 10, 6, 0, Math.PI * 2);
        ctx.fill();
        // Leaf
        ctx.fillStyle = '#65a30d';
        ctx.beginPath();
        ctx.ellipse(x + 8, y + 2, 7, 3, -0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Apply film grain effect
  function applyFilmGrain(ctx, width, height, intensity = 0.08) {
    const imageData = ctx.getImageData(0, 0, width, height);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const grain = (Math.random() - 0.5) * 255 * intensity;
      data[i] = Math.min(255, Math.max(0, data[i] + grain));     // R
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + grain)); // G
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + grain)); // B
    }
    ctx.putImageData(imageData, 0, 0);
  }

  async function renderCard(photoDataUrl, index) {
    const sizeConfig = cardSizes[state.cardSize];
    const cardWidth = sizeConfig.width;
    const cardHeight = sizeConfig.height;
    const photoW = sizeConfig.photoWidth;
    const photoH = sizeConfig.photoHeight;
    const bottomStripH = sizeConfig.bottomStrip;
    
    const cardCanvas = document.createElement('canvas');
    cardCanvas.width = cardWidth;
    cardCanvas.height = cardHeight + bottomStripH;
    const ctx = cardCanvas.getContext('2d');
    
    // White card stock background with rounded corners
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, cardWidth, cardHeight + bottomStripH);
    
    // Soft shadow on card
    ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 4;
    
    const img = new Image();
    img.src = photoDataUrl;
    await new Promise(resolve => { img.onload = resolve; });
    
    // Photo inset with padding
    const photoPaddingX = 10;
    const photoPaddingY = 10;
    const photoX = photoPaddingX;
    const photoY = photoPaddingY;
    const photoWWithPadding = photoW;
    const photoHWithPadding = photoH;
    
    // Apply film look filter if set with strength support
    const filmLookConfig = filmLooks[state.filmLook];
    if (filmLookConfig && filmLookConfig.css && filmLookConfig.css !== 'none') {
      // Apply strength multiplier to filter values
      const strength = state.filmLookStrength || 1;
      ctx.filter = adjustFilterStrength(filmLookConfig.css, strength);
    }
    
    // Apply frame pattern as background behind photo if in card mode and pattern is selected
    if (state.cardMode && state.framePattern !== 'none' && framePatterns[state.framePattern]?.draw) {
      // Draw pattern in photo area
      const patternX = photoX - 5;
      const patternY = photoY - 5;
      const patternW = photoW + 10;
      const patternH = photoH + 10;
      ctx.save();
      roundRect(ctx, patternX, patternY, patternW, patternH, 8);
      ctx.clip();
      framePatterns[state.framePattern].draw(ctx, patternW, patternH);
      ctx.restore();
    }
    
    // Apply regular filter if set (for strip mode compatibility)
    if (state.filter && filters[state.filter]?.css && filters[state.filter].css !== 'none') {
      ctx.filter = filters[state.filter].css;
    }
    
    // Apply pan and zoom
    const zoom = state.photoZoom[index] || 1.0;
    const pan = state.photoPan[index] || { x: 0, y: 0 };
    const drawW = photoW * zoom;
    const drawH = photoH * zoom;
    const drawX = photoX + (photoW - drawW) / 2 + pan.x;
    const drawY = photoY + (photoH - drawH) / 2 + pan.y;
    
    // Draw photo with pan/zoom
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    
    // Reset shadow for frame
    ctx.shadowColor = 'transparent';
    
    // Frame border around photo using frameConfig
    const frameConfig = frames[state.frameStyle];
    const frameColor = frameColors[state.frameColor] || '#ffffff';
    
    if (frameConfig && frameConfig.style !== 'none') {
      ctx.save();
      ctx.lineWidth = Math.max(frameConfig.border, 1);
      ctx.strokeStyle = frameColor;
      
      const radius = Math.min(8, frameConfig.radius);
      
      // Draw the frame border around photo
      const drawX = photoX - Math.max(frameConfig.border / 2, 2);
      const drawY = photoY - Math.max(frameConfig.border / 2, 2);
      const drawW = photoW + Math.max(frameConfig.border, 4);
      const drawH = photoH + Math.max(frameConfig.border, 4);
      
      roundRect(ctx, drawX, drawY, drawW, drawH, radius);
      ctx.stroke();
      ctx.restore();
    }
    
    // Wide bottom strip (like Polaroid)
    ctx.filter = 'none';
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, cardHeight, cardWidth, bottomStripH);

    const captionText = (state.caption || '').trim();
    if (captionText) {
      const captionY = state.dateOverlay
        ? cardHeight + bottomStripH * 0.38
        : cardHeight + bottomStripH / 2;
      drawCaption(ctx, captionText, cardWidth / 2, captionY, cardWidth - 32, Math.max(14, Math.round(bottomStripH * 0.26)), state.captionFont, state.captionColor);
    }

    // Date overlay text on card bottom
    if (state.dateOverlay) {
      const dateStr = state.dateOverlay.format(new Date());
      ctx.fillStyle = '#1a1a1a';
      ctx.textAlign = 'center';
      if (captionText) {
        ctx.font = 'bold 12px Arial';
        ctx.fillText(dateStr, cardWidth / 2, cardHeight + bottomStripH - 12);
      } else {
        ctx.font = 'bold 16px Arial';
        ctx.fillText(dateStr, cardWidth / 2, cardHeight + bottomStripH / 2 + 6);
      }
    }
    
    // Apply film grain effect for film looks (except original)
    if (state.filmLook !== 'original') {
      applyFilmGrain(ctx, cardWidth, cardHeight + bottomStripH, 0.06);
    }
    
    // Draw doodle strokes on this card (offset by card position)
    if (state.drawings && state.drawings.length > 0) {
      const cardOffsetY = index * (cardHeight + bottomStripH);
      state.drawings.forEach(stroke => {
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = stroke.size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        stroke.points.forEach((pt, i) => {
          // Scale points from results canvas to card canvas
          const scaleX = cardWidth / 1200; // assuming 1200 is the strip width
          const scaleY = (cardHeight + bottomStripH) / (1600 / state.photos.length); // approximate
          if (i === 0) ctx.moveTo(pt.x * scaleX, cardOffsetY + pt.y * scaleY);
          else ctx.lineTo(pt.x * scaleX, cardOffsetY + pt.y * scaleY);
        });
        ctx.stroke();
      });
    }
    
    // Draw stickers on this card
    if (state.stickerPositions && state.stickerPositions[index]) {
      state.stickerPositions[index].forEach(sticker => {
        ctx.save();
        ctx.translate(photoX + (sticker.x / 100) * photoW, photoY + (sticker.y / 100) * photoH);
        ctx.rotate((sticker.rotation || 0) * Math.PI / 180);
        ctx.font = `${sticker.size || 60}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sticker.emoji, 0, 0);
        ctx.restore();
      });
    }
    
    return cardCanvas;
  }

  async function capturePhoto() {
    if (state.photos.length >= state.totalShots) return;
    if (!video || !video.videoWidth) return;
    
    playSound('shutter');
    
    const flash = document.createElement('div');
    flash.className = 'absolute inset-0 bg-white z-30 pointer-events-none';
    flash.style.animation = 'flash 0.1s ease-out';
    cameraContainer.appendChild(flash);
    setTimeout(() => flash.remove(), 100);
    
    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = video.videoWidth;
    tempCanvas.height = video.videoHeight;
    const tempCtx = tempCanvas.getContext('2d');

    // Mirror the capture the same way the preview is mirrored.
    if (state.mirror) {
      tempCtx.translate(tempCanvas.width, 0);
      tempCtx.scale(-1, 1);
    }
    tempCtx.drawImage(video, 0, 0);
    tempCtx.setTransform(1, 0, 0, 1, 0, 0);
    
    if (state.filter !== 'none' && filters[state.filter]) {
      tempCtx.filter = filters[state.filter].css;
      tempCtx.drawImage(tempCanvas, 0, 0);
      tempCtx.filter = 'none';
    }
    
    const capturedUrl = tempCanvas.toDataURL('image/png');
    if (retakeIndex !== null) {
      state.photos.splice(retakeIndex, 0, capturedUrl);
      lastCaptureIndex = retakeIndex;
      retakeIndex = null;
    } else {
      state.photos.push(capturedUrl);
      lastCaptureIndex = state.photos.length - 1;
    }
    state.currentShot = state.photos.length;
    updateShotCounter();
    
    // Announce photo capture for screen readers
    announcePhotoCapture(state.currentShot, state.totalShots);
    
    if (state.photos.length < state.totalShots) {
      await showCountdown();
    } else {
      await showResults();
    }
  }

  async function showResults() {
    pendingUploadUrl = null;
    retakeIndex = null;
    lastCaptureIndex = null;
    photoPreviewOverlay.classList.add('hidden');
    cameraContainer.classList.add('hidden');
    setCameraControlsVisible(false);
    await renderResultsStrip();
    renderRetakeButtons();
    resultsPanel.classList.remove('hidden');
    setupStickerInteraction();
  }

  // ---- Uploaded photos (read locally, never uploaded to a server) ----
  let uploadQueue = [];
  let pendingUploadUrl = null;
  let retakeIndex = null;
  let lastCaptureIndex = null;

  function handleUploadFiles(fileList) {
    if (pendingUploadUrl) return; // a preview is already open
    const files = Array.from(fileList || []).filter(file => file && file.type && file.type.startsWith('image/'));
    if (uploadInput) uploadInput.value = '';
    if (!files.length) return;
    const remaining = state.totalShots - state.photos.length;
    if (remaining <= 0) return;
    uploadQueue = files.slice(0, remaining);
    processNextUpload();
  }

  async function processNextUpload() {
    if (!uploadQueue.length) {
      pendingUploadUrl = null;
      if (state.photos.length >= state.totalShots) {
        await showResults();
      } else {
        photoPreviewOverlay.classList.add('hidden');
        cameraContainer.classList.remove('hidden');
        setCameraControlsVisible(true);
        updateShotCounter();
      }
      return;
    }
    const file = uploadQueue.shift();
    try {
      const dataUrl = await fileToCaptureFrame(file);
      pendingUploadUrl = dataUrl;
      showUploadPreview(dataUrl);
    } catch (err) {
      console.error('Could not use uploaded image:', err);
      processNextUpload();
    }
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(reader.error || new Error('Could not read file'));
      reader.readAsDataURL(file);
    });
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Image failed to load'));
      img.src = src;
    });
  }

  // Center-crop cover into the same 3:4 frame the camera preview shows.
  function drawImageCover(ctx, img, x, y, w, h) {
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    if (!iw || !ih) return;
    const scale = Math.max(w / iw, h / ih);
    const sw = w / scale;
    const sh = h / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;
    ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  }

  async function fileToCaptureFrame(file) {
    const dataUrl = await readFileAsDataUrl(file);
    const img = await loadImage(dataUrl);
    const targetW = 900;
    const targetH = 1200;
    const out = document.createElement('canvas');
    out.width = targetW;
    out.height = targetH;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, targetW, targetH);
    drawImageCover(ctx, img, 0, 0, targetW, targetH);
    return out.toDataURL('image/png');
  }

  function showUploadPreview(dataUrl) {
    photoPreviewCanvas.width = 900;
    photoPreviewCanvas.height = 1200;
    loadImage(dataUrl).then(img => {
      if (!pendingUploadUrl) return;
      const ctx = photoPreviewCanvas.getContext('2d');
      ctx.clearRect(0, 0, photoPreviewCanvas.width, photoPreviewCanvas.height);
      ctx.drawImage(img, 0, 0, photoPreviewCanvas.width, photoPreviewCanvas.height);
    }).catch(err => console.error('Could not preview upload:', err));
    captureBtn.classList.add('hidden');
    shotCounter.classList.remove('hidden');
    photoPreviewOverlay.classList.remove('hidden');
  }

  function showCountdown() {
    return new Promise(resolve => {
      const countdownEl = countdownOverlay.querySelector('div');
      let count = state.countdownSeconds;
      countdownOverlay.classList.remove('hidden');
      if (countdownEl) countdownEl.textContent = count;
      
      // Announce countdown for screen readers
      announceCountdown(count);
      
      const interval = setInterval(() => {
        count--;
        if (count <= 0) {
          clearInterval(interval);
          countdownOverlay.classList.add('hidden');
          announceCountdown(0);
          resolve();
        } else if (countdownEl) {
          countdownEl.textContent = count;
          announceCountdown(count);
        }
      }, 1000);
    });
  }

  function retakePhoto() {
    photoPreviewOverlay.classList.add('hidden');
    if (pendingUploadUrl) {
      pendingUploadUrl = null;
      uploadQueue = [];
      captureBtn.classList.remove('hidden');
      shotCounter.classList.remove('hidden');
      cameraContainer.classList.remove('hidden');
      return;
    }
    if (lastCaptureIndex !== null) {
      state.photos.splice(lastCaptureIndex, 1);
      retakeIndex = lastCaptureIndex;
      lastCaptureIndex = null;
      state.currentShot = retakeIndex + 1;
    } else {
      state.photos.pop();
      state.currentShot = state.photos.length;
    }
    updateShotCounter();
    captureBtn.classList.remove('hidden');
    shotCounter.classList.remove('hidden');
    controlsPanel.classList.add('hidden');
  }

  async function keepPhoto() {
    if (pendingUploadUrl) {
      if (retakeIndex !== null) {
        state.photos.splice(retakeIndex, 0, pendingUploadUrl);
        retakeIndex = null;
      } else {
        state.photos.push(pendingUploadUrl);
      }
      pendingUploadUrl = null;
      state.currentShot = state.photos.length;
      updateShotCounter();
      if (state.photos.length >= state.totalShots) {
        await showResults();
      } else {
        await processNextUpload();
      }
      return;
    }
    photoPreviewOverlay.classList.add('hidden');
    lastCaptureIndex = null;
    if (state.currentShot < state.totalShots) {
      captureBtn.classList.remove('hidden');
      shotCounter.classList.remove('hidden');
    } else {
      controlsPanel.classList.remove('hidden');
      switchTab('frame');
    }
  }

  // ---- Per-photo retake ----
  function renderRetakeButtons() {
    if (!retakeRow) return;
    if (!state.photos.length) {
      retakeRow.innerHTML = '';
      return;
    }
    retakeRow.innerHTML = state.photos.map((_, i) => `
      <button type="button" data-retake="${i}" class="px-3 py-2 text-xs font-semibold rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors" aria-label="Retake photo ${i + 1}">Retake ${i + 1}</button>
    `).join('');
    retakeRow.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => retakePhotoAt(parseInt(btn.dataset.retake, 10)));
    });
  }

  function retakePhotoAt(index) {
    if (index < 0 || index >= state.photos.length) return;
    state.photos.splice(index, 1);
    if (state.photoPan[index] !== undefined) state.photoPan.splice(index, 1);
    if (state.photoZoom[index] !== undefined) state.photoZoom.splice(index, 1);
    if (state.drawings[index] !== undefined) state.drawings.splice(index, 1);
    retakeIndex = index;
    lastCaptureIndex = null;
    state.currentShot = index + 1;
    state.selectedPhotoIndex = Math.min(state.selectedPhotoIndex || 0, Math.max(0, state.photos.length - 1));
    resultsPanel.classList.add('hidden');
    resultsEditControls.classList.add('hidden');
    editPhotosBtn.classList.remove('hidden');
    resetFromResultsBtn.classList.remove('hidden');
    controlsPanel.classList.add('hidden');
    photoPreviewOverlay.classList.add('hidden');
    cameraContainer.classList.remove('hidden');
    setCameraControlsVisible(true);
    updateShotCounter();
  }

  function openStickerModal(sticker) {
    stickerPhotoSelector.innerHTML = state.photos.map((photo, i) => `
      <button data-photo-index="${i}" class="w-16 h-16 rounded-lg overflow-hidden border-2 ${i === 0 ? 'border-[var(--color-primary)]' : 'border-transparent'} flex-shrink-0" aria-label="Photo ${i + 1}">
        <img src="${photo}" class="w-full h-full object-cover">
      </button>
    `).join('');
    
    let selectedPhotoIndex = 0;
    stickerPhotoSelector.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedPhotoIndex = parseInt(btn.dataset.photoIndex);
        stickerPhotoSelector.querySelectorAll('button').forEach(b => b.classList.toggle('border-[var(--color-primary)]', b === btn));
      });
    });
    
    stickerGrid.innerHTML = stickers.map(s => `
      <button data-sticker="${s.id}" class="w-14 h-14 rounded-xl border-2 border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors flex items-center justify-center text-3xl" aria-label="${s.name}">
        ${s.emoji}
      </button>
    `).join('');
    
    stickerGrid.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const stickerId = btn.dataset.sticker;
        const stickerData = stickers.find(s => s.id === stickerId);
        if (stickerData) {
          addStickerToPhoto(selectedPhotoIndex, stickerData);
          closeModal(stickerModal);
        }
      });
    });
    
    openModal(stickerModal);
  }

  function addStickerToPhoto(photoIndex, sticker) {
    if (!state.stickerPositions[photoIndex]) state.stickerPositions[photoIndex] = [];
    state.stickerPositions[photoIndex].push({
      ...sticker,
      x: 50,
      y: 50,
      size: 60,
      rotation: 0
    });
    renderPhotoPreview(photoIndex);
    renderResultsStrip();
  }

  function renderPhotoPreview(photoIndex) {
    // This would re-render the photo with stickers applied
  }

  // Drag & Drop Sticker System (inspired by Photobooth-io and BopBooth)
  let dragSticker = null;
  let dragStickerElement = null;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let isDraggingSticker = false;
  let selectedStickerIndex = -1;
  let selectedStickerPhotoIndex = -1;
  const resultsStripContainer = document.getElementById('results-strip-container');
  const resultsStripCanvas = document.getElementById('results-strip-canvas');
  
  // Initialize sticker positions array
  function initStickerPositions() {
    if (!state.stickerPositions || state.stickerPositions.length !== state.photos.length) {
      state.stickerPositions = state.photos.map(() => []);
    }
  }
  
  function openStickerModal() {
    initStickerPositions();
    const stickerPhotoSelector = document.getElementById('sticker-photo-selector');
    const stickerGrid = document.getElementById('sticker-grid');
    const stickerModal = document.getElementById('sticker-modal');
    
    // Build photo selector
    stickerPhotoSelector.innerHTML = state.photos.map((_, i) => `
      <button data-photo-index="${i}" class="w-16 h-16 rounded-lg border-2 border-[var(--color-border)] overflow-hidden flex-shrink-0 ${i === 0 ? 'border-[var(--color-primary)]' : ''}" aria-label="Photo ${i + 1}">
        <img src="${state.photos[i]}" alt="Photo ${i + 1}" class="w-full h-full object-cover">
      </button>
    `).join('');
    
    let selectedPhotoIndex = 0;
    stickerPhotoSelector.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedPhotoIndex = parseInt(btn.dataset.photoIndex);
        stickerPhotoSelector.querySelectorAll('button').forEach(b => b.classList.toggle('border-[var(--color-primary)]', b === btn));
      });
    });
    
    stickerGrid.innerHTML = stickers.map(s => `
      <button data-sticker="${s.id}" class="w-14 h-14 rounded-xl border-2 border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors flex items-center justify-center text-3xl cursor-grab active:cursor-grabbing" aria-label="${s.name}" draggable="true">
        ${s.emoji}
      </button>
    `).join('');
    
    // Add drag start handlers
    stickerGrid.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('dragstart', (e) => {
        const stickerId = btn.dataset.sticker;
        const stickerData = stickers.find(s => s.id === stickerId);
        if (stickerData) {
          dragSticker = { ...stickerData, photoIndex: selectedPhotoIndex };
          e.dataTransfer.setData('text/plain', stickerId);
          e.dataTransfer.effectAllowed = 'copy';
          btn.classList.add('opacity-50');
        }
      });
      btn.addEventListener('dragend', (e) => {
        btn.classList.remove('opacity-50');
      });
      btn.addEventListener('click', () => {
        const stickerId = btn.dataset.sticker;
        const stickerData = stickers.find(s => s.id === stickerId);
        if (stickerData) {
          addStickerToPhoto(selectedPhotoIndex, stickerData);
          closeModal(stickerModal);
        }
      });
    });
    
    openModal(stickerModal);
  }
  
  function addStickerToPhoto(photoIndex, sticker) {
    if (!state.stickerPositions[photoIndex]) state.stickerPositions[photoIndex] = [];
    const newSticker = {
      ...sticker,
      x: 50, // percentage
      y: 50,
      size: 60,
      rotation: 0
    };
    state.stickerPositions[photoIndex].push(newSticker);
    renderResultsStrip();
  }
  
  // Set up drop zone on results canvas
  if (resultsStripContainer) {
    resultsStripContainer.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
      resultsStripContainer.classList.add('bg-[var(--color-primary)]/5');
    });
    
    resultsStripContainer.addEventListener('dragleave', (e) => {
      if (!resultsStripContainer.contains(e.relatedTarget)) {
        resultsStripContainer.classList.remove('bg-[var(--color-primary)]/5');
      }
    });
    
    resultsStripContainer.addEventListener('drop', (e) => {
      e.preventDefault();
      resultsStripContainer.classList.remove('bg-[var(--color-primary)]/5');
      
      const stickerId = e.dataTransfer.getData('text/plain');
      if (stickerId && dragSticker) {
        const stickerData = stickers.find(s => s.id === stickerId);
        if (stickerData) {
          // Calculate position relative to the photo cell
          const rect = resultsStripContainer.getBoundingClientRect();
          const layoutConfig = layouts[state.layout];
          const stripWidth = 1200;
          const stripHeight = layoutConfig.aspect === '1/1' ? 1200 : layoutConfig.aspect === '16/9' ? 675 : 1600;
          const scaleX = rect.width / stripWidth;
          const scaleY = rect.height / stripHeight;
          
          const dropX = (e.clientX - rect.left) / scaleX;
          const dropY = (e.clientY - rect.top) / scaleY;
          
          // Find which photo cell this corresponds to
          const grid = layoutConfig.grid;
          const cellWidth = stripWidth / Math.max(...grid);
          const cellHeight = (stripHeight - (state.caption ? Math.max(80, Math.round(stripHeight * 0.075)) : 0)) / grid.length;
          
          let photoIndex = 0;
          for (let row = 0; row < grid.length; row++) {
            const cols = grid[row];
            for (let col = 0; col < cols; col++) {
              if (photoIndex >= state.photos.length) break;
              const x = col * cellWidth;
              const y = row * cellHeight;
              if (dropX >= x && dropX <= x + cellWidth && dropY >= y && dropY <= y + cellHeight) {
                // Add sticker at relative position within this cell
                const relX = ((dropX - x) / cellWidth) * 100;
                const relY = ((dropY - y) / cellHeight) * 100;
                addStickerToPhotoAtPosition(photoIndex, stickerData, relX, relY);
                return;
              }
              photoIndex++;
            }
          }
        }
      }
      dragSticker = null;
    });
  }
  
  function addStickerToPhotoAtPosition(photoIndex, sticker, x, y) {
    if (!state.stickerPositions[photoIndex]) state.stickerPositions[photoIndex] = [];
    const newSticker = {
      ...sticker,
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
      size: 60,
      rotation: 0
    };
    state.stickerPositions[photoIndex].push(newSticker);
    renderResultsStrip();
  }
  
  // Sticker manipulation on results canvas
  function setupStickerInteraction() {
    if (!resultsStripCanvas) return;
    
    resultsStripCanvas.addEventListener('mousedown', (e) => {
      if (state.cardMode) return; // Only for strip mode
      const rect = resultsStripCanvas.getBoundingClientRect();
      const layoutConfig = layouts[state.layout];
      const stripWidth = 1200;
      const stripHeight = layoutConfig.aspect === '1/1' ? 1200 : layoutConfig.aspect === '16/9' ? 675 : 1600;
      const scaleX = rect.width / stripWidth;
      const scaleY = rect.height / stripHeight;
      
      const clickX = (e.clientX - rect.left) / scaleX;
      const clickY = (e.clientY - rect.top) / scaleY;
      
      // Check if clicking on a sticker
      const grid = layoutConfig.grid;
      const cellWidth = stripWidth / Math.max(...grid);
      const captionBand = state.caption ? Math.max(80, Math.round(stripHeight * 0.075)) : 0;
      const cellHeight = (stripHeight - captionBand) / grid.length;
      
      let photoIndex = 0;
      for (let row = 0; row < grid.length; row++) {
        const cols = grid[row];
        for (let col = 0; col < cols; col++) {
          if (photoIndex >= state.photos.length) break;
          const cellX = col * cellWidth;
          const cellY = row * cellHeight;
          
          if (state.stickerPositions[photoIndex]) {
            state.stickerPositions[photoIndex].forEach((sticker, stickerIdx) => {
              const stickerX = cellX + (sticker.x / 100) * cellWidth;
              const stickerY = cellY + (sticker.y / 100) * cellHeight;
              const stickerSize = sticker.size;
              
              const dist = Math.sqrt((clickX - stickerX) ** 2 + (clickY - stickerY) ** 2);
              if (dist < stickerSize) {
                selectedStickerIndex = stickerIdx;
                selectedStickerPhotoIndex = photoIndex;
                isDraggingSticker = true;
                dragOffsetX = clickX - stickerX;
                dragOffsetY = clickY - stickerY;
                resultsStripCanvas.style.cursor = 'grabbing';
                return;
              }
            });
          }
          photoIndex++;
        }
      }
    });
    
    resultsStripCanvas.addEventListener('mousemove', (e) => {
      if (!isDraggingSticker || selectedStickerIndex < 0) return;
      
      const rect = resultsStripCanvas.getBoundingClientRect();
      const layoutConfig = layouts[state.layout];
      const stripWidth = 1200;
      const stripHeight = layoutConfig.aspect === '1/1' ? 1200 : layoutConfig.aspect === '16/9' ? 675 : 1600;
      const scaleX = rect.width / stripWidth;
      const scaleY = rect.height / stripHeight;
      
      const clickX = (e.clientX - rect.left) / scaleX;
      const clickY = (e.clientY - rect.top) / scaleY;
      
      const grid = layoutConfig.grid;
      const cellWidth = stripWidth / Math.max(...grid);
      const captionBand = state.caption ? Math.max(80, Math.round(stripHeight * 0.075)) : 0;
      const cellHeight = (stripHeight - captionBand) / grid.length;
      
      let photoIndex = 0;
      for (let row = 0; row < grid.length; row++) {
        const cols = grid[row];
        for (let col = 0; col < cols; col++) {
          if (photoIndex >= state.photos.length) break;
          const cellX = col * cellWidth;
          const cellY = row * cellHeight;
          
          if (photoIndex === selectedStickerPhotoIndex) {
            const newX = ((clickX - cellX - dragOffsetX) / cellWidth) * 100;
            const newY = ((clickY - cellY - dragOffsetY) / cellHeight) * 100;
            
            if (state.stickerPositions[photoIndex] && state.stickerPositions[photoIndex][selectedStickerIndex]) {
              state.stickerPositions[photoIndex][selectedStickerIndex].x = Math.max(0, Math.min(100, newX));
              state.stickerPositions[photoIndex][selectedStickerIndex].y = Math.max(0, Math.min(100, newY));
              renderResultsStrip();
            }
          }
          photoIndex++;
        }
      }
    });
    
    resultsStripCanvas.addEventListener('mouseup', () => {
      if (isDraggingSticker) {
        isDraggingSticker = false;
        selectedStickerIndex = -1;
        selectedStickerPhotoIndex = -1;
        resultsStripCanvas.style.cursor = 'default';
      }
    });
    
    resultsStripCanvas.addEventListener('mouseleave', () => {
      if (isDraggingSticker) {
        isDraggingSticker = false;
        selectedStickerIndex = -1;
        selectedStickerPhotoIndex = -1;
        resultsStripCanvas.style.cursor = 'default';
      }
    });
  }
  
  function resetPhotobooth() {
    state.photos = [];
    state.currentShot = 0;
    state.drawings = [];
    state.stickerPositions = [];
    state.dateOverlay = null;
    state.filter = 'none';
    state.frameColor = 'classic';
    state.cameraEffect = 'none';
    // Reset dual camera state
    state.duoMode = false;
    if (backCameraStream) {
      backCameraStream.getTracks().forEach(track => track.stop());
      backCameraStream = null;
    }
    cameraDisplayBack.classList.add('hidden');
    cameraDisplayBack.srcObject = null;
    cameraContainer.style.display = '';
    cameraContainer.style.flexDirection = '';
    cameraContainer.classList.remove('dual-cam-active');
    dualCamToggleBtn.classList.remove('bg-[var(--color-primary)]', 'text-white');
    dualCamToggleBtn.setAttribute('aria-pressed', 'false');
    // Reset card mode state
    state.cardMode = false;
    state.cardSize = 'classic';
    state.filmLook = 'original';
    state.filmLookStrength = 1;
    state.photoPan = [];
    state.photoZoom = [];
    state.framePattern = 'none';
    state.selectedPhotoIndex = 0;
    // Reset caption + countdown + pending uploads
    state.caption = '';
    state.captionFont = 'Inter';
    state.captionColor = '#111111';
    uploadQueue = [];
    pendingUploadUrl = null;
    retakeIndex = null;
    lastCaptureIndex = null;
    setCountdownSeconds(3);
    syncCaptionControls();
    renderCaptionColorOptions();
    // Reset UI
    cardModeToggleBtn?.setAttribute('aria-pressed', 'false');
    cardModeToggleBtn?.classList.remove('bg-[var(--color-primary)]', 'text-white');
    cardModeToggleBtn?.classList.add('bg-white/80');
    dateToggle.checked = false;
    dateFormatOptions.classList.add('hidden');
    updateShotCounter();
    renderLayoutOptions();
    renderFrameOptions();
    renderFrameColorOptions();
    renderCameraStyleOptions();
    renderFilterOptions();
    renderStickerOptions();
    renderDateFormatOptions();
    renderCardSizeOptions();
    renderFilmLookOptions();
    renderFramePatternOptions();
    controlsPanel.classList.add('hidden');
    resultsPanel.classList.add('hidden');
    resultsEditControls.classList.add('hidden');
    editPhotosBtn.classList.remove('hidden');
    resetFromResultsBtn.classList.remove('hidden');
    if (retakeRow) retakeRow.innerHTML = '';
    cameraContainer.classList.remove('hidden');
    setCameraControlsVisible(true);
  }

  async function downloadStrip() {
    // Card mode: download individual cards
    if (state.cardMode) {
      await downloadCards();
      return;
    }
    
    const format = state.downloadFormat || 'png';
    
    if (format === 'story') {
      await downloadStoryExport();
      return;
    }
    if (format === 'post') {
      await downloadPostExport();
      return;
    }
    if (format === 'gif') {
      const stripCanvas = await composeStripCanvas();
      await downloadAsGif(stripCanvas, `snapgrid-${state.layout}-${Date.now()}`);
      return;
    }
    
    // Default: PNG or PDF
    const stripCanvas = await composeStripCanvas();
    await downloadResultCanvas(stripCanvas, `snapgrid-${state.layout}-${Date.now()}`);
  }

  // Single strip composer: the results preview, PNG/PDF download, share and story all use it.
  async function composeStripCanvas() {
    const layoutConfig = layouts[state.layout];
    const frameConfig = frames[state.frameStyle];
    const frameColor = frameColors[state.frameColor] || '#ffffff';
    
    const stripWidth = 1200;
    const stripHeight = layoutConfig.aspect === '1/1' ? 1200 : layoutConfig.aspect === '16/9' ? 675 : 1600;
    
    const stripCanvas = document.createElement('canvas');
    stripCanvas.width = stripWidth;
    stripCanvas.height = stripHeight;
    const ctx = stripCanvas.getContext('2d');
    
    ctx.fillStyle = frameColor;
    ctx.fillRect(0, 0, stripWidth, stripHeight);

    // Reserve a band at the bottom for the caption (empty caption draws nothing).
    const captionText = (state.caption || '').trim();
    const captionBand = captionText ? Math.max(80, Math.round(stripHeight * 0.075)) : 0;
    const photosHeight = stripHeight - captionBand;
    
    const grid = layoutConfig.grid;
    const totalPhotos = state.photos.length;
    let photoIndex = 0;
    
    const cellWidth = stripWidth / Math.max(...grid);
    const cellHeight = photosHeight / grid.length;
    const padding = Math.max(frameConfig.border, 8);
    
    for (let row = 0; row < grid.length; row++) {
      const cols = grid[row];
      for (let col = 0; col < cols; col++) {
        if (photoIndex >= totalPhotos) break;
        
        const x = col * cellWidth + padding;
        const y = row * cellHeight + padding;
        const w = cellWidth - padding * 2;
        const h = cellHeight - padding * 2;
        
        const img = new Image();
        img.src = state.photos[photoIndex];
        await new Promise(resolve => { img.onload = resolve; });
        
        ctx.save();
        if (state.filter && filters[state.filter]?.css) {
          ctx.filter = filters[state.filter].css;
        }
        // Subtle shadow under each photo cell to match card look
        ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
        ctx.shadowBlur = 12;
        ctx.shadowOffsetY = 4;
        
        // Apply photo shape mask
        applyPhotoShapeMask(ctx, x, y, w, h, state.photoShape);
        
        // Apply pan/zoom for this photo
        const pan = state.photoPan[photoIndex] || { x: 0, y: 0 };
        const zoom = state.photoZoom[photoIndex] || 1;
        const sourceW = img.width;
        const sourceH = img.height;
        const destW = sourceW / zoom;
        const destH = sourceH / zoom;
        const sourceX = (sourceW - destW) / 2 + pan.x * destW;
        const sourceY = (sourceH - destH) / 2 + pan.y * destH;
        
        ctx.drawImage(img, sourceX, sourceY, destW, destH, x, y, w, h);
        ctx.shadowColor = 'transparent';

        // Draw frame border or bars around photo cell based on frame style
        if (frameConfig.style === 'bars') {
          const barHeight = Math.round(h * 0.14); // cinematic letterbox bars (~14% of cell height)
          ctx.fillStyle = '#000000';
          ctx.fillRect(x, y, w, barHeight); // top bar
          ctx.fillRect(x, y + h - barHeight, w, barHeight); // bottom bar
        } else if (frameConfig.style === 'double') {
          ctx.lineWidth = frameConfig.border;
          ctx.strokeStyle = frameColor;
          roundRect(ctx, x, y, w, h, frameConfig.radius); // outer border
          ctx.stroke();
          const inset = frameConfig.border + 2;
          roundRect(ctx, x + inset, y + inset, w - inset * 2, h - inset * 2, Math.max(0, frameConfig.radius - inset)); // inner border
          ctx.stroke();
        } else if (frameConfig.style === 'rounded') {
          const r = Math.min(w, h) / 2;
          const cx = x + w / 2;
          const cy = y + h / 2;
          ctx.lineWidth = frameConfig.border;
          ctx.strokeStyle = frameColor;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        } else if (frameConfig.style !== 'none' && frameConfig.border > 0) {
          ctx.lineWidth = frameConfig.border;
          if (frameConfig.style === 'dashed') {
            ctx.setLineDash([frameConfig.border * 2, frameConfig.border * 2]);
          }
          ctx.strokeStyle = frameColor;
          roundRect(ctx, x, y, w, h, frameConfig.radius);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        ctx.restore();
        
        // Draw stickers (from drag & drop system)
        if (state.stickerPositions && state.stickerPositions[photoIndex]) {
          state.stickerPositions[photoIndex].forEach(sticker => {
            ctx.save();
            ctx.translate(x + (sticker.x / 100) * w, y + (sticker.y / 100) * h);
            ctx.rotate((sticker.rotation || 0) * Math.PI / 180);
            ctx.font = `${sticker.size || 60}px Arial`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sticker.emoji, 0, 0);
            ctx.restore();
          });
        }
        
        photoIndex++;
      }
    }
    
    if (state.dateOverlay) {
      const dateStr = state.dateOverlay.format(new Date());
      ctx.font = 'bold 32px Arial';
      ctx.fillStyle = '#1a1a1a';
      ctx.textAlign = 'right';
      ctx.fillText(dateStr, stripWidth - 40, stripHeight - captionBand - 24);
    }
    
    // Apply film look for strip mode
    const filmLookConfig = filmLooks[state.filmLook];
    if (filmLookConfig && filmLookConfig.css && filmLookConfig.css !== 'none') {
      ctx.filter = filmLookConfig.css;
      ctx.drawImage(stripCanvas, 0, 0);
      ctx.filter = 'none';
    }
    
    // Apply film grain for strip mode
    if (state.filmLook !== 'original') {
      applyFilmGrain(ctx, stripWidth, stripHeight, 0.06);
    }

    // Caption is drawn after the film look so it stays crisp and keeps its colour.
    if (captionText) {
      drawCaption(ctx, captionText, stripWidth / 2, stripHeight - captionBand / 2, stripWidth - 120, Math.max(26, Math.round(stripWidth * 0.035)), state.captionFont, state.captionColor);
    }
    
    // Date overlay (bottom right)
    if (state.dateOverlay) {
      const dateStr = state.dateOverlay.format(new Date());
      ctx.font = 'bold 24px Arial';
      ctx.fillStyle = '#1a1a1a';
      ctx.textAlign = 'right';
      ctx.fillText(dateStr, stripWidth - 20, stripHeight - captionBand - 10);
    }
    
    // Draw doodle strokes on the final canvas
    if (state.drawings && state.drawings.length > 0) {
      state.drawings.forEach(stroke => {
        ctx.strokeStyle = stroke.color;
        ctx.lineWidth = stroke.size;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        stroke.points.forEach((pt, i) => {
          if (i === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
      });
    }
    
    // Draw watermark
    drawWatermark(ctx, stripWidth, stripHeight);
    
    return stripCanvas;
  }

  async function downloadCards() {
    const compositeCanvas = await composeCardsCanvas();
    await downloadResultCanvas(compositeCanvas, `snapgrid-card-${Date.now()}`);
  }

  // Single card-row composer: results preview, download, share and story all use it.
  async function composeCardsCanvas() {
    const sizeConfig = cardSizes[state.cardSize];
    const cardW = sizeConfig.width;
    const cardH = sizeConfig.height;
    const cardWithBottomStrip = cardH + sizeConfig.bottomStrip;
    
    // Calculate composite height for all cards
    const totalCards = state.photos.length;
    const compositeHeight = cardWithBottomStrip * totalCards;
    const compositeWidth = cardW;
    
    const compositeCanvas = document.createElement('canvas');
    compositeCanvas.width = compositeWidth;
    compositeCanvas.height = compositeHeight;
    const ctx = compositeCanvas.getContext('2d');
    
    // Render each card
    for (let i = 0; i < state.photos.length; i++) {
      const cardCanvas = await renderCard(state.photos[i], i);
      ctx.drawImage(cardCanvas, 0, i * cardWithBottomStrip);
    }

    return compositeCanvas;
  }

  async function downloadResultCanvas(canvas, filename) {
    if (state.downloadFormat === 'png') {
      downloadCanvasAsPng(canvas, filename);
    } else if (state.downloadFormat === 'gif') {
      await downloadAsGif(canvas, filename);
    } else {
      const { jsPDF } = await import('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(filename + '.pdf');
    }
    playSound('success');
  }

  async function downloadAsGif(canvas, filename) {
    if (!window.SnapGridExport?.exportGifFromFrames) {
      alert('GIF export not available in this browser');
      return;
    }
    // Create frames for animation (bounce effect)
    const frames = [];
    const frameCount = 6;
    const photos = state.cardMode ? state.photos : state.photos;
    
    for (let i = 0; i < frameCount; i++) {
      const frameCanvas = document.createElement('canvas');
      frameCanvas.width = canvas.width;
      frameCanvas.height = canvas.height;
      const ctx = frameCanvas.getContext('2d');
      
      // Bounce animation: flip horizontally on alternate frames
      ctx.save();
      if (i % 2 === 1) ctx.scale(-1, 1);
      ctx.drawImage(canvas, i % 2 === 1 ? -canvas.width : 0, 0);
      ctx.restore();
      
      frames.push(frameCanvas);
    }
    
    const blob = await exportGifFromFrames(frames, {
      width: canvas.width,
      height: canvas.height,
      delay: 50
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename + '.gif';
    a.click();
    URL.revokeObjectURL(url);
  }

  // Video Export (MP4/WebM) for Reels/TikTok - inspired by RollBooth & LensBooth
  async function downloadVideo(format) {
    // Check for MediaRecorder support
    if (!window.MediaRecorder) {
      alert(`Video export (${format.toUpperCase()}) requires a modern browser with MediaRecorder support.`);
      return;
    }
    
    const mimeType = format === 'mp4' ? 'video/mp4' : 'video/webm';
    const supported = MediaRecorder.isTypeSupported(mimeType);
    
    if (!supported) {
      alert(`Your browser doesn't support ${format.toUpperCase()} export. Try the other format.`);
      return;
    }
    
    showToast(`Generating ${format.toUpperCase()} video...`);
    
    try {
      // Compose the strip canvas
      const stripCanvas = state.cardMode ? await composeCardsCanvas() : await composeStripCanvas();
      
      // Create video frames from the photos with transitions
      const videoFrames = await createVideoFrames(stripCanvas, format);
      
      // Record video using MediaRecorder
      const blob = await recordVideoFromFrames(videoFrames, mimeType);
      
      // Download
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `snapgrid-${state.layout}-${Date.now()}.${format}`;
      a.click();
      URL.revokeObjectURL(url);
      
      showToast(`${format.toUpperCase()} video saved! Ready for Reels/TikTok.`);
      playSound('success');
    } catch (err) {
      console.error('Video export failed:', err);
      showToast(`Video export failed: ${err.message}`);
    }
  }
  
  async function createVideoFrames(stripCanvas, format) {
    // Create animated frames: Ken Burns effect (pan/zoom) on each photo
    const layoutConfig = layouts[state.layout];
    const frameCount = 150; // 5 seconds at 30fps
    const frames = [];
    
    // Calculate photo positions (same as composeStripCanvas)
    const stripWidth = stripCanvas.width;
    const stripHeight = stripCanvas.height;
    const captionText = (state.caption || '').trim();
    const captionBand = captionText ? Math.max(80, Math.round(stripHeight * 0.075)) : 0;
    const photosHeight = stripHeight - captionBand;
    const grid = layoutConfig.grid;
    const totalPhotos = state.photos.length;
    
    const cellWidth = stripWidth / Math.max(...grid);
    const cellHeight = photosHeight / grid.length;
    const frameConfig = frames[state.frameStyle];
    const padding = Math.max(frameConfig?.border || 8, 8);
    
    // Load all photos
    const photoImages = [];
    for (let i = 0; i < totalPhotos; i++) {
      const img = new Image();
      img.src = state.photos[i];
      await new Promise(resolve => { img.onload = resolve; });
      photoImages.push(img);
    }
    
    // Pre-calculate photo positions
    const photoPositions = [];
    let photoIndex = 0;
    for (let row = 0; row < grid.length; row++) {
      const cols = grid[row];
      for (let col = 0; col < cols; col++) {
        if (photoIndex >= totalPhotos) break;
        const x = col * cellWidth + padding;
        const y = row * cellHeight + padding;
        const w = cellWidth - padding * 2;
        const h = cellHeight - padding * 2;
        photoPositions.push({ x, y, w, h, index: photoIndex });
        photoIndex++;
      }
    }
    
    // Create frames with Ken Burns animation
    for (let frameIdx = 0; frameIdx < frameCount; frameIdx++) {
      const frameCanvas = document.createElement('canvas');
      frameCanvas.width = stripWidth;
      frameCanvas.height = stripHeight;
      const ctx = frameCanvas.getContext('2d');
      
      // Background
      const frameColor = frameColors[state.frameColor] || '#ffffff';
      ctx.fillStyle = frameColor;
      ctx.fillRect(0, 0, stripWidth, stripHeight);
      
      // Progress through the animation (0 to 1)
      const progress = frameIdx / (frameCount - 1);
      
      // Draw each photo with Ken Burns effect
      for (const pos of photoPositions) {
        const img = photoImages[pos.index];
        const pan = state.photoPan[pos.index] || { x: 0, y: 0 };
        const zoom = state.photoZoom[pos.index] || 1;
        
        // Ken Burns: slowly zoom in/out and pan
        const zoomProgress = zoom + (progress * 0.15 - 0.075); // ±7.5% zoom
        const panXProgress = pan.x + (progress * 0.1 - 0.05); // ±5% pan
        const panYProgress = pan.y + (progress * 0.1 - 0.05);
        
        const sourceW = img.width;
        const sourceH = img.height;
        const destW = sourceW / zoomProgress;
        const destH = sourceH / zoomProgress;
        const sourceX = Math.max(0, Math.min(sourceW - destW, (sourceW - destW) / 2 + panXProgress * destW));
        const sourceY = Math.max(0, Math.min(sourceH - destH, (sourceH - destH) / 2 + panYProgress * destH));
        
        ctx.save();
        // Apply filter if set
        if (state.filter && filters[state.filter]?.css) {
          ctx.filter = filters[state.filter].css;
        }
        // Apply photo shape mask
        applyPhotoShapeMask(ctx, pos.x, pos.y, pos.w, pos.h, state.photoShape);
        ctx.drawImage(img, sourceX, sourceY, destW, destH, pos.x, pos.y, pos.w, pos.h);
        ctx.restore();
      }
      
      // Draw caption if present
      if (captionText) {
        ctx.fillStyle = state.captionColor || '#111111';
        ctx.font = `bold ${Math.round(stripHeight * 0.04)}px ${state.captionFont || 'Inter'}, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const captionY = stripHeight - captionBand / 2;
        ctx.fillText(captionText, stripWidth / 2, captionY);
      }
      
      frames.push(frameCanvas);
    }
    
    return frames;
  }
  
  async function recordVideoFromFrames(frames, mimeType) {
    // Create a canvas stream
    const canvas = frames[0];
    const stream = canvas.captureStream(30); // 30 FPS
    
    const recorder = new MediaRecorder(stream, { mimeType });
    const chunks = [];
    
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    
    return new Promise((resolve, reject) => {
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        resolve(blob);
      };
      recorder.onerror = (e) => reject(e.error);
      
      recorder.start();
      
      // Draw frames to the canvas at 30fps
      let frameIdx = 0;
      const drawFrame = () => {
        if (frameIdx >= frames.length) {
          recorder.stop();
          return;
        }
        const ctx = canvas.getContext('2d');
        ctx.drawImage(frames[frameIdx], 0, 0);
        frameIdx++;
        requestAnimationFrame(drawFrame);
      };
      
      drawFrame();
    });
  }

  function downloadCanvasAsPng(canvas, filename) {
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  function canvasToBlob(canvas) {
    return new Promise((resolve, reject) => {
      if (!canvas.toBlob) {
        reject(new Error('Canvas toBlob is not supported'));
        return;
      }
      canvas.toBlob(blob => {
        if (blob) resolve(blob);
        else reject(new Error('Could not encode image'));
      }, 'image/png');
    });
  }

  async function shareResults() {
    try {
      const canvas = state.cardMode ? await composeCardsCanvas() : await composeStripCanvas();
      const blob = await canvasToBlob(canvas);
      const file = new File([blob], `snapgrid-${Date.now()}.png`, { type: 'image/png' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: 'My SnapGrid photostrip' });
        playSound('success');
        return;
      }
      // Web Share with files is unavailable: use the normal download.
      await downloadStrip();
    } catch (err) {
      if (err && err.name === 'AbortError') return; // user closed the share sheet
      console.warn('Share unavailable, falling back to download:', err);
      await downloadStrip();
    }
  }

  async function downloadStory() {
    try {
      const source = state.cardMode ? await composeCardsCanvas() : await composeStripCanvas();
      const story = document.createElement('canvas');
      story.width = 1080;
      story.height = 1920;
      const ctx = story.getContext('2d');

      // Cyan-to-indigo gradient backdrop
      const gradient = ctx.createLinearGradient(0, 0, 0, story.height);
      gradient.addColorStop(0, '#22d3ee');
      gradient.addColorStop(0.5, '#4f46e5');
      gradient.addColorStop(1, '#1e1b4b');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, story.width, story.height);

      // Soft centre glow behind the strip
      const glow = ctx.createRadialGradient(540, 820, 40, 540, 820, 720);
      glow.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
      glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, story.width, story.height);

      // Wordmark
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#ffffff';
      ctx.font = "bold 68px 'Inter', Arial, sans-serif";
      ctx.fillText('SnapGrid', 540, 190);
      ctx.font = "600 24px 'Inter', Arial, sans-serif";
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.fillText('P H O T O B O O T H', 540, 234);

      // Fit the finished strip (or card row) inside the 9:16 frame
      const maxW = 760;
      const maxH = 1180;
      const scale = Math.min(maxW / source.width, maxH / source.height);
      const w = Math.round(source.width * scale);
      const h = Math.round(source.height * scale);
      const x = Math.round((story.width - w) / 2);
      const y = Math.round(960 - h / 2);

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 60;
      ctx.shadowOffsetY = 26;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x - 16, y - 16, w + 32, h + 32);
      ctx.restore();
      ctx.drawImage(source, x, y, w, h);

      // Date line + credit
      const dateStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.font = "500 30px 'Inter', Arial, sans-serif";
      ctx.fillText(dateStr, 540, 1792);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = "400 22px 'Inter', Arial, sans-serif";
      ctx.fillText('Made with SnapGrid', 540, 1836);

      downloadCanvasAsPng(story, `snapgrid-story-${Date.now()}`);
      playSound('success');
    } catch (err) {
      console.error('Could not build story image:', err);
    }
  }

  // Instagram Story Export (9:16 - 1080x1920)
  async function downloadStoryExport() {
    try {
      const source = state.cardMode ? await composeCardsCanvas() : await composeStripCanvas();
      const story = document.createElement('canvas');
      story.width = 1080;
      story.height = 1920;
      const ctx = story.getContext('2d');

      // Use custom background color or gradient
      const bgColor = state.bgReplacementColor || 'transparent';
      if (bgColor !== 'transparent' && bgColor !== 'custom') {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, story.width, story.height);
      } else if (bgColor === 'custom' && state.customBgColor) {
        ctx.fillStyle = state.customBgColor;
        ctx.fillRect(0, 0, story.width, story.height);
      } else {
        // Default gradient backdrop
        const gradient = ctx.createLinearGradient(0, 0, 0, story.height);
        gradient.addColorStop(0, '#22d3ee');
        gradient.addColorStop(0.5, '#4f46e5');
        gradient.addColorStop(1, '#1e1b4b');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, story.width, story.height);
      }

      // Soft centre glow behind the strip
      const glow = ctx.createRadialGradient(540, 820, 40, 540, 820, 720);
      glow.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
      glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, story.width, story.height);

      // Wordmark
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#ffffff';
      ctx.font = "bold 68px 'Inter', Arial, sans-serif";
      ctx.fillText('SnapGrid', 540, 190);
      ctx.font = "600 24px 'Inter', Arial, sans-serif";
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.fillText('P H O T O B O O T H', 540, 234);

      // Fit the finished strip (or card row) inside the 9:16 frame
      const maxW = 760;
      const maxH = 1180;
      const scale = Math.min(maxW / source.width, maxH / source.height);
      const w = Math.round(source.width * scale);
      const h = Math.round(source.height * scale);
      const x = Math.round((story.width - w) / 2);
      const y = Math.round(960 - h / 2);

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
      ctx.shadowBlur = 60;
      ctx.shadowOffsetY = 26;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x - 16, y - 16, w + 32, h + 32);
      ctx.restore();
      ctx.drawImage(source, x, y, w, h);

      // Date line + credit
      const dateStr = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.font = "500 30px 'Inter', Arial, sans-serif";
      ctx.fillText(dateStr, 540, 1792);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = "400 22px 'Inter', Arial, sans-serif";
      ctx.fillText('Made with SnapGrid', 540, 1836);

      downloadCanvasAsPng(story, `snapgrid-story-${Date.now()}`);
      playSound('success');
    } catch (err) {
      console.error('Could not build story image:', err);
    }
  }

  // Instagram Post Export (1:1 - 1080x1080)
  async function downloadPostExport() {
    try {
      const source = state.cardMode ? await composeCardsCanvas() : await composeStripCanvas();
      const post = document.createElement('canvas');
      post.width = 1080;
      post.height = 1080;
      const ctx = post.getContext('2d');

      // Use custom background color or default
      const bgColor = state.bgReplacementColor || 'transparent';
      if (bgColor !== 'transparent' && bgColor !== 'custom') {
        ctx.fillStyle = bgColor;
        ctx.fillRect(0, 0, post.width, post.height);
      } else if (bgColor === 'custom' && state.customBgColor) {
        ctx.fillStyle = state.customBgColor;
        ctx.fillRect(0, 0, post.width, post.height);
      } else {
        // Default light gradient
        const gradient = ctx.createLinearGradient(0, 0, post.width, post.height);
        gradient.addColorStop(0, '#f8fafc');
        gradient.addColorStop(1, '#e2e8f0');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, post.width, post.height);
      }

      // Fit the finished strip inside the 1:1 frame with padding
      const padding = 80;
      const maxW = post.width - padding * 2;
      const maxH = post.height - padding * 2 - 100; // Space for branding
      const scale = Math.min(maxW / source.width, maxH / source.height);
      const w = Math.round(source.width * scale);
      const h = Math.round(source.height * scale);
      const x = Math.round((post.width - w) / 2);
      const y = Math.round((post.height - h - 100) / 2);

      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.25)';
      ctx.shadowBlur = 40;
      ctx.shadowOffsetY = 20;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x - 16, y - 16, w + 32, h + 32);
      ctx.restore();
      ctx.drawImage(source, x, y, w, h);

      // Branding at bottom
      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
      ctx.font = "500 28px 'Inter', Arial, sans-serif";
      ctx.textAlign = 'center';
      ctx.fillText('Made with SnapGrid', post.width / 2, post.height - 40);

      downloadCanvasAsPng(post, `snapgrid-post-${Date.now()}`);
      playSound('success');
    } catch (err) {
      console.error('Could not build post image:', err);
    }
  }

  // Print functionality
  async function printStrip() {
    try {
      const canvas = state.cardMode ? await composeCardsCanvas() : await composeStripCanvas();
      const dataUrl = canvas.toDataURL('image/png');
      
      // Create a print window
      const printWindow = window.open('', '_blank');
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Print SnapGrid Photo Strip</title>
            <style>
              @page { margin: 0; size: auto; }
              body { margin: 0; padding: 20px; display: flex; flex-direction: column; align-items: center; min-height: 100vh; font-family: system-ui; background: #f5f5f5; }
              .print-container { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); max-width: 100%; }
              img { max-width: 100%; height: auto; display: block; }
              .print-info { text-align: center; margin-top: 16px; color: #666; font-size: 14px; }
              @media print {
                body { background: none; padding: 0; }
                .print-container { box-shadow: none; padding: 0; }
                .no-print { display: none !important; }
              }
            </style>
          </head>
          <body>
            <div class="print-container">
              <img src="${dataUrl}" alt="SnapGrid Photo Strip">
              <div class="print-info">
                <p>Made with SnapGrid</p>
                <p>${new Date().toLocaleDateString()}</p>
              </div>
            </div>
            <button class="no-print mt-4 px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary-hover)]" onclick="window.print()">Print</button>
            <script>
              window.onload = function() {
                setTimeout(() => window.print(), 500);
              };
            <\/script>
          </body>
        </html>
      `);
      printWindow.document.close();
      playSound('success');
    } catch (err) {
      console.error('Print failed:', err);
    }
  }

  async function renderResultsStrip() {
    // Card mode: render individual Polaroid cards
    if (state.cardMode) {
      await renderCardsStrip();
      return;
    }
    if (!state.photos.length) return;

    const stripCanvas = await composeStripCanvas();
    
    // Render to results canvas (scale to fit container)
    const resultsCanvas = resultsStripCanvas;
    const scale = Math.min(1000 / stripCanvas.width, 400 / stripCanvas.height);
    resultsCanvas.width = stripCanvas.width;
    resultsCanvas.height = stripCanvas.height;
    const rCtx = resultsCanvas.getContext('2d');
    rCtx.drawImage(stripCanvas, 0, 0);
    
    // Set CSS max-height to maintain aspect ratio
    resultsCanvas.style.maxHeight = `${stripCanvas.height * scale * 0.9}px`;
  }

  async function renderCardsStrip() {
    if (!state.photos.length) return;
    const compositeCanvas = await composeCardsCanvas();
    
    // Render to results canvas
    const resultsCanvas = resultsStripCanvas;
    const scale = Math.min(800 / compositeCanvas.width, 600 / compositeCanvas.height);
    resultsCanvas.width = compositeCanvas.width;
    resultsCanvas.height = compositeCanvas.height;
    const rCtx = resultsCanvas.getContext('2d');
    rCtx.drawImage(compositeCanvas, 0, 0);
    
    // Set CSS max-height to maintain aspect ratio
    resultsCanvas.style.maxHeight = `${compositeCanvas.height * scale}px`;
  }

  // Apply photo shape mask
  function applyPhotoShapeMask(ctx, x, y, w, h, shape) {
    ctx.beginPath();
    const cx = x + w / 2;
    const cy = y + h / 2;
    const r = Math.min(w, h) / 2;
    
    switch (shape) {
      case 'circle':
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        break;
      case 'rounded':
        roundRect(ctx, x, y, w, h, Math.min(w, h) * 0.2);
        break;
      case 'heart':
        drawHeart(ctx, cx, cy, r);
        break;
      case 'polaroid':
        // Rectangle with extra bottom space for caption
        ctx.rect(x, y, w, h + 20);
        break;
      case 'square':
        const size = Math.min(w, h);
        const sx = x + (w - size) / 2;
        const sy = y + (h - size) / 2;
        ctx.rect(sx, sy, size, size);
        break;
      default: // rectangle
        ctx.rect(x, y, w, h);
    }
    ctx.clip();
    
    // Draw shape border if specified
    if (state.shapeBorderWidth > 0 && shape !== 'rectangle') {
      ctx.strokeStyle = state.shapeBorderColor;
      ctx.lineWidth = state.shapeBorderWidth;
      ctx.stroke();
    }
  }
  
  function drawHeart(ctx, cx, cy, r) {
    ctx.moveTo(cx, cy + r * 0.3);
    ctx.bezierCurveTo(cx, cy - r * 0.2, cx - r, cy - r * 0.5, cx - r, cy - r * 0.2);
    ctx.bezierCurveTo(cx - r, cy - r * 0.6, cx - r * 0.5, cy - r, cx, cy - r * 0.3);
    ctx.bezierCurveTo(cx + r * 0.5, cy - r, cx + r, cy - r * 0.6, cx + r, cy - r * 0.2);
    ctx.bezierCurveTo(cx + r, cy - r * 0.5, cx, cy - r * 0.2, cx, cy + r * 0.3);
  }
  
  // Draw watermark
  function drawWatermark(ctx, canvasWidth, canvasHeight) {
    if (!state.watermarkText) return;
    
    ctx.save();
    ctx.globalAlpha = state.watermarkOpacity;
    ctx.fillStyle = state.watermarkColor;
    ctx.font = `${state.watermarkSize}px ${state.watermarkFont}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const textWidth = ctx.measureText(state.watermarkText).width;
    const textHeight = state.watermarkSize;
    
    if (state.watermarkDiagonal) {
      // Diagonal repeat pattern
      const angle = -Math.PI / 4;
      const spacing = textWidth + 50;
      const rows = Math.ceil((canvasWidth + canvasHeight) / spacing);
      
      ctx.translate(canvasWidth / 2, canvasHeight / 2);
      ctx.rotate(angle);
      
      for (let i = -rows; i < rows; i++) {
        for (let j = -rows; j < rows; j++) {
          const x = i * spacing;
          const y = j * spacing;
          ctx.fillText(state.watermarkText, x, y);
        }
      }
    } else {
      // Single watermark at bottom right
      ctx.fillText(state.watermarkText, canvasWidth - textWidth / 2 - 20, canvasHeight - textHeight / 2 - 20);
    }
    
    ctx.restore();
  }

  function roundRect(ctx, x, y, width, height, radius) {
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  init();