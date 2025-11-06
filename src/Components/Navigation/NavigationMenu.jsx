import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import MessageIcon from '@mui/icons-material/Message';
import ListAltIcon from '@mui/icons-material/ListAlt';
import GroupsIcon from '@mui/icons-material/Groups';
import VerifiedIcon from '@mui/icons-material/Verified';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import PendingIcon from '@mui/icons-material/Pending';

export const NavigationMenu = [
    {
        title: "Home",
        icon : <HomeFilledIcon/>,
        path : "/home"
    },
    {
        title: "Explore",
        icon : <SearchIcon/>,
        path : "/explore"
    }, 
    {
        title: "Notifications",
        icon : <NotificationsIcon/>,
        path : "/notifications" 
    },
    {
        title: "Messages",
        icon : <MessageIcon/>,
        path : "/messages"
    },
    {
        title: "Lists",
        icon : <ListAltIcon/>,
        path : "/lists"
    },
    {
        title: "Communities",
        icon : <GroupsIcon/>,
        path : "/communities"
    },
    {
        title: "Verified",
        icon : <VerifiedIcon/>,
        path : "/verified"
    },
    {
        title: "Profile",
        icon : <AccountCircleIcon/>,
        path : "/profile"
    },
    {
        title: "More",
        icon : <PendingIcon/>,
        path : "/more"
    }
]