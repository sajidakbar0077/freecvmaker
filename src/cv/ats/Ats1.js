import RNHTMLtoPDF from 'react-native-html-to-pdf';
import FileViewer from 'react-native-file-viewer';
import RNFS from 'react-native-fs';

// ─────────────────────────────────────────────────────────────────────────────
// HELPER — safely escape special HTML characters
// ─────────────────────────────────────────────────────────────────────────────
const h = val =>
  val == null
    ? ''
    : String(val)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

// ─────────────────────────────────────────────────────────────────────────────
// HELPER — convert a local image URI to base64 so it embeds in the PDF
// ─────────────────────────────────────────────────────────────────────────────
const imageUriToBase64 = async uri => {
  try {
    const cleanPath = uri.replace('file://', '');
    const base64 = await RNFS.readFile(cleanPath, 'base64');
    return `data:image/jpeg;base64,${base64}`;
  } catch {
    return null;
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// HTML BUILDER
// ─────────────────────────────────────────────────────────────────────────────
export const buildAts1Html = async (formData, photoBase64 = null) => {
  const personalInfo   = formData['Personal Information']?.[0]    ?? {};
  const profSummary    = formData['Professional Summary']?.[0]    ?? {};
  const careerObj      = formData['Career Objective']?.[0]        ?? {};
  const workExperience = formData['Work Experience']               ?? [];
  const education      = formData['Education']                     ?? [];
  const skills         = formData['Skills']                        ?? [];
  const projects       = formData['Projects']                      ?? [];
  const internships    = formData['Internships']                   ?? [];
  const certifications = formData['Certifications']                ?? [];
  const achievements   = formData['Achievements']                  ?? [];
  const languages      = formData['Languages']                     ?? [];
  const volunteerExp   = formData['Volunteer Experience']          ?? [];
  const publications   = formData['Publications']                  ?? [];
  const interests      = formData['Interests']                     ?? [];
  const jobPreferences = formData['Job Preferences']?.[0]          ?? {};
  const references     = formData['References']                    ?? [];

  let photoSrc = photoBase64;
  if (!photoSrc && personalInfo.photo) {
    photoSrc = await imageUriToBase64(personalInfo.photo);
  }

  const section = (title, body) =>
    body.trim()
      ? `<div class="section">
           <div class="section-title">${h(title)}</div>
           ${body}
         </div>`
      : '';

  const entry = ({ title, date, subtitle, meta, desc }) => `
    <div class="entry">
      <div class="entry-header">
        <div class="entry-title">${title || ''}</div>
        ${date ? `<div class="entry-date">${date}</div>` : ''}
      </div>
      ${subtitle ? `<div class="entry-subtitle">${subtitle}</div>` : ''}
      ${meta    ? `<div class="entry-meta">${meta}</div>`          : ''}
      ${desc    ? `<div class="entry-desc">${desc}</div>`          : ''}
    </div>`;

  const contacts = [
    personalInfo.email,
    personalInfo.phone,
    personalInfo.address,
    personalInfo.linkedin,
    personalInfo.github,
    personalInfo.portfolio,
  ]
    .filter(Boolean)
    .map(c => `<div class="header-contact-item">${h(c)}</div>`)
    .join('');

  const workHtml = workExperience
    .filter(w => w.jobTitle || w.company)
    .map(w =>
      entry({
        title:    h(w.jobTitle),
        date:     w.startDate || w.endDate ? `${h(w.startDate)} – ${h(w.endDate) || 'Present'}` : '',
        subtitle: w.company ? h(w.company) + (w.location ? ` · ${h(w.location)}` : '') : '',
        desc:     h(w.description),
      }),
    ).join('');

  const eduHtml = education
    .filter(e => e.degree || e.institution)
    .map(e =>
      entry({
        title:    h(e.degree) + (e.field ? ` in ${h(e.field)}` : ''),
        date:     e.startYear || e.endYear ? `${h(e.startYear)} – ${h(e.endYear)}` : '',
        subtitle: h(e.institution),
        meta:     e.grade ? `GPA: ${h(e.grade)}` : '',
      }),
    ).join('');

  const skillsHtml = skills
    .filter(s => s.skill)
    .map(s => `<span class="skill-tag">${h(s.skill)}${s.level ? ` (${h(s.level)})` : ''}</span>`)
    .join('');

  const projectsHtml = projects
    .filter(p => p.projectName)
    .map(p =>
      entry({
        title:    h(p.projectName),
        date:     p.link ? `<span style="font-size:8pt">${h(p.link)}</span>` : '',
        subtitle: h(p.tech),
        desc:     h(p.description),
      }),
    ).join('');

  const internshipsHtml = internships
    .filter(i => i.jobTitle || i.company)
    .map(i =>
      entry({
        title:    h(i.jobTitle),
        date:     i.startDate || i.endDate ? `${h(i.startDate)} – ${h(i.endDate)}` : '',
        subtitle: i.company ? h(i.company) + (i.location ? ` · ${h(i.location)}` : '') : '',
        desc:     h(i.description),
      }),
    ).join('');

  const certsHtml = certifications
    .filter(c => c.certificate)
    .map(c => `
      <div class="cert-row">
        <span>${h(c.certificate)}</span>
        <span class="cert-meta">${c.issuer ? h(c.issuer) : ''}${c.year ? ` · ${h(c.year)}` : ''}</span>
      </div>`).join('');

  const achievementsHtml = achievements
    .filter(a => a.title)
    .map(a => `<span class="tag">${h(a.title)}</span>`)
    .join('');

  const langsHtml = languages
    .filter(l => l.language)
    .map(l => `
      <div class="lang-row">
        <span>${h(l.language)}</span>
        <span class="lang-level">${h(l.level)}</span>
      </div>`).join('');

  const volunteerHtml = volunteerExp
    .filter(v => v.role || v.organization)
    .map(v =>
      entry({
        title:    h(v.role),
        date:     v.startDate || v.endDate ? `${h(v.startDate)} – ${h(v.endDate)}` : '',
        subtitle: v.organization ? h(v.organization) + (v.location ? ` · ${h(v.location)}` : '') : '',
        desc:     h(v.description),
      }),
    ).join('');

  const publicationsHtml = publications
    .filter(p => p.title)
    .map(p =>
      entry({
        title: h(p.title),
        meta:  [p.publisher, p.year].filter(Boolean).map(h).join(' · '),
        desc:  [p.link ? `<em>${h(p.link)}</em>` : '', h(p.description)].filter(Boolean).join('<br/>'),
      }),
    ).join('');

  const interestsHtml = interests
    .filter(i => i.interest)
    .map(i => `<span class="skill-tag">${h(i.interest)}</span>`)
    .join('');

  const prefParts = [
    jobPreferences.jobType           ? `Type: ${h(jobPreferences.jobType)}`              : '',
    jobPreferences.workMode          ? `Mode: ${h(jobPreferences.workMode)}`              : '',
    jobPreferences.preferredLocation ? `Location: ${h(jobPreferences.preferredLocation)}`: '',
    jobPreferences.expectedSalary    ? `Salary: ${h(jobPreferences.expectedSalary)}`      : '',
    jobPreferences.availableFrom     ? `Available: ${h(jobPreferences.availableFrom)}`    : '',
  ].filter(Boolean);
  const prefHtml = prefParts.join(' &nbsp; ');

  const refsHtml = references
    .filter(r => r.name)
    .map(r => `
      <div class="ref-card">
        <div class="ref-name">${h(r.name)}</div>
        ${r.designation ? `<div class="ref-detail">${h(r.designation)}</div>` : ''}
        ${r.company     ? `<div class="ref-detail">${h(r.company)}</div>`     : ''}
        ${r.contact     ? `<div class="ref-detail">${h(r.contact)}</div>`     : ''}
      </div>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>ATS CV</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@300;400;600;700&display=swap');
    * { margin:0; padding:0; box-sizing:border-box; }
    :root { --black:#111111; --dark:#2b2b2b; --mid:#555555; --muted:#888888; --line:#cccccc; --bg:#ffffff; }
    body { font-family:'Source Sans 3',sans-serif; font-size:10.5pt; color:var(--dark); background:var(--bg); width:210mm; min-height:297mm; margin:0 auto; padding:20mm 18mm; }
    .header { text-align:center; border-bottom:2px solid var(--black); padding-bottom:14px; margin-bottom:18px; }
    .header-name { font-family:'Libre Baskerville',serif; font-size:26pt; font-weight:700; color:var(--black); letter-spacing:1px; }
    .header-title { font-size:11pt; color:var(--mid); font-weight:600; margin-top:4px; letter-spacing:2px; text-transform:uppercase; }
    .header-contacts { margin-top:8px; display:flex; justify-content:center; flex-wrap:wrap; gap:4px 16px; }
    .header-contact-item { font-size:9pt; color:var(--mid); }
    .header-contact-item::before { content:'| '; color:var(--line); }
    .header-contact-item:first-child::before { content:''; }
    .section { margin-bottom:16px; }
    .section-title { font-family:'Libre Baskerville',serif; font-size:11pt; font-weight:700; color:var(--black); text-transform:uppercase; letter-spacing:1.5px; border-bottom:1px solid var(--black); padding-bottom:3px; margin-bottom:10px; }
    .entry { margin-bottom:10px; }
    .entry-header { display:flex; justify-content:space-between; align-items:flex-start; }
    .entry-title { font-size:10.5pt; font-weight:700; color:var(--black); }
    .entry-date { font-size:9pt; color:var(--mid); font-weight:600; white-space:nowrap; }
    .entry-subtitle { font-size:9.5pt; color:var(--mid); margin-top:1px; }
    .entry-meta { font-size:8.5pt; color:var(--muted); margin-top:1px; }
    .entry-desc { font-size:9.5pt; color:var(--dark); line-height:1.55; margin-top:4px; }
    .skills-grid { display:flex; flex-wrap:wrap; gap:4px 10px; }
    .skill-tag { font-size:9pt; color:var(--dark); }
    .skill-tag::after { content:' •'; color:var(--line); }
    .skill-tag:last-child::after { content:''; }
    .lang-row { display:flex; justify-content:space-between; font-size:9.5pt; margin-bottom:4px; }
    .lang-level { color:var(--muted); }
    .cert-row { display:flex; justify-content:space-between; font-size:9.5pt; margin-bottom:5px; }
    .cert-meta { color:var(--muted); text-align:right; }
    .ref-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
    .ref-card { border:1px solid var(--line); padding:8px 10px; }
    .ref-name { font-weight:700; font-size:9.5pt; }
    .ref-detail { font-size:8.5pt; color:var(--muted); margin-top:2px; }
    .summary-text { font-size:9.5pt; line-height:1.65; color:var(--dark); }
    .tags { display:flex; flex-wrap:wrap; gap:5px; }
    .tag { font-size:9pt; color:var(--dark); }
    .tag::before { content:'✓ '; color:var(--muted); }
  </style>
</head>
<body>

  <div class="header">
    <div class="header-name">
      ${h(personalInfo.firstName)}${personalInfo.lastName ? ' ' + h(personalInfo.lastName) : ''}
    </div>
    ${personalInfo.title ? `<div class="header-title">${h(personalInfo.title)}</div>` : ''}
    <div class="header-contacts">${contacts}</div>
  </div>

  ${profSummary.summary  ? section('Professional Summary', `<div class="summary-text">${h(profSummary.summary)}</div>`)  : ''}
  ${careerObj.objective  ? section('Career Objective',     `<div class="summary-text">${h(careerObj.objective)}</div>`)  : ''}
  ${workHtml             ? section('Work Experience',      workHtml)                                                      : ''}
  ${eduHtml              ? section('Education',            eduHtml)                                                       : ''}
  ${skillsHtml           ? section('Skills',               `<div class="skills-grid">${skillsHtml}</div>`)                : ''}
  ${projectsHtml         ? section('Projects',             projectsHtml)                                                  : ''}
  ${internshipsHtml      ? section('Internships',          internshipsHtml)                                               : ''}
  ${certsHtml            ? section('Certifications',       certsHtml)                                                     : ''}
  ${achievementsHtml     ? section('Achievements',         `<div class="tags">${achievementsHtml}</div>`)                 : ''}
  ${langsHtml            ? section('Languages',            langsHtml)                                                     : ''}
  ${volunteerHtml        ? section('Volunteer Experience', volunteerHtml)                                                 : ''}
  ${publicationsHtml     ? section('Publications',         publicationsHtml)                                              : ''}
  ${interestsHtml        ? section('Interests',            `<div class="skills-grid">${interestsHtml}</div>`)             : ''}
  ${prefHtml             ? section('Job Preferences',      `<div class="summary-text">${prefHtml}</div>`)                 : ''}
  ${refsHtml             ? section('References',           `<div class="ref-grid">${refsHtml}</div>`)                     : ''}

</body>
</html>`;
};

// ─────────────────────────────────────────────────────────────────────────────
// generateAts1PDF
// ─────────────────────────────────────────────────────────────────────────────
export const generateAts1PDF = async (formData, photoBase64 = null) => {
  try {
    const html = await buildAts1Html(formData, photoBase64);

    const result = await RNHTMLtoPDF.convert({
      html,
      fileName: `cv_ats1_${Date.now()}`,
      directory: 'Documents',
      base64: false,
      width: 595,
      height: 842,
      padding: 0,
    });

    if (!result?.filePath) {
      throw new Error('PDF generation failed — no file path returned.');
    }

    return `file://${result.filePath}`;
  } catch (err) {
    console.log("err == ", err);
    
    // Re-throw the real native error as-is so the caller sees the actual message
    throw err;
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// openAts1PDF
// ─────────────────────────────────────────────────────────────────────────────
export const openAts1PDF = async fileUri => {
  const cleanPath = fileUri.replace('file://', '');
  await FileViewer.open(cleanPath, {
    showOpenWithDialog: true,
    displayName: 'ATS CV',
  });
};