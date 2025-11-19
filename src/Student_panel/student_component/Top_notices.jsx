import { Badge } from "@material-tailwind/react";
import React from "react";

function Top_notices() {
  return (
    <div className="relative overflow-hidden">
      <div className="py-2 px-2 ">
        <h3 className="text-center text-xl font-semibold">Top Notices</h3>
        <ul className="flex flex-col gap-[20px] mt-3">
          <li>
            <Badge
              content="imp"
              color="green"
              containerProps={{
                width: "100%",
              }}
              withBorder
            >
              <div className="bg-blue-gray-400 text-white p-2 w-full rounded">
                <div className="flex  justify-between mb-1">
                  <h1 className="text-md font-semibold text-white">
                    Notice Heading
                  </h1>
                </div>
                <div>
                  <p className="text-xs">
                    Lorem, ipsum dolor sit amet cons adipisicing elit.{" "}
                  </p>
                </div>
              </div>
            </Badge>
          </li>
          <li>
            <Badge
              content="imp"
              color="yellow"
              containerProps={{
                width: "100%",
              }}
              withBorder
            >
              <div className="bg-blue-gray-400 text-white p-2 w-full rounded">
                <div className="flex  justify-between mb-1">
                  <h1 className="text-md font-semibold text-white">
                    Notice Heading
                  </h1>
                </div>
                <div>
                  <p className="text-xs">
                    Lorem, ipsum dolor sit amet cons adipisicing elit.{" "}
                  </p>
                </div>
              </div>
            </Badge>
          </li>
          <li>
            <Badge
              content="imp"
              color="blue"
              containerProps={{
                width: "100%",
              }}
              withBorder
            >
              <div className="bg-blue-gray-400 text-white p-2 w-full rounded">
                <div className="flex  justify-between mb-1">
                  <h1 className="text-md font-semibold text-white">
                    Notice Heading
                  </h1>
                </div>
                <div>
                  <p className="text-xs">
                    Lorem, ipsum dolor sit amet cons adipisicing elit.{" "}
                  </p>
                </div>
              </div>
            </Badge>
          </li>
          <li>
            <Badge
              content="imp"
              containerProps={{
                width: "100%",
              }}
              withBorder
            >
              <div className="bg-blue-gray-400 text-white p-2 w-full rounded">
                <div className="flex  justify-between mb-1">
                  <h1 className="text-md font-semibold text-white">
                    Notice Heading
                  </h1>
                </div>
                <div>
                  <p className="text-xs">
                    Lorem, ipsum dolor sit amet cons adipisicing elit.{" "}
                  </p>
                </div>
              </div>
            </Badge>
          </li>
          <li>
            <Badge
              content="imp"
              color="green"
              containerProps={{
                width: "100%",
              }}
              withBorder
            >
              <div className="bg-blue-gray-400 text-white p-2 w-full rounded">
                <div className="flex  justify-between mb-1">
                  <h1 className="text-md font-semibold text-white">
                    Notice Heading
                  </h1>
                </div>
                <div>
                  <p className="text-xs">
                    Lorem, ipsum dolor sit amet cons adipisicing elit.{" "}
                  </p>
                </div>
              </div>
            </Badge>
          </li>
          <li>
            <Badge
            color="blue"
              content="imp"
              containerProps={{
                width: "100%",
              }}
              withBorder
            >
              <div className="bg-blue-gray-400 text-white p-2 w-full rounded">
                <div className="flex  justify-between mb-1">
                  <h1 className="text-md font-semibold text-white">
                    Notice Heading
                  </h1>
                </div>
                <div>
                  <p className="text-xs">
                    Lorem, ipsum dolor sit amet cons adipisicing elit.{" "}
                  </p>
                </div>
              </div>
            </Badge>
          </li>
          
        </ul>
        <div className="text-right"></div>
      </div>
    </div>
  );
}

export default Top_notices;
