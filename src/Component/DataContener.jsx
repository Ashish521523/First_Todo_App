import React from "react";
import DataFild from "./DataFild";

function DataContener({ item = [], handelDelete }) {
  return (
    <>
      {item.map((entry, index) => (
        <DataFild
          key={entry._id || entry.email || index}
          handelDelete={handelDelete}
          item={entry}
        />
      ))}
    </>
  );
}

export default DataContener;
