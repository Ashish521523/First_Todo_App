import React from "react";
import DataFild from "./DataFild";

function DataContener({ item, handelDelete }) {
  return (
    <>
      {item.map((item) => (
        <DataFild key={item.email} handelDelete={handelDelete} item={item}>
          {item}
        </DataFild>
      ))}
    </>
  );
}

export default DataContener;
