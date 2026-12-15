import { useEffect, useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://first-todo-app-backend-1.onrender.com";

function InputFild({ handelAdditem, setData }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handeName = (event) => {
    setName(event.target.value);
  };

  const handelEmail = (event) => {
    setEmail(event.target.value);
  };

  const handelPhone = (event) => {
    setPhone(event.target.value);
  };

  const handelAdd = async () => {
    if (!name && !email && !phone) return;

    handelAdditem(name, email, phone);
    console.log(name, email, phone);

    try {
      const response = await fetch(`${API_URL}/data`, {
        method: "POST",
        body: JSON.stringify({ name, email, phone }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = await response.json();
      console.log(result);

      // Naya item add hone ke baad latest data refresh karein
      await getData();

      // Input fields clear karein
      setName("");
      setEmail("");
      setPhone("");
    } catch (error) {
      console.log("post error", error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const result = await fetch(`${API_URL}/data`);
      const getresult = await result.json();
      setData(getresult);
    } catch (error) {
      console.log("get error", error);
    }
  };

  return (
    <>
      <div className="container mt-3">
        <div className="row g-2 align-items-center">
          {/* Name */}
          <div className="col-12 col-md-4 col-lg-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Name"
              value={name}
              onChange={handeName}
            />
          </div>

          {/* Email */}
          <div className="col-12 col-md-4 col-lg-3">
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              value={email}
              onChange={handelEmail}
            />
          </div>

          {/* Phone */}
          <div className="col-12 col-md-4 col-lg-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Phone"
              value={phone}
              onChange={handelPhone}
            />
          </div>

          {/* Add Button */}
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
    </>
  );
}

export default InputFild;
