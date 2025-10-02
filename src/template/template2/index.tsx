import React, { useState, useEffect, useRef } from 'react';
// import { Plus, Minus, FileText, Download } from 'lucide-react';

// const ResumeBuilder = () => {
//   const [resumeData, setResumeData] = useState({
//     personalInfo: {
//       name: 'John Doe',
//       email: 'john.doe@email.com',
//       phone: '+1 (555) 123-4567',
//       location: 'San Francisco, CA',
//       linkedin: 'linkedin.com/in/johndoe'
//     },
//     summary: 'Experienced software developer with 5+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies.',
//     experience: [
//       {
//         id: 1,
//         title: 'Senior Software Engineer',
//         company: 'Tech Solutions Inc.',
//         duration: '2022 - Present',
//         responsibilities: [
//           'Led development of microservices architecture serving 1M+ users',
//           'Mentored junior developers and conducted code reviews',
//           'Implemented CI/CD pipelines reducing deployment time by 60%'
//         ]
//       },
//       {
//         id: 2,
//         title: 'Full Stack Developer',
//         company: 'StartupXYZ',
//         duration: '2020 - 2022',
//         responsibilities: [
//           'Built responsive web applications using React and Node.js',
//           'Designed and optimized database schemas for high performance',
//           'Collaborated with design team to implement pixel-perfect UIs'
//         ]
//       }
//     ],
//     education: [
//       {
//         id: 1,
//         degree: 'Bachelor of Science in Computer Science',
//         school: 'University of California, Berkeley',
//         year: '2016 - 2020'
//       }
//     ],
//     skills: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'MongoDB', 'PostgreSQL']
//   });

//   const [pages, setPages] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [editingField, setEditingField] = useState(null);
//   const measureRef = useRef(null);
  
//   const PAGE_HEIGHT = 800;
//   const MARGIN = 40;
//   const EFFECTIVE_HEIGHT = PAGE_HEIGHT - (MARGIN * 2);

//   useEffect(() => {
//     createPages();
//   }, [resumeData]);

//   const createPages = () => {
//     const newPages = [];
//     let currentPageContent = [];
//     let currentHeight = 0;

//     const addContent = (content, height) => {
//       if (currentHeight + height > EFFECTIVE_HEIGHT && currentPageContent.length > 0) {
//         newPages.push([...currentPageContent]);
//         currentPageContent = [content];
//         currentHeight = height;
//       } else {
//         currentPageContent.push(content);
//         currentHeight += height;
//       }
//     };

//     addContent({ type: 'header', data: resumeData.personalInfo }, 120);
    
//     if (resumeData.summary) {
//       addContent({ type: 'summary', data: resumeData.summary }, 100);
//     }

//     if (resumeData.experience.length > 0) {
//       addContent({ type: 'section-title', data: 'Professional Experience' }, 50);
      
//       resumeData.experience.forEach(exp => {
//         const expHeight = 80 + (exp.responsibilities.length * 25);
//         addContent({ type: 'experience', data: exp }, expHeight);
//       });
//     }

//     if (resumeData.education.length > 0) {
//       addContent({ type: 'section-title', data: 'Education' }, 50);
      
//       resumeData.education.forEach(edu => {
//         addContent({ type: 'education', data: edu }, 80);
//       });
//     }

//     if (resumeData.skills.length > 0) {
//       addContent({ type: 'section-title', data: 'Technical Skills' }, 50);
//       addContent({ type: 'skills', data: resumeData.skills }, 80);
//     }

//     if (currentPageContent.length > 0) {
//       newPages.push(currentPageContent);
//     }

//     setPages(newPages);
//   };

//   const updateField = (path, value) => {
//     setResumeData(prev => {
//       const newData = { ...prev };
//       const keys = path.split('.');
//       let current = newData;
      
//       for (let i = 0; i < keys.length - 1; i++) {
//         const key = keys[i];
//         if (key.includes('[') && key.includes(']')) {
//           const arrayKey = key.split('[')[0];
//           const index = parseInt(key.split('[')[1].split(']')[0]);
//           current = current[arrayKey][index];
//         } else {
//           current = current[key];
//         }
//       }
      
//       const lastKey = keys[keys.length - 1];
//       if (lastKey.includes('[') && lastKey.includes(']')) {
//         const arrayKey = lastKey.split('[')[0];
//         const index = parseInt(lastKey.split('[')[1].split(']')[0]);
//         current[arrayKey][index] = value;
//       } else {
//         current[lastKey] = value;
//       }
      
//       return newData;
//     });
//     setEditingField(null);
//   };

//   const EditableText = ({ value, path, className = "", multiline = false, placeholder = "" }) => {
//     const isEditing = editingField === path;
    
//     if (isEditing) {
//       return multiline ? (
//         <textarea
//           value={value}
//           onChange={(e) => updateField(path, e.target.value)}
//           onBlur={() => setEditingField(null)}
//           onKeyDown={(e) => {
//             if (e.key === 'Enter' && !e.shiftKey) {
//               e.preventDefault();
//               setEditingField(null);
//             }
//           }}
//           className={`${className} border border-blue-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none`}
//           placeholder={placeholder}
//           autoFocus
//           rows={3}
//         />
//       ) : (
//         <input
//           type="text"
//           value={value}
//           onChange={(e) => updateField(path, e.target.value)}
//           onBlur={() => setEditingField(null)}
//           onKeyDown={(e) => {
//             if (e.key === 'Enter') {
//               setEditingField(null);
//             }
//           }}
//           className={`${className} border border-blue-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500`}
//           placeholder={placeholder}
//           autoFocus
//         />
//       );
//     }
    
//     return (
//       <span
//         onClick={() => setEditingField(path)}
//         className={`${className} cursor-pointer hover:bg-blue-50 hover:text-blue-700 transition-colors rounded px-1 py-0.5`}
//         title="Click to edit"
//       >
//         {value || placeholder}
//       </span>
//     );
//   };

//   const EditableList = ({ items, basePath, onAdd, onRemove, placeholder = "New item" }) => {
//     return (
//       <div className="space-y-1">
//         {items.map((item, idx) => (
//           <div key={idx} className="flex items-start gap-2 group">
//             <span className="text-gray-400 mt-1">•</span>
//             <EditableText
//               value={item}
//               path={`${basePath}[${idx}]`}
//               className="flex-1 text-sm"
//               placeholder={placeholder}
//             />
//             <button
//               onClick={() => onRemove(idx)}
//               className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-opacity"
//             >
//               <Minus size={14} />
//             </button>
//           </div>
//         ))}
//         <button
//           onClick={onAdd}
//           className="flex items-center gap-1 text-blue-600 hover:text-blue-700 text-sm mt-2"
//         >
//           <Plus size={14} />
//           Add item
//         </button>
//       </div>
//     );
//   };

//   const addExperience = () => {
//     const newExp = {
//       id: Date.now(),
//       title: 'New Position',
//       company: 'Company Name',
//       duration: '2024 - Present',
//       responsibilities: ['Add your responsibilities here']
//     };
//     setResumeData(prev => ({
//       ...prev,
//       experience: [...prev.experience, newExp]
//     }));
//   };

//   const addEducation = () => {
//     const newEdu = {
//       id: Date.now(),
//       degree: 'New Degree',
//       school: 'School Name',
//       year: '2024'
//     };
//     setResumeData(prev => ({
//       ...prev,
//       education: [...prev.education, newEdu]
//     }));
//   };

//   const addSkill = () => {
//     setResumeData(prev => ({
//       ...prev,
//       skills: [...prev.skills, 'New Skill']
//     }));
//   };

//   const removeExperience = (id) => {
//     setResumeData(prev => ({
//       ...prev,
//       experience: prev.experience.filter(exp => exp.id !== id)
//     }));
//   };

//   const addResponsibility = (expIndex) => {
//     setResumeData(prev => ({
//       ...prev,
//       experience: prev.experience.map((exp, idx) => 
//         idx === expIndex 
//           ? { ...exp, responsibilities: [...exp.responsibilities, 'New responsibility'] }
//           : exp
//       )
//     }));
//   };

//   const removeResponsibility = (expIndex, respIndex) => {
//     setResumeData(prev => ({
//       ...prev,
//       experience: prev.experience.map((exp, idx) => 
//         idx === expIndex 
//           ? { ...exp, responsibilities: exp.responsibilities.filter((_, i) => i !== respIndex) }
//           : exp
//       )
//     }));
//   };

//   const renderContent = (content) => {
//     switch (content.type) {
//       case 'header':
//         return (
//           <div className="mb-6 pb-4 border-b-2 border-gray-300">
//             <EditableText
//               value={content.data.name}
//               path="personalInfo.name"
//               className="text-3xl font-bold text-gray-800 mb-2 block"
//               placeholder="Your Name"
//             />
//             <div className="text-sm text-gray-600 space-y-1">
//               <div className="flex gap-2">
//                 <EditableText
//                   value={content.data.email}
//                   path="personalInfo.email"
//                   placeholder="email@example.com"
//                 />
//                 <span>|</span>
//                 <EditableText
//                   value={content.data.phone}
//                   path="personalInfo.phone"
//                   placeholder="Phone number"
//                 />
//               </div>
//               <div>
//                 <EditableText
//                   value={content.data.location}
//                   path="personalInfo.location"
//                   placeholder="City, State"
//                 />
//               </div>
//               <div>
//                 <EditableText
//                   value={content.data.linkedin}
//                   path="personalInfo.linkedin"
//                   placeholder="LinkedIn URL"
//                 />
//               </div>
//             </div>
//           </div>
//         );
      
//       case 'summary':
//         return (
//           <div className="mb-6">
//             <h2 className="text-xl font-semibold text-gray-800 mb-3">Professional Summary</h2>
//             <EditableText
//               value={content.data}
//               path="summary"
//               className="text-gray-700 leading-relaxed block"
//               multiline={true}
//               placeholder="Write a brief professional summary..."
//             />
//           </div>
//         );
      
//       case 'section-title':
//         return (
//           <h2 className="text-xl font-semibold text-gray-800 mb-4 mt-6 pb-2 border-b border-gray-300">
//             {content.data}
//           </h2>
//         );
      
//       case 'experience':
//         const expIndex = resumeData.experience.findIndex(exp => exp.id === content.data.id);
//         return (
//           <div className="mb-6">
//             <div className="flex justify-between items-start mb-2">
//               <div className="flex-1">
//                 <EditableText
//                   value={content.data.title}
//                   path={`experience[${expIndex}].title`}
//                   className="font-semibold text-gray-800 block"
//                   placeholder="Job Title"
//                 />
//                 <EditableText
//                   value={content.data.company}
//                   path={`experience[${expIndex}].company`}
//                   className="text-gray-600 font-medium block"
//                   placeholder="Company Name"
//                 />
//               </div>
//               <EditableText
//                 value={content.data.duration}
//                 path={`experience[${expIndex}].duration`}
//                 className="text-sm text-gray-500"
//                 placeholder="Duration"
//               />
//             </div>
//             <div className="ml-4">
//               <EditableList
//                 items={content.data.responsibilities}
//                 basePath={`experience[${expIndex}].responsibilities`}
//                 onAdd={() => addResponsibility(expIndex)}
//                 onRemove={(idx) => removeResponsibility(expIndex, idx)}
//                 placeholder="Add responsibility..."
//               />
//             </div>
//           </div>
//         );
      
//       case 'education':
//         const eduIndex = resumeData.education.findIndex(edu => edu.id === content.data.id);
//         return (
//           <div className="mb-4">
//             <div className="flex justify-between items-start">
//               <div className="flex-1">
//                 <EditableText
//                   value={content.data.degree}
//                   path={`education[${eduIndex}].degree`}
//                   className="font-semibold text-gray-800 block"
//                   placeholder="Degree"
//                 />
//                 <EditableText
//                   value={content.data.school}
//                   path={`education[${eduIndex}].school`}
//                   className="text-gray-600 block"
//                   placeholder="School Name"
//                 />
//               </div>
//               <EditableText
//                 value={content.data.year}
//                 path={`education[${eduIndex}].year`}
//                 className="text-sm text-gray-500"
//                 placeholder="Year"
//               />
//             </div>
//           </div>
//         );
      
//       case 'skills':
//         return (
//           <div className="mb-6">
//             <div className="flex flex-wrap gap-2">
//               {content.data.map((skill, idx) => (
//                 <EditableText
//                   key={idx}
//                   value={skill}
//                   path={`skills[${idx}]`}
//                   className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-700"
//                   placeholder="Skill"
//                 />
//               ))}
//               <button
//                 onClick={addSkill}
//                 className="bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-full text-sm text-blue-700 transition-colors"
//               >
//                 + Add Skill
//               </button>
//             </div>
//           </div>
//         );
      
//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
//       <div className="flex gap-6">
//         <div className="w-80 bg-white rounded-lg shadow-lg p-6">
//           <h2 className="text-xl font-bold text-gray-800 mb-4">Resume Builder</h2>
          
//           <div className="space-y-4">
//             <button
//               onClick={addExperience}
//               className="w-full flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
//             >
//               <Plus size={16} />
//               Add Experience
//             </button>
            
//             <button
//               onClick={addEducation}
//               className="w-full flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
//             >
//               <Plus size={16} />
//               Add Education
//             </button>
            
//             <button
//               onClick={addSkill}
//               className="w-full flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
//             >
//               <Plus size={16} />
//               Add Skill
//             </button>
//           </div>

//           <div className="mt-6 p-4 bg-blue-50 rounded-lg">
//             <h3 className="font-medium text-blue-900 mb-2">Auto-Pagination</h3>
//             <div className="text-sm text-blue-800">
//               <div>Total Pages: <span className="font-semibold">{pages.length}</span></div>
//               <div>Current Page: <span className="font-semibold">{currentPage}</span></div>
//             </div>
//           </div>

//           <div className="mt-6">
//             <h3 className="font-medium text-gray-800 mb-3">Experience Entries</h3>
//             <div className="space-y-2">
//               {resumeData.experience.map((exp, idx) => (
//                 <div key={exp.id} className="flex items-center gap-2 text-sm">
//                   <span className="truncate">{exp.title}</span>
//                   <button
//                     onClick={() => removeExperience(exp.id)}
//                     className="text-red-500 hover:text-red-700"
//                   >
//                     <Minus size={14} />
//                   </button>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="flex-1">
//           <div className="mb-4 flex justify-between items-center">
//             <h2 className="text-xl font-bold text-gray-800">Resume Preview</h2>
//             <div className="flex items-center gap-4">
//               <div className="flex items-center gap-2">
//                 <FileText size={16} className="text-gray-600" />
//                 <span className="text-sm text-gray-600">
//                   Page {currentPage} of {pages.length}
//                 </span>
//               </div>
//               <div className="flex gap-2">
//                 {pages.map((_, idx) => (
//                   <button
//                     key={idx}
//                     onClick={() => setCurrentPage(idx + 1)}
//                     className={`w-3 h-3 rounded-full transition-colors ${
//                       currentPage === idx + 1 ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
//                     }`}
//                   />
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div className="bg-white shadow-lg rounded-lg overflow-hidden">
//             <div 
//               className="p-10 bg-white"
//               style={{ 
//                 width: '8.5in',
//                 height: `${PAGE_HEIGHT}px`,
//                 minHeight: `${PAGE_HEIGHT}px`,
//                 maxHeight: `${PAGE_HEIGHT}px`,
//                 overflow: 'hidden'
//               }}
//             >
//               {pages[currentPage - 1]?.map((content, idx) => (
//                 <div key={idx}>
//                   {renderContent(content)}
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="flex justify-center mt-4 gap-2">
//             <button
//               onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
//               disabled={currentPage === 1}
//               className="px-4 py-2 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 rounded-lg transition-colors"
//             >
//               Previous
//             </button>
//             <button
//               onClick={() => setCurrentPage(Math.min(pages.length, currentPage + 1))}
//               disabled={currentPage === pages.length}
//               className="px-4 py-2 bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 rounded-lg transition-colors"
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ResumeBuilder;