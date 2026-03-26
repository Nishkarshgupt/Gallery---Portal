// components/UploadForm.jsx

import { useState } from "react";
import axios from "axios";
import { handleError, handleSuccess } from "../utils";

const UploadForm = () => {
  const [file, setFile] = useState(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("file", file);
    formData.append("title", title);
    formData.append("category", category);

    try {
      const res = await axios.post(
        "http://localhost:3000/api/upload",
        formData
      );

      handleSuccess(res.data.message);

      setFile(null);
      setTitle("");
      setCategory("");

    } catch (err) {
      console.error(err);
      handleError("Upload failed");
    }
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full px-19 bg-white rounded-3xl  shadow-2xl border border-gray-200 p-8">

        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Upload File
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Upload medical reports, X-rays, or documents
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Title
            </label>
            <input
              type="text"
              placeholder="Enter file title"
              value={title}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">
              Category
            </label>
            <select
              value={category}
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">Select Category</option>
              <option>X-ray</option>
              <option>MRI</option>
              <option>CT Scan</option>
              <option>Reports</option>
            </select>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-700">
              Upload File
            </label>

            <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
              <span className="text-gray-500 text-sm">
                Click to upload or drag & drop
              </span>

              <span className="text-xs text-gray-400 mt-1">
                JPG, PNG, PDF supported
              </span>

              <input
                type="file"
                className="hidden"
                onChange={(e) => setFile(e.target.files[0])}
              />
            </label>

            {file && (
              <div className="mt-3 flex items-center justify-between bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                <span className="text-sm text-green-700 truncate">
                  {file.name}
                </span>
                <span className="text-xs text-green-600">
                  Selected
                </span>
              </div>
            )}
          </div>

          {/* Button */}
          <button className="w-full bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white py-3 rounded-xl font-semibold transition duration-300 shadow-md hover:shadow-lg active:scale-95">
            Upload File
          </button>

        </form>
      </div>
    </div>
  );
};

export default UploadForm;