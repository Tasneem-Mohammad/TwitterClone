import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import { Button } from "@mui/material";

const RightPart = () => {
  const handleChangeTheme = () => {
    console.log("change theme");
  };

  return (
    <div className="py-5 sticky top-0 space-y-5">
      {/* Search bar */}
      <div className="relative flex items-center">
        <input
          type="text"
          className="py-2 pl-10 pr-3 w-full rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          placeholder="Search"
        />
        <SearchIcon className="absolute left-3 text-gray-500" />
        <Brightness4Icon
          className="ml-3 cursor-pointer"
          onClick={handleChangeTheme}
        />
      </div>

      {/* Get Verified Section */}
      <section>
        <h1 className="text-xl font-bold">Get Verified</h1>
        <h2 className="font-semibold my-2 text-gray-700">
          Subscribe to unlock new features
        </h2>
        <Button
          variant="contained"
          sx={{ paddingY: "10px", paddingX: "20px", borderRadius: "25px" }}
        >
          Get Verified
        </Button>
      </section>

      {/* Most Engaged Section */}
      <section className="mt-5 space-y-2">
        <h1 className="font-bold">Most Engaged</h1>
        <p className="text-sm text-gray-600">How to get a job</p>
      </section>
    </div>
  );
};

export default RightPart;
