import React, { useState, useRef } from "react";
import { useResume } from "../Context/ResumeContext";
import { useNavigate } from "react-router-dom";
import { FaSave } from "react-icons/fa";

const BlankExp = () => ({ title: "", company: "", start: "", end: "", description: "" });
const BlankEdu = () => ({ school: "", degree: "", start: "", end: "", description: "" });

const ResumeForm = () => {
  const {
    resumeData,
    updatePersonal,
    updateSummary,
    addExperience,
    updateExperience,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    setSkills,
    setProfilePicture,
    removeProfilePicture,
    setPhotoShape,
    reset,
    saveResume,
  } = useResume();

  const [skillInput, setSkillInput] = useState("");
  const [fileName, setFileName] = useState("");
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setProfilePicture(dataUrl);
      setFileName(f.name);
    };
    reader.readAsDataURL(f);
  };

  const onAddExp = () => addExperience(BlankExp());
  const onAddEdu = () => addEducation(BlankEdu());

  const onAddSkill = () => {
    const s = skillInput.trim();
    if (!s) return;
    const arr = Array.from(new Set([...resumeData.skills, ...s.split(",").map((x) => x.trim()).filter(Boolean)]));
    setSkills(arr);
    setSkillInput("");
  };

  const onRemoveSkill = (idx) => setSkills(resumeData.skills.filter((_, i) => i !== idx));

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-10 px-6 md:px-20">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">Build Your Resume</h1>
          <button
            onClick={() => saveResume("draft")}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 transition"
          >
            <FaSave /> Save Progress
          </button>
        </div>

        {/* Personal */}
        <section className="mb-6">
          <h3 className="font-semibold mb-2">Personal Information</h3>

          <div className="md:grid md:grid-cols-12 md:gap-6 md:items-start">
            <div className="md:col-span-4 flex flex-col items-start gap-3 w-full mb-4 md:mb-0">
              <div className="flex-shrink-0">
                {resumeData.personal.photo ? (
                  <img src={resumeData.personal.photo} alt="profile" className={`${resumeData.personal.photoShape === 'circle' ? 'rounded-full' : 'rounded-md'} w-28 h-28 object-cover`} />
                ) : (
                  <div className="w-28 h-28 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">No Photo</div>
                )}
              </div>

              <div className="w-full">
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

                <div className="flex items-center gap-2 w-full">
                  <button type="button" onClick={() => fileInputRef.current && fileInputRef.current.click()} className="px-3 py-1 rounded border bg-white text-sm">Choose File</button>
                  <span className="text-sm text-gray-600 truncate max-w-[160px] block ml-2">{fileName || 'No file chosen'}</span>
                </div>

                <div className="flex gap-2 items-center mt-2">
                  <label className="text-sm">Shape:</label>
                  <select value={resumeData.personal.photoShape} onChange={(e)=> setPhotoShape(e.target.value)} className="p-1 border rounded text-sm">
                    <option value="circle">Circle</option>
                    <option value="square">Square</option>
                  </select>
                </div>

                {resumeData.personal.photo && (
                  <button onClick={() => { removeProfilePicture(); setFileName(''); }} className="mt-2 px-3 py-1 rounded border text-sm">Remove</button>
                )}

                <div className="text-xs text-gray-500 mt-2">Recommended: square photo, at least 300x300px</div>
              </div>
            </div>

            <div className="md:col-span-8 min-w-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  value={resumeData.personal.fullName}
                  onChange={(e) => updatePersonal({ fullName: e.target.value })}
                  placeholder="Full name"
                  className="p-2 border rounded w-full"
                />
                <input
                  value={resumeData.personal.email}
                  onChange={(e) => updatePersonal({ email: e.target.value })}
                  placeholder="Email"
                  className="p-2 border rounded w-full"
                />
                <input
                  value={resumeData.personal.phone}
                  onChange={(e) => updatePersonal({ phone: e.target.value })}
                  placeholder="Phone"
                  className="p-2 border rounded w-full"
                />
                <input
                  value={resumeData.personal.location}
                  onChange={(e) => updatePersonal({ location: e.target.value })}
                  placeholder="Location"
                  className="p-2 border rounded w-full"
                />
                <input
                  value={resumeData.personal.linkedin}
                  onChange={(e) => updatePersonal({ linkedin: e.target.value })}
                  placeholder="LinkedIn / Portfolio"
                  className="p-2 border rounded md:col-span-2 w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="mb-6">
          <h3 className="font-semibold mb-2">Professional Summary</h3>
          <textarea
            value={resumeData.summary}
            onChange={(e) => updateSummary(e.target.value)}
            rows={4}
            placeholder="Short summary about you"
            className="w-full p-3 border rounded"
          />
        </section>

        {/* Experience */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Experience</h3>
            <div className="flex gap-2">
              <button onClick={onAddExp} className="px-3 py-1 rounded bg-indigo-600 text-white">Add Experience</button>
            </div>
          </div>

          <div className="space-y-4">
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="border p-3 rounded bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <strong>Experience #{i + 1}</strong>
                  <div className="flex gap-2">
                    <button onClick={() => removeExperience(i)} className="px-2 py-1 rounded border">Remove</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <input value={exp.title} onChange={(e) => updateExperience(i, { title: e.target.value })} placeholder="Job title" className="p-2 border rounded" />
                  <input value={exp.company} onChange={(e) => updateExperience(i, { company: e.target.value })} placeholder="Company" className="p-2 border rounded" />
                  <input value={exp.start} onChange={(e) => updateExperience(i, { start: e.target.value })} placeholder="Start (e.g. 2022)" className="p-2 border rounded" />
                  <input value={exp.end} onChange={(e) => updateExperience(i, { end: e.target.value })} placeholder="End (e.g. Present)" className="p-2 border rounded" />
                  <textarea value={exp.description} onChange={(e) => updateExperience(i, { description: e.target.value })} placeholder="Description" className="p-2 border rounded md:col-span-2" />
                </div>
              </div>
            ))}

            {resumeData.experience.length === 0 && <div className="text-gray-500">No experience yet. Use "Add Experience" to add items.</div>}
          </div>
        </section>

        {/* Education */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Education</h3>
            <button onClick={onAddEdu} className="px-3 py-1 rounded bg-indigo-600 text-white">Add Education</button>
          </div>

          <div className="space-y-4">
            {resumeData.education.map((edu, i) => (
              <div key={i} className="border p-3 rounded bg-gray-50">
                <div className="flex items-center justify-between mb-2">
                  <strong>Education #{i + 1}</strong>
                  <div className="flex gap-2">
                    <button onClick={() => removeEducation(i)} className="px-2 py-1 rounded border">Remove</button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <input value={edu.school} onChange={(e) => updateEducation(i, { school: e.target.value })} placeholder="School" className="p-2 border rounded" />
                  <input value={edu.degree} onChange={(e) => updateEducation(i, { degree: e.target.value })} placeholder="Degree" className="p-2 border rounded" />
                  <input value={edu.start} onChange={(e) => updateEducation(i, { start: e.target.value })} placeholder="Start" className="p-2 border rounded" />
                  <input value={edu.end} onChange={(e) => updateEducation(i, { end: e.target.value })} placeholder="End" className="p-2 border rounded" />
                  <textarea value={edu.description} onChange={(e) => updateEducation(i, { description: e.target.value })} placeholder="Description / achievements" className="p-2 border rounded md:col-span-2" />
                </div>
              </div>
            ))}

            {resumeData.education.length === 0 && <div className="text-gray-500">No education yet. Use "Add Education" to add items.</div>}
          </div>
        </section>

        {/* Skills */}
        <section className="mb-6">
          <h3 className="font-semibold mb-2">Skills</h3>
          <div className="flex gap-2 items-center">
            <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} placeholder="Add skills (comma separated or press Add)" className="p-2 border rounded flex-1" />
            <button onClick={onAddSkill} className="px-3 py-1 rounded bg-indigo-600 text-white">Add</button>
            <button onClick={() => { setSkillInput(resumeData.skills.join(", ")); }} className="px-3 py-1 rounded border">Edit</button>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {resumeData.skills.map((s, i) => (
              <div key={i} className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full border">
                <span className="text-sm text-indigo-700">{s}</span>
                <button onClick={() => onRemoveSkill(i)} className="text-xs px-2">✕</button>
              </div>
            ))}
          </div>
        </section>

        {/* Actions */}
        <div className="flex items-center gap-3 mt-4">
          <button onClick={() => navigate('/templates')} className="px-4 py-2 rounded bg-green-600 text-white">Preview Templates</button>
          <button onClick={() => { reset(); }} className="px-4 py-2 rounded border">Clear</button>
          <div className="text-sm text-gray-500">
            Changes are auto-saved locally. <span className="font-semibold text-indigo-600">Click "Save Progress"</span> to save to your Dashboard.
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResumeForm;
