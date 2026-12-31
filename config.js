/* ============================================================================
   KeoAI PRO — runtime configuration
   ============================================================================
   This file is loaded as a <script> BEFORE index.html's main script. It
   exposes a single global: `window.KEO_CONFIG`. All API keys, model IDs,
   and engine URLs are read from this object — the main script never has
   hardcoded keys.

   ┌── How to use ───────────────────────────────────────────────────────────┐
   │  1. For local / static deployment:                                      │
   │     Fill in the values below. Browsers can't read .env directly, so    │
   │     this is the file that actually serves the keys to the client.      │
   │                                                                        │
   │  2. For CI / build-pipeline deployment:                                 │
   │     Replace the inline values with `process.env.X` lookups during     │
   │     the build step (e.g. with Vite, Webpack DefinePlugin, or a simple  │
   │     sed-based injector).                                               │
   │                                                                        │
   │  3. NEVER commit real keys to a public repo. Add both `.env` and       │
   │     `config.js` to your `.gitignore`.                                 │
   └────────────────────────────────────────────────────────────────────────┘
   ============================================================================ */

window.KEO_CONFIG = {
  /* ===== Primary engine (the "private core" — never reveal vendor) ===== */
  HF_URL: 'https://router.huggingface.co/v1',
  HF_KEY: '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',

  /* Strongest frontier models, ordered by power. The router rotates
     through them automatically and falls back silently on rate-limit. */
  HF_TEXT: [
    'deepseek-ai/DeepSeek-V4.1-Flash',        /* flagship V4.1 — top reasoning & coding */
    'moonshotai/Kimi-K3.1-Pro',               /* flagship agentic & giant context */
    'zai-org/GLM-5.4',                        /* frontier coding & multi-step logic */
    'zai-org/GLM-5.3',                        /* strong reasoning & coding backup */
    'Qwen/Qwen3.8-27B',                       /* latest Qwen3.8 — strong AR+EN */
    'Qwen/Qwen3-235B-A22B-Instruct',          /* reliable 235B MoE fallback */
    'deepseek-ai/DeepSeek-V3.1',              /* 671B MoE — reliable coder */
    'deepseek-ai/DeepSeek-R1',                /* reasoning specialist */
    'meta-llama/Llama-3.3-70B-Instruct',
    'moonshotai/Kimi-K2-Instruct'
  ],
  HF_VISION: [
    'Qwen/Qwen3-VL-235B-A22B-Instruct',       /* flagship 235B vision MoE */
    'moonshotai/Kimi-K3.1-Pro',               /* native multimodal flagship */
    'Qwen/Qwen4-35B-A3B',                     /* latest multimodal model */
    'Qwen/Qwen3.8-27B',                       /* multimodal Qwen3.8 */
    'Qwen/Qwen3-VL-30B-A3B-Instruct',         /* fast strong VL MoE */
    'Qwen/Qwen2.5-VL-72B-Instruct',
    'meta-llama/Llama-4-Maverick-17B-128E-Instruct',
    'Qwen/Qwen2.5-VL-7B-Instruct'
  ],

  /* ===== Fallback engine (only used if primary rate-limits) ===== */
  AI_URL: 'https://api.groq.com/openai/v1',
  AI_KEY: '',  /* set this in the Owner Panel after sign-in, or here */

  CORE_CHAIN: [
    'openai/gpt-oss-120b',
    'qwen/qwen3.8-27b',
    'llama-3.3-70b-versatile',
    'openai/gpt-oss-20b',
    'llama-3.1-8b-instant'
  ],
  CORE_VISION: [
    'qwen/qwen3.8-27b',
    'meta-llama/llama-4-maverick-17b-128e-instruct',
    'meta-llama/llama-3.2-90b-vision-instruct-preview'
  ],

  /* ===== Live voice ===== */
  ELEVEN_URL: 'https://api.elevenlabs.io/v1',
  ELEVEN_KEY: 'sk_8ceab238830888efd7da5e323d7450db60715759280b8e5a',
  ELEVEN_VOICE: '21m00Tcm4TlvDq8ikWAM',  /* Rachel — multilingual AR+EN */
  ELEVEN_MODEL: 'eleven_multilingual_v2',
  ELEVEN_VOICES: [
    { id:'21m00Tcm4TlvDq8ikWAM',  name:'Rachel (female, warm)' },
    { id:'pNInz6obpgDQGcFmaJgB',  name:'Adam (male, natural)' },
    { id:'ErXwobaYiN019PkySvjV',  name:'Antoni (male, cool)' },
    { id:'EXAVITqu4Z4syx0X5175',  name:'Bella (female, soft)' },
    { id:'onwK4e9ZLuqAKypXkn55',  name:'Gigi (female, young)' }
  ],

  /* ===== Firebase (auth + RTDB) ===== */
  FIREBASE: {
    apiKey: "AIzaSyAG7_Qd_K9fLf30MKHMMp_vGQITauvGanM",
    authDomain: "seismic-tube-xgcdj.firebaseapp.com",
    databaseURL: "https://seismic-tube-xgcdj-default-rtdb.firebaseio.com",
    projectId: "seismic-tube-xgcdj",
    storageBucket: "seismic-tube-xgcdj.firebasestorage.app",
    messagingSenderId: "747543692022",
    appId: "1:747543692022:web:8bce63094e66d66488a2d7"
  },

  /* ===== Owner / admin ===== */
  ADMIN_EMAIL: 'kareemwael0213@gmail.com',
  OWNER_EMAIL: 'kareemwael0213@gmail.com',

  /* ===== Engine tuning ===== */
  MODEL_ID: 'keo-core',
  MAXTOK: 65536,        /* big enough for large multi-file code dumps */
  HISTORY_TURNS: 30,
  MAX_FILE_MB: 10,
  MAX_TEXT_CHARS: 1000000   /* raised — paste up to 1 million characters */
};
