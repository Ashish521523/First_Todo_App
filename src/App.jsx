import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import InputFild from "./Component/InputFild";
import DataContener from "./Component/DataContener";
import { useState } from "react";

function App() {
  let [data, setData] = useState([]);

  const handelAdditem = (Name, Email, Phone) => {
    const newDataAdd = [...data, { name: Name, email: Email, phone: Phone }];

    setData(newDataAdd);
    console.log(`your name ${Name} and ${Email} and ${Phone}`);
  };

  const handelDelete = (remove) => {
    let deleteItem = data.filter((removeitem) => removeitem != remove);
    setData(deleteItem);
  };

  return (
    <>
      <InputFild setData={setData} handelAdditem={handelAdditem}></InputFild>
      <DataContener handelDelete={handelDelete} item={data}></DataContener>
    </>
  );
}

export default App;
