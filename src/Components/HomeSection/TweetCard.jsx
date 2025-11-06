import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, Button, Menu, MenuItem } from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite"; // Filled heart
import RepeatIcon from "@mui/icons-material/Repeat";
import RepeatOnIcon from "@mui/icons-material/RepeatOn"; // Filled retweet
import FileUploadIcon from "@mui/icons-material/FileUpload";
import BarChartIcon from "@mui/icons-material/BarChart";
import ReplyModel from "./ReplyModel";

const TweetCard = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [liked, setLiked] = useState(false);
  const [retweeted, setRetweeted] = useState(false);
  const open = Boolean(anchorEl);

  const toggleLike = () => setLiked(!liked);
  const toggleRetweet = () => setRetweeted(!retweeted);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleDelete = () => {
    console.log("Delete tweet");
    handleClose();
  };

  const handleOpenReplyModel = () => {
    console.log("Open reply model");
  };

  return (
    <React.Fragment>
    <div className="p-3 border-b border-gray-200 hover:bg-gray-50 transition">
      <div className="flex space-x-5">
        <Avatar
          onClick={() => navigate(`/profile/${3}`)}
          className="cursor-pointer"
          alt="username"
          src="https://cdn.pixabay.com/photo/2024/02/28/07/42/european-shorthair-8601492_1280.jpg"
        />

        <div className="w-full">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2 cursor-pointer">
              <span className="font-semibold">Tasneem Mohammad</span>
              <span className="text-gray-500 text-sm">@TasMohammad · 2m</span>
              <VerifiedUserIcon className="text-blue-500 w-4 h-4" />
            </div>

            <Button
              id="basic-button"
              aria-controls={open ? "basic-menu" : undefined}
              aria-haspopup="true"
              aria-expanded={open ? "true" : undefined}
              onClick={handleClick}
            >
              <MoreHorizIcon />
            </Button>

            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{ "aria-labelledby": "basic-button" }}
            >
              <MenuItem onClick={handleDelete}>Delete</MenuItem>
              <MenuItem onClick={handleDelete}>Edit</MenuItem>
            </Menu>
          </div>

          <div className="mt-2 cursor-pointer"
          onClick = {()=> navigate(`/tweet/${3}`)}
          >
            <p className="mb-2">My fullstack project</p>
            <img
              className="w-[28rem] border border-gray-300 rounded-lg"
              src="https://cdn.pixabay.com/photo/2024/02/28/07/42/european-shorthair-8601492_1280.jpg"
              alt=""
            />
          </div>

          <div className="py-5 flex flex-wrap justify-between items-center text-gray-600">
            {/* Reply */}
            <div
              className="flex items-center space-x-3 cursor-pointer hover:text-blue-500"
              onClick={handleOpenReplyModel}
            >
              <ChatBubbleOutlineIcon className="w-5 h-5" />
              <p> 10</p>
            </div>

            {/* Like */}
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={toggleLike}
            >
              {liked ? (
                <FavoriteIcon className="w-5 h-5 text-pink-500" />
              ) : (
                <FavoriteBorderIcon className="w-5 h-5 hover:text-pink-500" />
              )}

              <p> 20</p>
            </div>

            {/* Retweet */}
            <div
              className={`flex items-center space-x-3 cursor-pointer ${
                retweeted ? "text-green-500" : "text-gray-600"
              }`}
              onClick={toggleRetweet}
            >
              <RepeatIcon className="w-5 h-5" />
              <p> 5</p>
            </div>


            {/* Analytics */}
            <div className="flex items-center space-x-3 cursor-pointer hover:text-yellow-500">
              <BarChartIcon className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      <section>
        <ReplyModel/>

      </section>
    </div>
     </React.Fragment>
  );
};

export default TweetCard;
