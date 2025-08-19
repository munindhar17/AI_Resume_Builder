import React, { useState } from "react";
import { jsPDF } from "jspdf";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    skills: "",
    experience: "",
    education: "",
    certifications: "",
    achievements: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Resume", 10, 10);
    doc.setFontSize(12);

    doc.text(`Name: ${form.name}`, 10, 20);
    doc.text(`Email: ${form.email}`, 10, 30);

    doc.text("Skills:", 10, 40);
    doc.text(form.skills, 20, 50);

    doc.text("Experience:", 10, 70);
    doc.text(form.experience, 20, 80);

    doc.text("Education:", 10, 100);
    doc.text(form.education, 20, 110);

    doc.text("Certifications:", 10, 130);
    doc.text(form.certifications, 20, 140);

    doc.text("Achievements:", 10, 160);
    doc.text(form.achievements, 20, 170);

    doc.save("resume.pdf");
  };

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <h1 className="text-3xl font-bold mb-6">🚀 AI Resume Maker</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Side - Form */}
        <div>
          <h2 className="text-xl font-semibold mb-2">📝 Fill Your Details</h2>

          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="border p-2 rounded w-full mb-2 text-black"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="border p-2 rounded w-full mb-2 text-black"
          />
          <textarea
            name="skills"
            value={form.skills}
            onChange={handleChange}
            placeholder="Skills"
            className="border p-2 rounded w-full mb-2 text-black"
          ></textarea>
          <textarea
            name="experience"
            value={form.experience}
            onChange={handleChange}
            placeholder="Experience"
            className="border p-2 rounded w-full mb-2 text-black"
          ></textarea>
          <textarea
            name="education"
            value={form.education}
            onChange={handleChange}
            placeholder="Education"
            className="border p-2 rounded w-full mb-2 text-black"
          ></textarea>
          <textarea
            name="certifications"
            value={form.certifications}
            onChange={handleChange}
            placeholder="Certifications"
            className="border p-2 rounded w-full mb-2 text-black"
          ></textarea>
          <textarea
            name="achievements"
            value={form.achievements}
            onChange={handleChange}
            placeholder="Achievements"
            className="border p-2 rounded w-full mb-2 text-black"
          ></textarea>

          <button
            onClick={downloadPDF}
            className="bg-blue-600 text-white px-4 py-2 rounded mt-2"
          >
            📥 Download PDF
          </button>
        </div>

        {/* Right Side - Preview */}
        <div className="border rounded p-4 shadow">
          <h2 className="text-xl font-semibold mb-2">📄 Resume Preview</h2>
          <p className="font-bold">{form.name || "Your Name"}</p>
          <p>{form.email || "youremail@example.com"}</p>

          <h3 className="mt-4 font-semibold">Skills</h3>
          <p>{form.skills || "Your skills here"}</p>

          <h3 className="mt-4 font-semibold">Experience</h3>
          <p>{form.experience || "Your experience here"}</p>

          <h3 className="mt-4 font-semibold">Education</h3>
          <p>{form.education || "Your education here"}</p>

          <h3 className="mt-4 font-semibold">Certifications</h3>
          <p>{form.certifications || "Your certifications here"}</p>

          <h3 className="mt-4 font-semibold">Achievements</h3>
          <p>{form.achievements || "Your achievements here"}</p>
        </div>
      </div>
    </div>
  );
}
