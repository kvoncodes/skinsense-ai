const skinArchetypes = [
  {
    id: 'balanced',
    name: 'Balanced Guardian',
    summary:
      'Your skin shows healthy oil and water distribution with minor seasonal shifts. Focus on maintenance and targeted boosts.',
    routine: {
      morning: [
        'Gentle gel cleanser',
        'Antioxidant serum (vitamin C + ferulic acid)',
        'Lightweight moisturizer',
        'Broad spectrum SPF 30+'
      ],
      evening: [
        'Hydrating cream cleanser',
        'Niacinamide serum 5%',
        'Barrier-repair moisturizer'
      ]
    },
    products: [
      'Skin Sense Balancing Gel Cleanser',
      'Clarity Shield Vitamin C Serum',
      'Featherweight Daily Moisturizer',
      'Spectrum Guard Mineral SPF 50'
    ],
    insights: [
      'Maintain consistency—balanced skin thrives on predictable routines.',
      'Add a hydrating mask weekly when seasons change to prevent imbalance.'
    ]
  },
  {
    id: 'oily',
    name: 'Radiant Refiner',
    summary:
      'Sebum activity is elevated, especially in the T-zone. Prioritize lightweight hydration and sebum-regulating actives.',
    routine: {
      morning: [
        'Foaming enzyme cleanser',
        'Niacinamide + zinc serum',
        'Oil-free gel moisturizer',
        'Matte finish SPF 50'
      ],
      evening: [
        'Clay cleanser (3x/week)',
        'BHA exfoliant (2% salicylic acid)',
        'Water gel moisturizer'
      ]
    },
    products: [
      'Purify+ Papaya Cleanser',
      'Sebum Sense 10% Niacinamide Serum',
      'Weightless Cloud Gel Cream',
      'Invisible Veil Oil-Control SPF'
    ],
    insights: [
      'Blend chemical exfoliation (BHA) with barrier-friendly ingredients to avoid rebound oiliness.',
      'Blotting papers mid-day can manage shine without disrupting your moisture balance.'
    ]
  },
  {
    id: 'dry',
    name: 'Barrier Builder',
    summary:
      'Your skin craves moisture and barrier repair. Emphasize emollients, humectants and gentle exfoliation.',
    routine: {
      morning: [
        'Cream cleanser',
        'Hydrating essence with hyaluronic acid',
        'Ceramide-rich moisturizer',
        'Dewy mineral SPF'
      ],
      evening: [
        'Oil cleanser',
        'Peptide serum',
        'Overnight barrier balm'
      ]
    },
    products: [
      'Comfort Cream Cleanser',
      'Hydra-Quench Essence Mist',
      'Ceramide Shield Moisturizer',
      'Luminous Guard SPF 40'
    ],
    insights: [
      'Layer hydrating toners or essences within one minute of cleansing for maximal absorption.',
      'Introduce gentle lactic acid once weekly to keep texture smooth without stripping.'
    ]
  },
  {
    id: 'combination',
    name: 'Adaptive Harmonizer',
    summary:
      'Different zones show opposite needs. Alternate textures and targeted treatments to keep everything aligned.',
    routine: {
      morning: [
        'pH-balanced gel cleanser',
        'Dual-zone serum (BHA for T-zone, HA for cheeks)',
        'Adaptive moisturizer (gel-cream)',
        'Hybrid SPF with soft-focus finish'
      ],
      evening: [
        'Milk cleanser',
        'Retinal serum (3x/week)',
        'Balancing night emulsion'
      ]
    },
    products: [
      'Smart Balance Gel Cleanser',
      'Zone Sync Multi-Serum',
      'Harmoni-cream Adaptive Moisturizer',
      'Prism Veil SPF 45'
    ],
    insights: [
      'Multi-moisturize: use gel formulas on oily areas and richer creams on dry patches.',
      'Weekly multi-masking keeps both dryness and congestion in check.'
    ]
  },
  {
    id: 'sensitive',
    name: 'Calm Keeper',
    summary:
      'A reactive barrier needs barrier-strengthening ingredients and fewer actives per routine step.',
    routine: {
      morning: [
        'Ultra-gentle cream cleanser',
        'Centella + panthenol serum',
        'Ceramide recovery cream',
        'Mineral SPF with zinc oxide'
      ],
      evening: [
        'Micellar cleanse',
        'Azulene ampoule',
        'Overnight recovery mask'
      ]
    },
    products: [
      'Soothe Silk Cream Cleanser',
      'CalmSense Cica Serum',
      'Barrier Guard Recovery Cream',
      'ShieldSoft Mineral SPF 50'
    ],
    insights: [
      'Introduce new products slowly—one at a time over two weeks.',
      'Keep water lukewarm and pat skin dry to preserve the moisture barrier.'
    ]
  },
  {
    id: 'acne',
    name: 'Clarity Catalyst',
    summary:
      'Frequent breakouts indicate clogging and inflammation. Blend clarifying acids with barrier-supporting steps.',
    routine: {
      morning: [
        'Salicylic gel cleanser',
        'Niacinamide + copper peptide serum',
        'Oil-free moisturizer with green tea',
        'Non-comedogenic SPF 50'
      ],
      evening: [
        'Micellar + gel double cleanse',
        'Encapsulated retinol treatment',
        'Gel-cream with ceramides'
      ]
    },
    products: [
      'ClearStart 2% BHA Cleanser',
      'Breakout Blocker Serum',
      'CalmBalance Gel Moisturizer',
      'Daily Defense UV Fluid'
    ],
    insights: [
      'Use chemical exfoliants no more than 2-3 nights per week to avoid over-drying.',
      'Swap pillowcases twice weekly to limit bacterial build-up.'
    ]
  }
];

const form = document.getElementById('skin-form');
const resultsSection = document.getElementById('results');
const profileName = document.getElementById('profile-name');
const profileSummary = document.getElementById('profile-summary');
const routineContainer = document.getElementById('routine');
const productsList = document.getElementById('products');
const insightsList = document.getElementById('insights');
const photoInsightsList = document.getElementById('photo-insights');
const photoInput = document.getElementById('photo-input');
const photoTrigger = document.getElementById('photo-trigger');
const photoDropzone = document.getElementById('photo-dropzone');
const photoPreview = document.getElementById('photo-preview');
const photoStatus = document.getElementById('photo-status');
const confidenceLabel = document.getElementById('confidence');
const yearLabel = document.getElementById('year');

yearLabel.textContent = new Date().getFullYear();

const analysisCanvas = document.createElement('canvas');
const analysisCtx = analysisCanvas.getContext('2d');
let currentPhotoMetrics = null;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const prototypeProducts = [
  'Skin Sense Prototype SmartClean Gel Cleanser (coming soon)',
  'Skin Sense Prototype Barrier-Lock Moisturizer (coming soon)'
];
const brandTeaser =
  'Sneak peek: our Skin Sense SmartClean Gel Cleanser + Barrier-Lock Moisturizer prototypes are tailored to your profile—join the waitlist soon.';

if (photoTrigger && photoInput) {
  photoTrigger.addEventListener('click', () => photoInput.click());
}

if (photoDropzone && photoInput) {
  const openFileDialog = () => photoInput.click();
  photoDropzone.addEventListener('click', openFileDialog);
  photoDropzone.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFileDialog();
    }
  });
  photoDropzone.addEventListener('dragover', (event) => {
    event.preventDefault();
    photoDropzone.classList.add('dragover');
  });
  photoDropzone.addEventListener('dragleave', () => {
    photoDropzone.classList.remove('dragover');
  });
  photoDropzone.addEventListener('drop', (event) => {
    event.preventDefault();
    photoDropzone.classList.remove('dragover');
    const [file] = event.dataTransfer.files;
    handlePhotoFile(file);
  });
}

if (photoInput) {
  photoInput.addEventListener('change', () => {
    const [file] = photoInput.files;
    handlePhotoFile(file);
  });
}

function updatePhotoStatus(message, isError = false) {
  if (!photoStatus) return;
  photoStatus.textContent = message;
  photoStatus.classList.toggle('error', Boolean(isError));
}

function handlePhotoFile(file) {
  if (!file) {
    return;
  }

  if (photoDropzone) {
    photoDropzone.classList.remove('dragover');
  }

  if (!file.type.startsWith('image/')) {
    currentPhotoMetrics = null;
    if (photoDropzone) {
      photoDropzone.classList.remove('has-photo');
    }
    if (photoPreview) {
      photoPreview.hidden = true;
      photoPreview.setAttribute('aria-hidden', 'true');
    }
    updatePhotoStatus('Please upload a JPG or PNG image.', true);
    return;
  }

  if (file.size > MAX_FILE_SIZE) {
    currentPhotoMetrics = null;
    if (photoDropzone) {
      photoDropzone.classList.remove('has-photo');
    }
    if (photoPreview) {
      photoPreview.hidden = true;
      photoPreview.setAttribute('aria-hidden', 'true');
    }
    updatePhotoStatus('Image is larger than 10MB. Choose a smaller file for analysis.', true);
    return;
  }

  updatePhotoStatus('Analyzing photo…');

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDimension = 360;
      const scale = Math.min(maxDimension / img.width, maxDimension / img.height, 1);
      const width = Math.max(Math.round(img.width * scale), 1);
      const height = Math.max(Math.round(img.height * scale), 1);

      analysisCanvas.width = width;
      analysisCanvas.height = height;
      analysisCtx.clearRect(0, 0, width, height);
      analysisCtx.drawImage(img, 0, 0, width, height);

      const { data } = analysisCtx.getImageData(0, 0, width, height);
      currentPhotoMetrics = generatePhotoMetrics(data);

      if (photoPreview) {
        photoPreview.src = reader.result;
        photoPreview.hidden = false;
        photoPreview.removeAttribute('aria-hidden');
      }

      if (photoDropzone) {
        photoDropzone.classList.add('has-photo');
      }

      updatePhotoStatus('Photo analyzed · ready to personalize your results.');
    };
    img.onerror = () => {
      currentPhotoMetrics = null;
      if (photoDropzone) {
        photoDropzone.classList.remove('has-photo');
      }
      if (photoPreview) {
        photoPreview.hidden = true;
        photoPreview.setAttribute('aria-hidden', 'true');
      }
      updatePhotoStatus('We could not read that image. Try a different file.', true);
    };
    img.src = reader.result;
  };
  reader.onerror = () => {
    currentPhotoMetrics = null;
    if (photoDropzone) {
      photoDropzone.classList.remove('has-photo');
    }
    if (photoPreview) {
      photoPreview.hidden = true;
      photoPreview.setAttribute('aria-hidden', 'true');
    }
    updatePhotoStatus('We could not load the selected file. Please try again.', true);
  };
  reader.readAsDataURL(file);
}

function generatePhotoMetrics(pixels) {
  let total = 0;
  let sumBrightness = 0;
  let sumRedness = 0;
  let sumSaturation = 0;
  let shadowCount = 0;
  let highlightCount = 0;
  let mean = 0;
  let m2 = 0;

  for (let i = 0; i < pixels.length; i += 16) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const a = pixels[i + 3];

    if (a < 200) continue;

    total += 1;

    const brightness = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    sumBrightness += brightness;

    const redDelta = Math.max(r - (g + b) / 2, 0) / 255;
    sumRedness += redDelta;

    const maxChannel = Math.max(r, g, b) / 255;
    const minChannel = Math.min(r, g, b) / 255;
    const saturation = maxChannel ? (maxChannel - minChannel) / maxChannel : 0;
    sumSaturation += saturation;

    if (brightness < 0.35) shadowCount += 1;
    if (brightness > 0.72) highlightCount += 1;

    const delta = brightness - mean;
    mean += delta / total;
    m2 += delta * (brightness - mean);
  }

  const avgBrightness = total ? sumBrightness / total : 0.5;
  const rednessScore = total ? Math.min((sumRedness / total) * 1.6, 1) : 0;
  const saturationScore = total ? Math.min(sumSaturation / total, 1) : 0;
  const shadowRatio = total ? shadowCount / total : 0;
  const highlightRatio = total ? highlightCount / total : 0;
  const variance = total > 1 ? m2 / (total - 1) : 0;
  const textureScore = Math.min(Math.sqrt(variance) * 1.8, 1);

  const notes = [];

  if (rednessScore > 0.45) {
    notes.push(
      'Photo scan spotted notable redness—calming actives such as centella, azelaic acid, and green tea can help balance tone.'
    );
  } else if (rednessScore > 0.25) {
    notes.push('Mild surface warmth detected. Pair antioxidant serums with barrier repair to steady your tone.');
  }

  if (avgBrightness < 0.48 || shadowRatio > 0.32) {
    notes.push(
      'Matte areas suggest dehydration—layer humectants before sealing with the Skin Sense prototype Barrier-Lock Moisturizer.'
    );
  } else if (avgBrightness > 0.68 || highlightRatio > 0.28) {
    notes.push(
      'Pronounced sheen indicates active oil flow—our upcoming Skin Sense SmartClean Gel Cleanser can balance excess shine.'
    );
  }

  if (textureScore > 0.28) {
    notes.push('Texture variation hints at congestion; blend gentle exfoliation with barrier support to keep pores clear.');
  }

  if (!notes.length) {
    notes.push('Photo looks evenly balanced—Skin Sense AI will lean on your responses for finer tuning.');
  }

  return {
    brightness: avgBrightness,
    redness: rednessScore,
    saturation: saturationScore,
    shadows: shadowRatio,
    highlights: highlightRatio,
    texture: textureScore,
    notes
  };
}

const weights = {
  oiliness: {
    oily: 1.1,
    balanced: 0.9,
    dry: 0.6
  },
  dryness: {
    dry: 1.2,
    balanced: 0.85,
    oily: 0.5
  },
  sensitivity: {
    sensitive: 1.3,
    balanced: 0.9,
    resilient: 0.6
  },
  concerns: {
    acne: { acne: 0.8, oily: 0.5 },
    redness: { sensitive: 0.7, dry: 0.4 },
    hyperpigmentation: { balanced: 0.4, dry: 0.5 },
    texture: { combination: 0.6, balanced: 0.3 }
  },
  lifestyle: {
    sleep: {
      rested: { balanced: 0.1 },
      average: { combination: 0.2, dry: 0.1 },
      low: { sensitive: 0.2, dry: 0.2 }
    },
    hydration: {
      high: { balanced: 0.2 },
      moderate: { dry: 0.2, combination: 0.1 },
      low: { dry: 0.4, sensitive: 0.2 }
    }
  }
};

function scale(value) {
  return (Number(value) - 1) / 4; // convert 1-5 range to 0-1
}

function inferProfile(data) {
  const scores = {
    balanced: 0,
    oily: 0,
    dry: 0,
    combination: 0,
    sensitive: 0,
    acne: 0
  };

  const oilinessScore = scale(data.oiliness);
  const drynessScore = scale(data.dryness);
  const sensitivityScore = scale(data.sensitivity);

  scores.oily += oilinessScore * weights.oiliness.oily;
  scores.balanced += (1 - Math.abs(oilinessScore - 0.5)) * 0.6;
  scores.dry += (1 - oilinessScore) * weights.oiliness.dry;

  scores.dry += drynessScore * weights.dryness.dry;
  scores.balanced += (1 - Math.abs(drynessScore - 0.4)) * weights.dryness.balanced;
  scores.oily += (1 - drynessScore) * weights.dryness.oily;

  scores.sensitive += sensitivityScore * weights.sensitivity.sensitive;
  scores.balanced += (1 - Math.abs(sensitivityScore - 0.4)) * weights.sensitivity.balanced;

  scores.acne += data.breakouts === 'often' ? 0.9 : data.breakouts === 'sometimes' ? 0.6 : 0.2;
  scores.oily += data.breakouts === 'often' ? 0.3 : 0.1;

  data.concerns.forEach((concern) => {
    const mapping = weights.concerns[concern];
    Object.entries(mapping).forEach(([key, value]) => {
      scores[key] += value;
    });
  });

  const sleepMap = weights.lifestyle.sleep[data.sleep];
  const hydrationMap = weights.lifestyle.hydration[data.hydration];

  Object.entries(sleepMap).forEach(([key, value]) => {
    scores[key] += value;
  });

  Object.entries(hydrationMap).forEach(([key, value]) => {
    scores[key] += value;
  });

  if (data.photoMetrics) {
    const { brightness, redness, texture, shadows, highlights } = data.photoMetrics;

    if (brightness < 0.5 || shadows > 0.32) {
      scores.dry += 0.6;
      scores.sensitive += 0.2;
    }

    if (brightness > 0.62 || highlights > 0.25) {
      scores.oily += 0.55;
      scores.combination += 0.2;
    }

    if (redness > 0.3) {
      scores.sensitive += 0.6;
    } else if (redness > 0.18) {
      scores.sensitive += 0.35;
      scores.balanced -= 0.1;
    }

    if (texture > 0.22) {
      scores.acne += 0.55;
      scores.combination += 0.25;
    }
  }

  // Goal alignment tweaks
  if (data.goal === 'clarity') {
    scores.acne += 0.4;
  } else if (data.goal === 'calm') {
    scores.sensitive += 0.4;
  } else if (data.goal === 'glow') {
    scores.balanced += 0.3;
    scores.dry -= 0.1;
  } else if (data.goal === 'firm') {
    scores.dry += 0.2;
    scores.balanced += 0.2;
  }

  // Normalize
  const normalized = Object.entries(scores).map(([key, value]) => [key, Math.max(value, 0)]);
  const total = normalized.reduce((acc, [, value]) => acc + value, 0);
  const probabilities = normalized.map(([key, value]) => [key, value / (total || 1)]);

  probabilities.sort((a, b) => b[1] - a[1]);
  const [topId, topScore] = probabilities[0];

  const fallback = skinArchetypes.find((type) => type.id === topId) || skinArchetypes[0];

  return {
    profile: fallback,
    confidence: Math.round(topScore * 100),
    distribution: probabilities
  };
}

function formatRoutine(routine) {
  return `
    <div class="routine">
      <div class="routine-block">
        <h5>Morning</h5>
        <ol>${routine.morning.map((step) => `<li>${step}</li>`).join('')}</ol>
      </div>
      <div class="routine-block">
        <h5>Evening</h5>
        <ol>${routine.evening.map((step) => `<li>${step}</li>`).join('')}</ol>
      </div>
    </div>
  `;
}

function renderResults(profile, confidence, distribution, photoNotes = []) {
  resultsSection.hidden = false;
  profileName.textContent = profile.name;
  profileSummary.textContent = profile.summary;
  confidenceLabel.textContent = `Confidence: ${confidence}%`;
  routineContainer.innerHTML = formatRoutine(profile.routine);

  productsList.innerHTML = '';
  const productLineup = [...new Set([...prototypeProducts, ...profile.products])];
  productLineup.forEach((product) => {
    const li = document.createElement('li');
    li.textContent = product;
    productsList.appendChild(li);
  });

  insightsList.innerHTML = '';
  profile.insights.forEach((insight) => {
    const li = document.createElement('li');
    li.textContent = insight;
    insightsList.appendChild(li);
  });

  const teaserItem = document.createElement('li');
  teaserItem.textContent = brandTeaser;
  insightsList.appendChild(teaserItem);

  if (distribution) {
    const distributionInsight = document.createElement('li');
    const breakdown = distribution
      .slice(0, 3)
      .map(([key, value]) => `${key.charAt(0).toUpperCase() + key.slice(1)} ${(value * 100).toFixed(0)}%`)
      .join(' · ');
    distributionInsight.textContent = `Confidence spread: ${breakdown}`;
    insightsList.appendChild(distributionInsight);
  }

  if (photoInsightsList) {
    photoInsightsList.innerHTML = '';
    if (photoNotes.length) {
      photoNotes.forEach((note) => {
        const li = document.createElement('li');
        li.textContent = note;
        photoInsightsList.appendChild(li);
      });
    } else {
      const li = document.createElement('li');
      li.textContent = 'Upload a close-up photo in natural light to unlock visual insights.';
      photoInsightsList.appendChild(li);
    }
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const concerns = formData.getAll('concerns');

  const payload = {
    age: formData.get('age'),
    goal: formData.get('goal'),
    oiliness: formData.get('oiliness'),
    dryness: formData.get('dryness'),
    sensitivity: formData.get('sensitivity'),
    breakouts: formData.get('breakouts'),
    concerns,
    sleep: formData.get('sleep'),
    hydration: formData.get('hydration'),
    photoMetrics: currentPhotoMetrics
  };

  const { profile, confidence, distribution } = inferProfile(payload);
  const photoNotes = currentPhotoMetrics ? [...currentPhotoMetrics.notes] : [];
  renderResults(profile, confidence, distribution, photoNotes);

  resultsSection.scrollIntoView({ behavior: 'smooth' });
});

// Provide default state on load for demonstration
const demoPayload = {
  age: '25-34',
  goal: 'glow',
  oiliness: '3',
  dryness: '2',
  sensitivity: '2',
  breakouts: 'sometimes',
  concerns: ['texture'],
  sleep: 'average',
  hydration: 'moderate'
};

const { profile, confidence, distribution } = inferProfile(demoPayload);
renderResults(profile, confidence, distribution, []);
