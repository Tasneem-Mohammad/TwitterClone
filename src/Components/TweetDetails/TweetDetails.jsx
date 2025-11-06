import React from "react";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import { useNavigate } from "react-router-dom";
import TweetCard from "../HomeSection/TweetCard";
import { Divider } from "@mui/material";

const TweetDetails = () => {
  const navigate = useNavigate();
  const handleback = () => navigate(-1);

  return (
    <React.Fragment>
      <section className="bg-white z-50 flex items-center top-0 bg-opacity-95">
          <KeyboardArrowLeftIcon
            className="cursor-pointer"
            onClick={handleback}
          />
          <h1 className="py-5 text-xl font-bold opacity-90 ml-5 ">
            Tweet
          </h1>
       </section>
       <section>
        <TweetCard/>
        <Divider sx = {{margin : "2rem 0rem"}}/>
       </section>
       {[1,1,1,1].map((item, index) => (
    <TweetCard key={index} />
  ))}
       <section>

       </section>
    </React.Fragment>
  );
};

export default TweetDetails;
