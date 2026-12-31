export type Language = 'en' | 'km';

export interface Translations {
  brand: string;
  nav: {
    home: string;
    bias: string;
    camera: string;
    review: string;
    style: string;
  };
  actions: {
    takePhoto: string;
    startOver: string;
    back: string;
    select: string;
    start: string;
    capturing: string;
    retryCamera: string;
    retake: string;
    view: string;
    continueToSave: string;
    downloadPng: string;
    saveToPhotos: string;
    preparingPng: string;
    downloadedPng: string;
    close: string;
    style: string;
    home: string;
    changeBias: string;
    switchToLight: string;
    switchToDark: string;
    languageLabel: string;
  };
  home: {
    title: string;
    subtitle: string;
    highlights: string;
    features: {
      title: string;
      desc: string;
    }[];
    groupAlt: string;
    groupPlaceholderTitle: string;
    groupPlaceholderHint: string;
  };
  bias: {
    title: string;
    subtitle: string;
    relationshipLine1: string;
    relationshipLine2: string;
    relationshipInline: string;
  };
  camera: {
    title: string;
    withMember: string;
    poseProgress: string;
    takingShot: string;
    readyLine: string;
    startingLine: string;
    unavailableLine: string;
    openingTitle: string;
    openingBody: string;
    helperNote: string;
    liveStrip: string;
    youLabel: string;
    currentSlot: string;
    errors: {
      deniedTitle: string;
      deniedBody: string;
      missingTitle: string;
      missingBody: string;
      unsupportedTitle: string;
      unsupportedBody: string;
      unknownTitle: string;
      unknownBody: string;
    };
  };
  review: {
    title: string;
    subtitle: string;
  };
  background: {
    title: string;
    subtitle: string;
    solidsHeading: string;
    patternsHeading: string;
    captionTitle: string;
    captionDesc: string;
    names: Record<string, string>;
  };
  save: {
    title: string;
    subtitle: string;
    exportError: string;
    pressAndHoldHint: string;
    metaLine: string;
  };
  strip: {
    captionWith: string;
    yourShotAlt: string;
  };
  footer: {
    unofficial: string;
    privacy: string;
  };
  poses: Record<string, { label: string; cue: string }[]>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brand: 'Bias Frame',
    nav: {
      home: 'Home',
      bias: 'Bias',
      camera: 'Camera',
      review: 'Review',
      style: 'Style',
    },
    actions: {
      takePhoto: 'Take photo',
      startOver: 'Start over',
      back: 'Back',
      select: 'Select',
      start: 'Start',
      capturing: 'Capturing…',
      retryCamera: 'Retry camera',
      retake: 'Retake',
      view: 'View',
      continueToSave: 'Continue to save',
      downloadPng: 'Download PNG',
      saveToPhotos: 'Save to Photos',
      preparingPng: 'Preparing PNG…',
      downloadedPng: 'Downloaded PNG',
      close: 'Close',
      style: 'Style',
      home: 'Home',
      changeBias: 'Pick a different bias',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
      languageLabel: 'Language',
    },
    home: {
      title: 'Bias Frame',
      subtitle:
        'Step into a four-cut fan photobooth beside your bias. Every shot stays in its own crisp frame, processed privately in your browser.',
      highlights: '4 cuts · Side-by-side strip · High-res PNG',
      features: [
        {
          title: 'Private on device',
          desc: 'Camera shots are processed directly in your browser with zero uploads.',
        },
        {
          title: 'Four-cut pose guide',
          desc: 'Follow each member frame with a smooth 3-second countdown per shot.',
        },
        {
          title: 'Custom print export',
          desc: 'Choose colors or patterns and download a crisp 1200px wide PNG strip.',
        },
      ],
      groupAlt: 'CORTIS group photo',
      groupPlaceholderTitle: 'Group Photo',
      groupPlaceholderHint: 'Place your photo at /public/group.jpg',
    },
    bias: {
      title: 'Pick your Bias',
      subtitle: 'Choose who shares your four-cut photostrip.',
      relationshipLine1: 'relationship',
      relationshipLine2: 'with',
      relationshipInline: 'relationship with',
    },
    camera: {
      title: 'Strike four poses',
      withMember: 'with',
      poseProgress: 'Pose',
      takingShot: 'Taking shot',
      readyLine: 'Camera ready · 3s countdown per shot',
      startingLine: 'Starting camera…',
      unavailableLine: 'Camera unavailable',
      openingTitle: 'Opening camera',
      openingBody: 'Accept the browser permission prompt to see your live preview.',
      helperNote:
        'Your preview is mirrored like a real photobooth. When you select Start, four photos capture automatically with a 3-second countdown each.',
      liveStrip: 'Live strip',
      youLabel: 'You',
      currentSlot: 'Current',
      errors: {
        deniedTitle: 'Camera access blocked',
        deniedBody:
          'Allow camera permission in your browser settings, then select Retry camera to start taking photos.',
        missingTitle: 'No camera found',
        missingBody:
          'Connect a webcam or switch to a device with a camera, then try again.',
        unsupportedTitle: 'Camera unavailable',
        unsupportedBody:
          'This browser does not support camera capture. Try opening Bias Frame in Chrome, Safari, or Firefox.',
        unknownTitle: 'Could not start camera',
        unknownBody:
          'Another app may be using your camera. Close it and select Retry camera.',
      },
    },
    review: {
      title: 'Your four cuts are ready',
      subtitle:
        'Review your strip. Retake anytime or continue to customize your background.',
    },
    background: {
      title: 'Strip background',
      subtitle: 'Choose a color or pattern. Your live preview updates immediately.',
      solidsHeading: 'Solid colors',
      patternsHeading: 'Patterns & finishes',
      captionTitle: 'Strip title and date',
      captionDesc: 'Adds Bias Frame, member name, and date in the bottom margin.',
      names: {
        charcoal: 'Near Black',
        'studio-teal': 'Studio Teal',
        'chalk-ivory': 'Chalk White',
        'cool-mist': 'Cool Mist',
        'slate-blue': 'Slate Navy',
        'dusty-rose': 'Muted Clay',
        'warm-paper': 'Warm Cream',
        'deep-moss': 'Deep Pine',
        'teal-gradient': 'Mist Gradient',
        'film-sprockets': '35mm Film',
        'fine-stripes': 'Pinstripe',
        'grid-paper': 'Studio Grid',
        'polka-dot': 'Dot Matrix',
        checker: 'Soft Check',
        'diagonal-hatch': 'Diagonal Line',
        'night-teal': 'Deep Gradient',
      },
    },
    save: {
      title: 'Save your strip',
      subtitle:
        'Export a high-resolution PNG directly from your browser. Nothing is uploaded.',
      exportError: 'Could not export the strip image. Please try again.',
      pressAndHoldHint: 'Press and hold the image to save it',
      metaLine: '1200px wide PNG · Separate bordered cells',
    },
    strip: {
      captionWith: 'with',
      yourShotAlt: 'Your shot',
    },
    footer: {
      unofficial: 'made by : Chhairin',
      privacy: 'Photos stay in your browser · No uploads',
    },
    poses: {
      martin: [
        { label: 'Tilted Smile', cue: 'Tilt your head with a bright smile' },
        { label: 'Hand by Ear', cue: 'Turn slightly and raise one hand' },
        { label: 'Reach Forward', cue: 'Reach toward the camera playfully' },
        { label: 'Shy Cover', cue: 'Cover one eye with your hand' },
      ],
      seonghyeon: [
        { label: 'Playful Shock', cue: 'Rest one hand on your cheek' },
        { label: 'Calm Gaze', cue: 'Look straight at the lens calmly' },
        { label: 'Cool Pose', cue: 'Rest one finger under your nose' },
        { label: 'Big Grin', cue: 'Lean in with a big grin' },
      ],
      keonho: [
        { label: 'Close Profile', cue: 'Bring your hand near your chin' },
        { label: 'Cheek Touch', cue: 'Frame your cheek with your fingers' },
        { label: 'Side Gaze', cue: 'Turn into a sharp side profile' },
        { label: 'Front Look', cue: 'Look forward with a cool stare' },
      ],
      juhoon: [
        { label: 'Hand on Face', cue: 'Frame one eye with your hand' },
        { label: 'Bright Smile', cue: 'Look up with a relaxed smile' },
        { label: 'Hair Sweep', cue: 'Brush your hair and glance aside' },
        { label: 'Camera Hold', cue: 'Reach forward like holding the lens' },
      ],
      'mak-rin': [
        { label: 'Crew Selfie', cue: 'Match the cool selfie pose' },
        { label: 'Scooter Side', cue: 'Casual selfie with a nod' },
        { label: 'Cozy Hat', cue: 'Give a soft close-up look' },
        { label: 'Mirror Peace', cue: 'Flash a calm peace sign' },
      ],
    },
  },
  km: {
    brand: 'Bias Frame',
    nav: {
      home: 'ទំព័រដើម',
      bias: 'សមាជិក',
      camera: 'កាមេរ៉ា',
      review: 'ពិនិត្យមើល',
      style: 'រចនាប័ទ្ម',
    },
    actions: {
      takePhoto: 'ថតរូប',
      startOver: 'ចាប់ផ្តើមថ្មី',
      back: 'ត្រឡប់',
      select: 'ជ្រើសរើស',
      start: 'ចាប់ផ្តើម',
      capturing: 'កំពុងថត…',
      retryCamera: 'ព្យាយាមបើកម្តងទៀត',
      retake: 'ថតម្តងទៀត',
      view: 'មើលលទ្ធផល',
      continueToSave: 'បន្តទៅរក្សាទុក',
      downloadPng: 'ទាញយក PNG',
      saveToPhotos: 'រក្សាទុកក្នុងវិចិត្រសាល',
      preparingPng: 'កំពុងរៀបចំ PNG…',
      downloadedPng: 'បានទាញយក PNG',
      close: 'បិទ',
      style: 'រចនាប័ទ្ម',
      home: 'ទំព័រដើម',
      changeBias: 'ជ្រើសរើសសមាជិកផ្សេង',
      switchToLight: 'ប្តូរទៅផ្ទៃភ្លឺ',
      switchToDark: 'ប្តូរទៅផ្ទៃងងឹត',
      languageLabel: 'ភាសា',
    },
    home: {
      title: 'Bias Frame',
      subtitle:
        'ចូលរួមថតរូបបួនប៉ុស្តិ៍ជាមួយសមាជិកដែលអ្នកស្រឡាញ់។ រូបថតនីមួយៗនៅក្នុងស៊ុមផ្ទាល់ខ្លួនយ៉ាងស្អាត និងដំណើរការតែលើឧបករណ៍អ្នកប៉ុណ្ណោះ។',
      highlights: '៤ ប៉ុស្តិ៍ · ស៊ុមទន្ទឹមគ្នា · ទាញយក PNG ច្បាស់',
      features: [
        {
          title: 'ឯកជនភាពពេញលេញ',
          desc: 'រូបថតត្រូវបានដំណើរការតែក្នុងកម្មវិធីរុករករបស់អ្នក ដោយមិនបញ្ជូនទៅណាឡើយ។',
        },
        {
          title: 'ប៉ុស្តិ៍ថតទាំង ៤',
          desc: 'ថតតាមទម្រង់សមាជិកនីមួយៗ ដោយមានរាប់ថយក្រោយ ៣ វិនាទីក្នុងមួយប៉ុស្តិ៍។',
        },
        {
          title: 'រចនាផ្ទៃខាងក្រោយ',
          desc: 'ជ្រើសរើសពណ៌ ឬលំនាំស្អាតៗ ហើយទាញយកជារូប PNG ទំហំ 1200px។',
        },
      ],
      groupAlt: 'រូបថតក្រុម CORTIS',
      groupPlaceholderTitle: 'រូបថតក្រុម',
      groupPlaceholderHint: 'ដាក់រូបថតរបស់អ្នកនៅ /public/group.jpg',
    },
    bias: {
      title: 'ជ្រើសរើស Bias របស់អ្នក',
      subtitle: 'ជ្រើសរើសសមាជិកដែលអ្នកចង់ថតរូប ៤ ប៉ុស្តិ៍ជាមួយ។',
      relationshipLine1: 'ទំនាក់ទំនង',
      relationshipLine2: 'ជាមួយ',
      relationshipInline: 'ទំនាក់ទំនងជាមួយ',
    },
    camera: {
      title: 'ថតរូបទាំង ៤ ប៉ុស្តិ៍',
      withMember: 'ជាមួយ',
      poseProgress: 'ប៉ុស្តិ៍ទី',
      takingShot: 'កំពុងថតប៉ុស្តិ៍ទី',
      readyLine: 'កាមេរ៉ារួចរាល់ · រាប់ថយក្រោយ ៣ វិនាទី',
      startingLine: 'កំពុងបើកកាមេរ៉ា…',
      unavailableLine: 'កាមេរ៉ាមិនអាចប្រើបាន',
      openingTitle: 'កំពុងបើកកាមេរ៉ា',
      openingBody: 'សូមអនុញ្ញាតឱ្យប្រើកាមេរ៉ានៅលើកម្មវិធីរុករកដើម្បីមើលរូបផ្ទាល់។',
      helperNote:
        'អេក្រង់បង្ហាញដូចកញ្ចក់។ ពេលចុច ចាប់ផ្តើម កាមេរ៉ានឹងថត ៤ ប៉ុស្តិ៍ដោយស្វ័យប្រវត្តិ រាប់ថយក្រោយ ៣ វិនាទី។',
      liveStrip: 'សន្លឹករូបផ្ទាល់',
      youLabel: 'អ្នក',
      currentSlot: 'បច្ចុប្បន្ន',
      errors: {
        deniedTitle: 'ការប្រើកាមេរ៉ាត្រូវបានបដិសេធ',
        deniedBody:
          'សូមអនុញ្ញាតសិទ្ធិកាមេរ៉ាក្នុងការកំណត់កម្មវិធីរុករក រួចចុច ព្យាយាមបើកម្តងទៀត។',
        missingTitle: 'រកមិនឃើញកាមេរ៉ា',
        missingBody: 'សូមភ្ជាប់កាមេរ៉ា ឬប្តូរទៅឧបករណ៍ដែលមានកាមេរ៉ា រួចព្យាយាមម្តងទៀត។',
        unsupportedTitle: 'មិនគាំទ្រកាមេរ៉ា',
        unsupportedBody:
          'កម្មវិធីរុករកនេះមិនគាំទ្រការថតរូបទេ។ សូមសាកល្បង Chrome, Safari ឬ Firefox។',
        unknownTitle: 'មិនអាចបើកកាមេរ៉ាបាន',
        unknownBody:
          'ប្រហែលមានកម្មវិធីផ្សេងកំពុងប្រើកាមេរ៉ា។ សូមបិទវារួចព្យាយាមម្តងទៀត។',
      },
    },
    review: {
      title: 'រូបថតទាំង ៤ ប៉ុស្តិ៍រួចរាល់ហើយ',
      subtitle: 'ពិនិត្យមើលសន្លឹករូបរបស់អ្នក។ ថតម្តងទៀត ឬបន្តទៅជ្រើសរើសផ្ទៃខាងក្រោយ។',
    },
    background: {
      title: 'ផ្ទៃខាងក្រោយសន្លឹករូប',
      subtitle: 'ជ្រើសរើសពណ៌ ឬលំនាំ។ រូបមើលជាមុននឹងប្តូរភ្លាមៗ។',
      solidsHeading: 'ពណ៌សុទ្ធ',
      patternsHeading: 'លំនាំ និងផ្ទៃ',
      captionTitle: 'ចំណងជើង និងកាលបរិច្ឆេទ',
      captionDesc: 'បង្ហាញ Bias Frame ឈ្មោះសមាជិក និងកាលបរិច្ឆេទនៅខាងក្រោម។',
      names: {
        charcoal: 'ខ្មៅស្រទន់',
        'studio-teal': 'ខៀវបៃតងស្ទូឌីយោ',
        'chalk-ivory': 'សស្អាត',
        'cool-mist': 'ផ្ទៃមេឃត្រជាក់',
        'slate-blue': 'ខៀវចាស់',
        'dusty-rose': 'ដីឥដ្ឋស្រាល',
        'warm-paper': 'ក្រែមកក់ក្តៅ',
        'deep-moss': 'បៃតងស្រស់ចាស់',
        'teal-gradient': 'ជម្រាលអ័ព្ទ',
        'film-sprockets': 'ហ្វីល 35mm',
        'fine-stripes': 'ឆ្នូតស្តើង',
        'grid-paper': 'ក្រឡាស្ទូឌីយោ',
        'polka-dot': 'ចំណុចតូចៗ',
        checker: 'ក្រឡាការ៉ូ',
        'diagonal-hatch': 'បន្ទាត់ទ្រេត',
        'night-teal': 'ជម្រាលរាត្រី',
      },
    },
    save: {
      title: 'រក្សាទុកសន្លឹករូបរបស់អ្នក',
      subtitle: 'ទាញយករូប PNG កម្រិតច្បាស់ខ្ពស់ផ្ទាល់ពីកម្មវិធីរុករក។ មិនមានការផ្ទុកឡើងឡើយ។',
      exportError: 'មិនអាចទាញយករូបបានទេ។ សូមព្យាយាមម្តងទៀត។',
      pressAndHoldHint: 'ចុចសង្កត់លើរូបភាពដើម្បីរក្សាទុក',
      metaLine: 'PNG ទទឹង 1200px · ស៊ុមបំបែកដាច់ពីគ្នា',
    },
    strip: {
      captionWith: 'ជាមួយ',
      yourShotAlt: 'រូបថតរបស់អ្នក',
    },
    footer: {
      unofficial: 'made by : Chhairin',
      privacy: 'រូបថតនៅលើឧបករណ៍អ្នក · មិនមានការផ្ទុកឡើង',
    },
    poses: {
      martin: [
        { label: 'ញញឹមផ្អៀង', cue: 'ផ្អៀងក្បាលជាមួយស្នាមញញឹមស្រស់' },
        { label: 'ដៃជិតត្រចៀក', cue: 'បង្វែរខ្លួនបន្តិចហើយលើកដៃម្ខាង' },
        { label: 'លូកដៃមកមុខ', cue: 'លូកដៃមកជិតកាមេរ៉ាដោយលេងសើច' },
        { label: 'បិទភ្នែកអៀន', cue: 'យកដៃបិទភ្នែកម្ខាងស្រាលៗ' },
      ],
      seonghyeon: [
        { label: 'ភ្ញាក់ផ្អើលគួរឱ្យស្រឡាញ់', cue: 'ដាក់ដៃម្ខាងលើថ្ពាល់' },
        { label: 'សម្លឹងស្ងប់', cue: 'មើលត្រង់កាមេរ៉ាដោយស្ងប់ស្ងាត់' },
        { label: 'ប៉ុស្តិ៍ឡូយ', cue: 'ដាក់ម្រាមដៃនៅក្រោមច្រមុះ' },
        { label: 'ញញឹមធំ', cue: 'អោនមកមុខជាមួយស្នាមញញឹមរីករាយ' },
      ],
      keonho: [
        { label: 'ចំហៀងជិត', cue: 'លើកដៃដាក់ជិតចង្កា' },
        { label: 'ប៉ះថ្ពាល់', cue: 'ដាក់ម្រាមដៃក្បែរថ្ពាល់' },
        { label: 'ក្រឡេកចំហៀង', cue: 'បង្វែរមុខចំហៀងឡូយៗ' },
        { label: 'មើលត្រង់', cue: 'សម្លឹងទៅមុខដោយទំនុកចិត្ត' },
      ],
      juhoon: [
        { label: 'ដៃលើមុខ', cue: 'ដាក់ដៃបិទភ្នែកម្ខាងបន្តិច' },
        { label: 'ញញឹមស្រស់', cue: 'ញញឹមធម្មជាតិទៅកាន់កាមេរ៉ា' },
        { label: 'វែកសក់', cue: 'លើកដៃវែកសក់ហើយក្រឡេកចំហៀង' },
        { label: 'កាន់កាមេរ៉ា', cue: 'លូកដៃមកមុខដូចកាន់កញ្ចក់កាមេរ៉ា' },
      ],
      'mak-rin': [
        { label: 'សែលហ្វីជាមួយក្រុម', cue: 'ធ្វើប៉ុស្តិ៍សែលហ្វីឡូយៗ' },
        { label: 'ក្បែរម៉ូតូ', cue: 'ថតសែលហ្វីសាមញ្ញៗ' },
        { label: 'មួកទន់គួរឱ្យស្រឡាញ់', cue: 'សម្លឹងជិតដោយស្រទន់' },
        { label: 'សញ្ញាសន្តិភាព', cue: 'លើកម្រាមដៃពីរញញឹមស្ងប់' },
      ],
    },
  },
};
