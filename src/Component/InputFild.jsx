import { useEffect, useState } from "react";

const rawApiUrl =
  import.meta.env.VITE_API_URL ||
  "https://first-todo-app-backend-1.onrender.com";

const API_URL = rawApiUrl.replace(/\/+$/, "").replace(/\/data$/, "");

function InputFild({ setData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const getData = async () => {
    try {
      const response = await fetch(`${API_URL}/data`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.log("get error", error);
    }
  };

  const handelAdd = async () => {
    if (!name.trim() && !email.trim() && !phone.trim()) return;

    try {
      const response = await fetch(`${API_URL}/data`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, phone }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const savedItem = await response.json();
      console.log("Saved:", savedItem);

      setName("");
      setEmail("");
      setPhone("");
      await getData();
    } catch (error) {
      console.log("post error", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div className="container mt-3">
      <div className="row g-2 align-items-center">
        <div className="col-12 col-md-4 col-lg-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-4 col-lg-3">
          <input
            type="email"
            className="form-control"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-4 col-lg-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="col-12 col-md-12 col-lg-3">
          <button
            type="button"
            className="btn btn-success w-100"
            onClick={handelAdd}
          >
            ADD
          </button>
        </div>
      </div>
    </div>
  );
}

export default InputFild;
