import React, { useState } from 'react';
import { NavigationMenu } from './NavigationMenu';
import { useNavigate } from 'react-router-dom';
import { Avatar, Button, Menu, MenuItem } from '@mui/material';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

const Navigations = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null); // ✅ no TS annotation
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    console.log("Logout");
    // Example: If you use localStorage for JWT, clear it here
    // localStorage.removeItem("token");
    // navigate("/login");
  };

  return (
    <div className="h-screen sticky top-0 left-0 flex flex-col justify-between p-4">
      {/* Top Logo + Navigation */}
      <div>
        <div className="py-0 px-3">
          <img
            src="https://img.freepik.com/premium-vector/cc-logo_590037-248.jpg?w=2000"
            alt="Campus Connect Logo"
            className="w-20 h-20 object-contain"
          />
        </div>
        <div className="space-y-6">
          {NavigationMenu.map((item) => (
            <div
              key={item.title}
              className="cursor-pointer flex space-x-3 items-center"
              onClick={() =>
                item.title === 'Profile'
                  ? navigate(`/profile/${3}`)
                  : navigate(item.path)
              }
            >
              {item.icon}
              <p className="text-xl">{item.title}</p>
            </div>
          ))}
        </div>

        <div className="py-10">
          <Button
            sx={{
              width: '100%',
              borderRadius: '29px',
              py: '15px',
              bgcolor: '#1e88e5',
              color: 'white',
            }}
            variant="contained"
          >
            Post
          </Button>
        </div>
      </div>

      {/* Bottom User Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Avatar
            alt="username"
            src="https://thumbs.dreamstime.com/b/businessman-vector-icon-avatar-sign-man-business-suit-male-face-flat-design-man-avatars-profile-concept-concept-boss-85517342.jpg"
          />
          <div className="flex flex-col">
            <span className="font-medium">Username</span>
            <span className="opacity-70">@userhandle</span>
          </div>
        </div>

        <Button
          id="basic-button"
          aria-controls={open ? 'basic-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
          onClick={handleClick}
        >
          <MoreHorizIcon />
        </Button>

        <Menu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            'aria-labelledby': 'basic-button',
          }}
        >
          <MenuItem onClick={handleLogout}>Logout</MenuItem>
        </Menu>
      </div>
    </div>
  );
};

export default Navigations;
