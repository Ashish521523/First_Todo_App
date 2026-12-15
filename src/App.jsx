import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import InputFild from "./Component/InputFild";
import DataContener from "./Component/DataContener";
import { useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://first-todo-app-backend-1.onrender.com";

function App() {
  const [data, setData] = useState([]);

  // Naya item add karne par state update karta hai (POST request InputFild mein ho rahi hai)
  const handelAdditem = (Name, Email, Phone) => {
    const newDataAdd = [...data, { name: Name, email: Email, phone: Phone }];
    setData(newDataAdd);
    console.log(`your name ${Name} and ${Email} and ${Phone}`);
  };

  // Item delete karne par UI state ke saath backend se bhi delete karta hai
  const handelDelete = async (removeItem) => {
    const updatedList = data.filter((item) => item !== removeItem);
    setData(updatedList);

    if (removeItem?._id) {
      try {
        await fetch(`${API_URL}/data/${removeItem._id}`, {
          method: "DELETE",
        });
      } catch (error) {
        console.log("delete error", error);
      }
    }
  };

  return (
    <>
      <InputFild setData={setData} handelAdditem={handelAdditem} />
      <DataContener handelDelete={handelDelete} item={data} />
    </>
  );
}

export default App;
