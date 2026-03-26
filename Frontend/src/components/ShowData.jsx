// components/ShowData.jsx

const ShowData = ({ data }) => {
  return (
    <div className="mt-6">

      {/* Header */}
      <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-bold">Uploaded Files</h2>
        <span>Total: {data.length}</span>
      </div>

      {/* Empty */}
      {data.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl shadow">
          <p>No files uploaded</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {data.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >

              {/* Image */}
              {item.fileType?.includes("image") ? (
                <img
                  src={item.fileUrl}
                  alt=""
                  className="w-full h-40 object-cover"
                />
              ) : (
                <div className="h-40 flex items-center justify-center bg-gray-100">
                  File
                </div>
              )}

              {/* Content */}
              <div className="p-3">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.category}</p>

                <a
                  href={item.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="block mt-2 text-center bg-blue-500 text-white py-1 rounded"
                >
                  View
                </a>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default ShowData;