// pages/AdminPanel.jsx

import { useState } from "react";
import axios from "axios";
import UploadForm from "../components/UploadForm";
import ShowData from "../components/ShowData";

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState("upload");
  const [data, setData] = useState([]);

  const fetchFiles = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/files");
      setData(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-7xl ">

      {/* Buttons */}
      <div className="flex justify-center items-center gap-4 mb-6">

        <button
          onClick={() => setActiveTab("upload")}
          className={`px-4 py-2 rounded font-bold ${
            activeTab === "upload"
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
        >
          Upload
        </button>

        <button
          onClick={() => {
            setActiveTab("show");
            fetchFiles();
          }}
          className={`px-4 py-2 rounded font-bold ${
            activeTab === "show"
              ? "bg-green-600 text-white"
              : "bg-gray-200"
          }`}
        >
          Show Data
        </button>

      </div>

      {/* Render Components */}
      {activeTab === "upload" && <UploadForm />}
      {activeTab === "show" && <ShowData data={data} />}

    </div>
  );
};

export default AdminPanel;