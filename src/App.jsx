import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import InputFild from "./Component/InputFild";
import DataContener from "./Component/DataContener";
import { useState } from "react";

const rawApiUrl =
  import.meta.env.VITE_API_URL ||
  "https://first-todo-app-backend-1.onrender.com";

// Trailing slash ya galti se lage '/data' ko hatata hai taaki '/data/data' na bane
const API_URL = rawApiUrl.replace(/\/+$/, "").replace(/\/data$/, "");

function App() {
  const [data, setData] = useState([]);

  // Optimistic / local preview ke liye functional state update
  const handelAdditem = (Name, Email, Phone) => {
    setData((prev) => [...prev, { name: Name, email: Email, phone: Phone }]);
    console.log(`your name ${Name} and ${Email} and ${Phone}`);
  };

  // Item delete karne par UI state ke saath backend se bhi delete karta hai
  const handelDelete = async (removeItem) => {
    const targetId =
      typeof removeItem === "object" ? removeItem?._id : removeItem;

    setData((prev) =>
      prev.filter((item) =>
        targetId ? item._id !== targetId : item !== removeItem,
      ),
    );

    if (targetId) {
      try {
        const response = await fetch(`${API_URL}/data/${targetId}`, {
          method: "DELETE",
        });
        if (!response.ok) {
          throw new Error(`DELETE failed with status ${response.status}`);
        }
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
