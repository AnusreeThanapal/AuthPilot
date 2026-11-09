export type Language = 'en' | 'hi' | 'ta';

export const translations = {
  en: {
    title: 'AuthPilot',
    subtitle: 'India Prior-Authorization Copilot',
    queue: 'Pre-Auth Queue',
    assessment: 'Active Assessment',
    phiMask: 'Mask PHI',
    phiActive: 'PHI Masked',
    approve: 'Approve',
    reject: 'Reject',
    runWorkflow: 'Run Pipeline',
    statusMet: 'Criterion Met',
    statusNotMet: 'Not Met',
    gaps: 'Information Gaps',
    confidence: 'Likelihood',
    offline: 'Backend offline. Changes queued in local cache.',
  },
  hi: {
    title: 'ऑथपायलट (AuthPilot)',
    subtitle: 'भारतीय पूर्व-प्राधिकरण सहायता प्रणाली',
    queue: 'पूर्व-प्राधिकरण कतार',
    assessment: 'सक्रिय मूल्यांकन',
    phiMask: 'गोपनीयता फ़िल्टर',
    phiActive: 'गोपनीयता सुरक्षित',
    approve: 'स्वीकृत करें',
    reject: 'अस्वीकार करें',
    runWorkflow: 'प्रक्रिया चलाएं',
    statusMet: 'मानदंड पूर्ण',
    statusNotMet: 'अपूर्ण',
    gaps: 'दस्तावेज़ की कमी',
    confidence: 'स्वीकृति संभावना',
    offline: 'सर्वर ऑफ़लाइन है। स्थानीय सहेजा गया।',
  },
  ta: {
    title: 'ஆத்பைலட் (AuthPilot)',
    subtitle: 'முன்-அங்கீகார வழிகாட்டி',
    queue: 'முன்-அங்கீகார வரிசை',
    assessment: 'செயலில் உள்ள மதிப்பாய்வு',
    phiMask: 'தனியுரிமை மறைப்பு',
    phiActive: 'தனியுரிமை பாதுகாக்கப்பட்டது',
    approve: 'ஒப்புதல் அளிக்கவும்',
    reject: 'நிராகரிக்கவும்',
    runWorkflow: 'செயல்முறையை இயக்கவும்',
    statusMet: 'நிபந்தனை பூர்த்தி',
    statusNotMet: 'பூர்த்தியாகவில்லை',
    gaps: 'விடுபட்ட ஆவணங்கள்',
    confidence: 'சாத்தியக்கூறு',
    offline: 'இணைப்பு இல்லை. உள் சேமிக்கப்பட்டது.',
  },
} as const;

export function useI18n(lang: Language = 'en') {
  return translations[lang] || translations.en;
}

