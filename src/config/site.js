// ── EmailJS (contact form) ─────────────────────────────────────────────────
// 1. Sign up free at https://www.emailjs.com
// 2. Add Gmail service → connect your inbox
// 3. Create a template with variables: {{from_name}}, {{from_email}}, {{subject}}, {{message}}
// 4. Replace the three values below with your IDs from the EmailJS dashboard
export const EMAILJS_PUBLIC_KEY  = '2--6eYuKPulcnFFrp';   // Account → API Keys
export const EMAILJS_SERVICE_ID  = 'service_n5xwxpe';     // Email Services → Service ID
export const EMAILJS_TEMPLATE_ID = 'template_0wcz48v';    // Email Templates → Template ID

// ── GitHub (auto-listed "More Projects") ───────────────────────────────────
export const GITHUB_USERNAME = 'prajeshpanta';
// public API that serves the contribution calendar (GitHub's own API needs a secret token)
export const GITHUB_CONTRIBUTIONS_API = 'https://github-contributions-api.jogruber.de/v4';
// repos already shown as featured cards above, so they're skipped in the auto list
export const GITHUB_EXCLUDED_REPOS = [
  'portfolio',
  'Voice_cloning_system_using_Fastspeech2-ECAPA-TDNN',
  'Image-Captioning_in_Nepali-using-CNN-Transformer',
  'GIMaT-Client-Database-Dashboard',
  'splitwise-wp',
  'user-review-plugin',
  'Sales_Prediction',
  'Car_Price_Prediction',
  'Iris_Flower_Classification',
  'Todo-App-', // intentionally hidden
];
