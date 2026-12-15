import React from "react";

function DataFild({ item, handelDelete }) {
  if (!item) return null;

  return (
    <div className="container mt-3">
      <div className="row align-items-center border rounded p-2 g-2">
        {/* Name */}
        <div className="col-12 col-md-4 col-lg-3">
          <strong>Name: </strong>
          {item.name}
        </div>

        {/* Email */}
        <div className="col-12 col-md-4 col-lg-4">
          <strong>Email: </strong>
          {item.email}
        </div>

        {/* Phone */}
        <div className="col-12 col-md-2 col-lg-3">
          <strong>Phone: </strong>
          {item.phone}
        </div>

        {/* Delete Button */}
        <div className="col-12 col-md-2 col-lg-2">
          <button
            type="button"
            className="btn btn-danger w-100"
            onClick={() => handelDelete(item)}
          >
            DELETE
          </button>
        </div>
      </div>
    </div>
  );
}

export default DataFild;
