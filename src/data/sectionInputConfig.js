export const sectionInputConfig = {
  'Personal Information': {
    multiple: false,
    fields: [
      { key: 'firstName', label: 'First Name', placeholder: 'John' },
      { key: 'lastName', label: 'Last Name (optional)', placeholder: 'Doe (optional)' },
      { key: 'title', label: 'Professional Title', placeholder: 'Software Engineer' },
      { key: 'email', label: 'Email Address', placeholder: 'john.doe@example.com' },
      { key: 'phone', label: 'Phone Number', placeholder: '+1 234 567 8900' },
      { key: 'address', label: 'Address', multiline: true, placeholder: '123 Main Street, City, Country' },
      { key: 'linkedin', label: 'LinkedIn URL (optional)', placeholder: 'https://linkedin.com/in/johndoe' },
      { key: 'github', label: 'GitHub URL (optional)', placeholder: 'https://github.com/johndoe' },
      { key: 'portfolio', label: 'Portfolio Website (optional)', placeholder: 'https://johndoe.dev' },
      { key: 'photo', label: 'Profile Photo', isPhotoField: true },
    ],
  },

  'Professional Summary': {
    multiple: false,
    fields: [
      { key: 'summary', label: 'Summary', multiline: true, placeholder: 'Experienced software engineer with a focus on mobile and web applications' },
    ],
  },

  'Career Objective': {
    multiple: false,
    fields: [
      { key: 'objective', label: 'Objective', multiline: true, placeholder: 'Seeking a challenging role in full-stack development to grow technical skills' },
    ],
  },

  Education: {
    multiple: true,
    fields: [
      { key: 'degree', label: 'Degree', placeholder: 'Bachelor of Science' },
      { key: 'field', label: 'Field of Study', placeholder: 'Computer Science' },
      { key: 'institution', label: 'Institution Name', placeholder: 'Massachusetts Institute of Technology' },
      { key: 'startYear', label: 'Start Year', placeholder: '2018' },
      { key: 'endYear', label: 'End Year', placeholder: '2022' },
      { key: 'grade', label: 'Grade / GPA', placeholder: '3.8 / 4.0' },
    ],
  },

  Skills: {
    multiple: true,
    fields: [
      { key: 'skill', label: 'Skill Name', placeholder: 'JavaScript' },
      { key: 'level', label: 'Proficiency Level (optional)', placeholder: 'Advanced (optional)' },
    ],
  },

  'Work Experience': {
    multiple: true,
    fields: [
      { key: 'jobTitle', label: 'Job Title', placeholder: 'Frontend Developer' },
      { key: 'company', label: 'Company Name', placeholder: 'Tech Solutions Inc.' },
      { key: 'location', label: 'Location (optional)', placeholder: 'New York, USA (optional)' },
      { key: 'startDate', label: 'Start Date', placeholder: 'Jan 2020' },
      { key: 'endDate', label: 'End Date / Present', placeholder: 'Dec 2022 / Present' },
      { key: 'description', label: 'Description', multiline: true, placeholder: 'Developed and maintained web applications using React and Node.js' },
    ],
  },

  Internships: {
    multiple: true,
    fields: [
      { key: 'jobTitle', label: 'Job Title', placeholder: 'Frontend Intern' },
      { key: 'company', label: 'Company Name', placeholder: 'Tech Solutions Inc.' },
      { key: 'location', label: 'Location (optional)', placeholder: 'New York, USA (optional)' },
      { key: 'startDate', label: 'Start Date', placeholder: 'Jun 2022' },
      { key: 'endDate', label: 'End Date', placeholder: 'Aug 2022' },
      { key: 'description', label: 'Description', multiline: true, placeholder: 'Assisted in building UI components using React' },
    ],
  },

  Projects: {
    multiple: true,
    fields: [
      { key: 'projectName', label: 'Project Name', placeholder: 'E-commerce Website' },
      { key: 'tech', label: 'Technologies Used', placeholder: 'React, Node.js, MongoDB' },
      { key: 'description', label: 'Description', multiline: true, placeholder: 'Built a fully functional e-commerce platform with payment integration' },
      { key: 'link', label: 'Project Link (optional)', placeholder: 'https://github.com/johndoe/ecommerce (optional)' },
    ],
  },

  Certifications: {
    multiple: true,
    fields: [
      { key: 'certificate', label: 'Certificate Name', placeholder: 'AWS Certified Solutions Architect' },
      { key: 'issuer', label: 'Issuing Organization (optional)', placeholder: 'Amazon Web Services (optional)' },
      { key: 'year', label: 'Year', placeholder: '2021' },
    ],
  },

  Achievements: {
    multiple: true,
    fields: [
      { key: 'title', label: 'Achievement Title', placeholder: 'Best Employee of the Year' },
      { key: 'issuer', label: 'Issued By (optional)', placeholder: 'Google (optional)' },
      { key: 'year', label: 'Year (optional)', placeholder: '2023 (optional)' },
      { key: 'description', label: 'Description (optional)', multiline: true, placeholder: 'Recognized for outstanding performance in Q4 product launch' },
    ],
  },

  Publications: {
    multiple: true,
    fields: [
      { key: 'title', label: 'Publication Title', placeholder: 'Deep Learning in Medical Imaging' },
      { key: 'publisher', label: 'Publisher / Journal (optional)', placeholder: 'IEEE Conference (optional)' },
      { key: 'year', label: 'Year (optional)', placeholder: '2022 (optional)' },
      { key: 'link', label: 'Publication Link (optional)', placeholder: 'https://doi.org/xxxxx (optional)' },
      { key: 'description', label: 'Description (optional)', multiline: true, placeholder: 'A study on applying CNNs for early disease detection' },
    ],
  },

  'Volunteer Experience': {
    multiple: true,
    fields: [
      { key: 'role', label: 'Role / Position', placeholder: 'Teaching Assistant' },
      { key: 'organization', label: 'Organization Name', placeholder: 'Code for Good' },
      { key: 'location', label: 'Location (optional)', placeholder: 'Karachi, Pakistan (optional)' },
      { key: 'startDate', label: 'Start Date', placeholder: 'Mar 2021' },
      { key: 'endDate', label: 'End Date / Present', placeholder: 'Dec 2021 / Present' },
      { key: 'description', label: 'Description (optional)', multiline: true, placeholder: 'Taught programming basics to underprivileged students' },
    ],
  },

  Interests: {
    multiple: true,
    fields: [
      { key: 'interest', label: 'Interest / Hobby', placeholder: 'Open Source Contribution' },
      { key: 'description', label: 'Description (optional)', placeholder: 'Contributing to React ecosystem projects (optional)' },
    ],
  },

  'Job Preferences': {
    multiple: false,
    fields: [
      { key: 'jobType', label: 'Job Type', placeholder: 'Full-time, Part-time, Freelance' },
      { key: 'workMode', label: 'Work Mode', placeholder: 'Remote, On-site, Hybrid' },
      { key: 'preferredLocation', label: 'Preferred Location (optional)', placeholder: 'Karachi, Pakistan (optional)' },
      { key: 'expectedSalary', label: 'Expected Salary (optional)', placeholder: '$5000/month (optional)' },
      { key: 'availableFrom', label: 'Available From (optional)', placeholder: 'Immediately / July 2025 (optional)' },
    ],
  },

  Languages: {
    multiple: true,
    fields: [
      { key: 'language', label: 'Language', placeholder: 'English' },
      { key: 'level', label: 'Proficiency Level', placeholder: 'Fluent, Intermediate, Beginner' },
    ],
  },

  References: {
    multiple: true,
    fields: [
      { key: 'name', label: 'Name', placeholder: 'Jane Smith' },
      { key: 'designation', label: 'Designation (optional)', placeholder: 'Project Manager (optional)' },
      { key: 'company', label: 'Company (optional)', placeholder: 'Tech Solutions Inc. (optional)' },
      { key: 'contact', label: 'Contact Info', placeholder: '+1 987 654 3210 or jane.smith@example.com' },
    ],
  },
};