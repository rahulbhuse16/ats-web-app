import React, { useState } from "react";

export default function FileUpload({
  onResumeUpload,
  onJDUpload,
  getATSSCore,
  resume,
  jd,
}: {
  onResumeUpload: (file: File) => void;
  onJDUpload: (file: File) => void;
  getATSSCore: () => void;
  resume?: string;
  jd?: string;
}) {
  const [resumePreview, setResumePreview] = useState<string | null>(null);
  const [jdPreview, setJDPreview] = useState<string | null>(null);

  const handleResumeFile = (file: File) => {
    onResumeUpload(file);

    if (file.type === "application/pdf") {
      setResumePreview(URL.createObjectURL(file));
    } else {
      setResumePreview(null);
    }
  };

  const handleJDFile = (file: File) => {
    onJDUpload(file);

    if (file.type === "application/pdf") {
      setJDPreview(URL.createObjectURL(file));
    } else {
      setJDPreview(null);
    }
  };

  return (
    <div className="flex flex-col w-full max-w-xl mx-auto gap-4">
      
      {/* UPLOAD CARD */}
      <div className="p-6 bg-gradient-to-r from-pink-700 to-rose-700 shadow-xl rounded-2xl border border-white/20 w-full">
        <h2 className="text-3xl font-bold text-white mb-4">Upload Documents</h2>

        <div className="space-y-4">

          {/* Resume Upload */}
          <div>
            <label className="block cursor-pointer">
              <div className="p-5 border-2 border-dashed border-white/30 hover:border-purple-500 rounded-xl text-center transition">
                <p className="text-white text-lg">
                  {resume ? resume : "📄 Upload Resume (PDF/TXT)"}
                </p>
              </div>

              <input
                type="file"
                className="hidden"
                accept=".pdf,.txt"
                onChange={(e) =>
                  e.target.files && handleResumeFile(e.target.files[0])
                }
              />
            </label>

            {/* Preview Toggle */}
            {resumePreview && (
              <button
                className="text-sm mt-2 text-white/90 underline"
                onClick={() =>
                  setResumePreview((prev) => (prev ? null : resumePreview))
                }
              >
                {resumePreview ? "Hide Resume Preview" : "Show Preview"}
              </button>
            )}

            {/* Preview Box */}
            {resumePreview && (
              <iframe
                src={resumePreview}
                className="w-full h-56 mt-3 rounded-lg shadow-md bg-white"
              ></iframe>
            )}
          </div>

          {/* JD Upload */}
          <div>
            <label className="block cursor-pointer">
              <div className="p-5 border-2 border-dashed border-white/30 hover:border-pink-500 rounded-xl text-center transition">
                <p className="text-white text-lg">
                  {jd ? jd : "📝 Upload Job Description"}
                </p>
              </div>

              <input
                type="file"
                className="hidden"
                accept=".pdf,.txt"
                onChange={(e) =>
                  e.target.files && handleJDFile(e.target.files[0])
                }
              />
            </label>

            {/* Preview Toggle */}
            {jdPreview && (
              <button
                className="text-sm mt-2 text-white/90 underline"
                onClick={() =>
                  setJDPreview((prev) => (prev ? null : jdPreview))
                }
              >
                {jdPreview ? "Hide JD Preview" : "Show Preview"}
              </button>
            )}

            {/* Preview Box */}
            {jdPreview && (
              <iframe
                src={jdPreview}
                className="w-full h-56 mt-3 rounded-lg shadow-md bg-white"
              ></iframe>
            )}
          </div>
        </div>
      </div>

      {/* BUTTON — SAME WIDTH AS CARD */}
      <button
        onClick={getATSSCore}
        className="w-full bg-gradient-to-r from-red-800 to-yellow-800 rounded-lg p-3 font-semibold text-white cursor-pointer text-center shadow-md"
      >
        Calculate ATS
      </button>
    </div>
  );
}
