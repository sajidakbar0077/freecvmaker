// ─────────────────────────────────────────────────────────────────────────────
// templateRegistry.js
//
// Single source of truth for ALL CV templates in the app.
// To add a new template:
//   1. Create the template file  e.g. src/templates/Ats2.js
//   2. Add a preview image       e.g. src/assets/previews/ats2.png
//   3. Add one entry below
// ─────────────────────────────────────────────────────────────────────────────

import {generateAts1PDF} from './ats/Ats1.js';
// import {generateAts2PDF} from './Ats2';
// import {generateModern1PDF} from './Modern1';

// ── Template definitions ──────────────────────────────────────────────────────
// Each entry shape:
// {
//   id:           string   — unique, used as React key
//   templateKey:  string   — passed to SelectedSectionsScreen via navigation
//   type:         string   — 'ats' | 'modern' | 'creative' | 'europass' | ...
//   name:         string   — display name (shown as fallback if no image)
//   image:        number   — require() result for the preview image
//   generatePDF:  function — (formData) => Promise<string fileUri>
// }

const ALL_TEMPLATES = [
  // ── ATS ────────────────────────────────────────────────────────────────────
  {
    id: 'ats1',
    templateKey: 'ats1',
    type: 'ats',
    name: 'ATS Classic Minimal',
    image: require('../assets/previews/ats/ats1.png'),
    generatePDF: generateAts1PDF,
  },
  // {
  //   id: 'ats2',
  //   templateKey: 'ats2',
  //   type: 'ats',
  //   name: 'ATS Clean Pro',
  //   image: require('../assets/previews/ats2.png'),
  //   generatePDF: generateAts2PDF,
  // },

  // ── Modern ──────────────────────────────────────────────────────────────────
  // {
  //   id: 'modern1',
  //   templateKey: 'modern1',
  //   type: 'modern',
  //   name: 'Modern Sidebar',
  //   image: require('../assets/previews/modern1.png'),
  //   generatePDF: generateModern1PDF,
  // },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Returns all templates for a given type ('ats', 'modern', etc.) */
export const getTemplatesByType = type =>
  ALL_TEMPLATES.filter(t => t.type === type);

/** Returns the generatePDF function for a given type + templateKey */
export const getGenerator = (type, templateKey) => {
  const tpl = ALL_TEMPLATES.find(
    t => t.type === type && t.templateKey === templateKey,
  );
  return tpl?.generatePDF ?? null;
};

export default ALL_TEMPLATES;