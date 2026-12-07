import { useEffect, useState } from "react";

function InputFild({ handelAdditem, setData }) {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [phone, setPhone] = useState();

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
    handelAdditem(name, email, phone);
    console.log(name, email, phone);

    let result = await fetch(`http://localhost:4004/data`, {
      method: "POST",
      body: JSON.stringify({ name, email, phone }),
      headers: {
        "Content-Type": "application/json",
      },
    });
    result = await result.json();
    console.log(result);
  };

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      const result = await fetch("http://localhost:4004/data");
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
              onChange={handeName}
            />
          </div>

          {/* Email */}
          <div className="col-12 col-md-4 col-lg-3">
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              onChange={handelEmail}
            />
          </div>

          {/* Phone */}
          <div className="col-12 col-md-4 col-lg-3">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Phone"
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
