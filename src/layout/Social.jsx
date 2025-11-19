import axios from "axios";
import React, { useEffect, useState } from "react";

function Social() {
  const [institute, setInstitute] = useState([]);

  useEffect(() => {
    let config = {
      method: "get",
      maxBodyLength: Infinity,
      url: "https://babugroup.digitalnawab.com/api/tool/institution-list",
      headers: {
        "Content-Type": "application/json",
      },
    };

    axios
      .request(config)
      .then((response) => {
        setInstitute(response.data?.institution);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <div>
      <div className="sidebar-contact">
        <div className="toggle" />
        <h2 className="text-lg font-semibold">Admission Enquiry</h2>
        <div className="scroll">
          <form>
            <input type="text" name placeholder="Name" />
            <input type="email" name placeholder="Email" />
            <input type="rel" name placeholder="Phone Number" />
            <select className="" name="institute" required>
              <option value>Select Institute</option>
              {institute.map((data) => (
                <option key={data.id} value={data?.id}>
                  {data?.institution_name}
                </option>
              ))}
            </select>
            <input
              className="bg-blue-900"
              type="submit"
              name
              defaultValue="send"
            />
          </form>
        </div>
      </div>
    </div>
  );
}

export default Social;
