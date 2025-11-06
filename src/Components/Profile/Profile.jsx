import React, { use  , useState} from 'react'
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import { useNavigate } from 'react-router-dom';
import { Avatar, Button } from '@mui/material';
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import LocationPinIcon from '@mui/icons-material/LocationPin';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import TweetCard from '../HomeSection/TweetCard';
import ProfileModel from './ProfileModel';

const Profile = () => {

    const [value, setValue] = React.useState("1");
    const navigate = useNavigate();
    const handleback = () => navigate(-1);


    
    const [OpenProfileModel , setOpenProfileModel] = useState(false);
    const handleOpenProfileModel = () => setOpenProfileModel(true);
    const handleClose = () => setOpenProfileModel(false);

    const handleTabChange = (event, newValue) => {
      setValue(newValue);

      if(newValue === "4"){
        console.log("Liked Tweets");
      }else if(newValue === "1"){
        console.log("User Tweets");
      }

    };

   
    const handleFollowUser = () => {
      console.log("Follow User");
    }
  return (
    <div>
        <section className= {`bg-white z-50 flex items-center sticky top-0 bg-opacity-95`}>
            <KeyboardArrowLeftIcon className='cursor-pointer' onClick = {handleback}/>
            <h1 className='py-5 text-xl font-bold opacity-90 ml-5 '>Profile</h1>
        </section>
        <section>
          <img className='w-150 h-[15rem] object-cover' src="https://tse3.mm.bing.net/th/id/OIP.cQf5uBb0-g5KL3cUkjOZUwHaEo?rs=1&pid=ImgDetMain&o=7&rm=3" alt="Profile" />
        </section>

        <section className='pl-6'>
          <div className='flex justify-between items-start mt-5 h-[5rem]'>
            <Avatar 
            className='tranform -translate-y-24'
            alt = "Tasneem Mohammad" 
            src= 'https://thumbs.dreamstime.com/b/businessman-vector-icon-avatar-sign-man-business-suit-male-face-flat-design-man-avatars-profile-concept-concept-boss-85517342.jpg'
            sx={{ width: "10rem", height: "10rem" , border:"4px solid white"}}/>
            {
              true?  <Button 
                        onClick = {handleOpenProfileModel}
                        className='rounded-full' variant='contained' 
                        sx ={{borderRadius:"20px"}} > Edit Profile
                        </Button> :
                      < Button
                        onClick = {handleFollowUser}
                        className='rounded-full' variant='contained' 
                        sx ={{borderRadius:"20px"}} > 
                        {
                          true? "Follow" :"Unfollow"
                        }
                        </Button>

            }
          </div>

          <div>
            <div className='flex items-center'>
              <h1 className='font-bold text-lg'> Tasneem Mohammad</h1>
              {
                true && <VerifiedUserIcon className="text-blue-500 w-4 h-4 ml-1" />
              }

            </div>
            <h1 className='text-gray-500'>@TasMohammad</h1>
          </div>

          <div className='mt-2 space-y-3'>
            <p> I am a fullStack Developer(Hopefully) T-T</p>
            <div className='flex items-center text-gray-500'>
              <BusinessCenterIcon/>
              <p className='ml-2'>Education</p>
            </div>

            <div className='flex items-center text-gray-500'>
              <LocationPinIcon/>
              <p className='ml-2'>India</p>
            </div>

            <div className='flex items-center text-gray-500'>
              <CalendarMonthIcon/>
              <p className='ml-2'>Joined in 2020</p>
            </div>

            <div className='flex items-center space-x-5'>
              <div className='flex items-center space-x-1 font-semibold'>
                <span> 455 </span>
                <span className='text-gray-500'> Followers </span>
              </div>


              <div className='flex items-center space-x-1 font-semibold'>
                <span> 233 </span>
                <span className='text-gray-500'> Following </span>
              </div>

            </div>
          </div>
        </section>


        <section className='my-5'>
          <Box sx={{ width: '100%', typography: 'body1' }}>
      <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleTabChange} aria-label="lab API tabs example">
            <Tab label="Tweets" value="1" />
            <Tab label="Replies" value="2" />
            <Tab label="Media" value="3" />
            <Tab label="Likes" value="4" />
          </TabList>
        </Box>
        <TabPanel value="1">
         
         {[1,1,1,1].map((item, index) => (
          <TweetCard key={index} />
         ))}

        </TabPanel>
        <TabPanel value="2">User Replies</TabPanel>
        <TabPanel value="3">User Media</TabPanel>
        <TabPanel value="4">User Likes</TabPanel>
      </TabContext>
    </Box>
        </section>


        <section>
          <ProfileModel handleClose={handleClose}
           open={OpenProfileModel}/>
        </section>
    </div>
  )
}

export default Profile;
