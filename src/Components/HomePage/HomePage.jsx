import { Grid } from '@mui/material'
import React from 'react'
import Navigations from '../Navigation/Navigations'
import HomeSection from '../HomeSection/HomeSection'
import RightPart from '../RightPart/RightPart'
import Profile from '../Profile/Profile'
import { Route, Routes } from 'react-router-dom'
import TweetDetails from '../TweetDetails/TweetDetails'

const HomePage = () => {
  return (
    <Grid
      container
      className="px-5" // 🔹 removed lg:px-36 to avoid big margins
      spacing={3}
      wrap="nowrap"
      style={{ alignItems: 'flex-start' }}
    >
      {/* Left Sidebar */}
      <Grid
        item
        xs={12}
        lg={2}
        className="hidden lg:block sticky top-0 h-screen overflow-hidden"
      >
        <Navigations />
      </Grid>

      {/* Middle / Main Content */}
      <Grid item xs={12} lg={7} className="relative h-screen overflow-y-auto">
        <Routes>
           <Route path="/" element = {<HomeSection/>}/>
          <Route path="/home" element = {<HomeSection/>}/>
          <Route path="/profile/:id" element = {<Profile/>}/>
          <Route path="/tweet/:id" element = {<TweetDetails/>}/>
        </Routes>
      </Grid>

      {/* Right Sidebar */}
      {/* Right Sidebar */}
      <Grid
        item
        xs={12}
        lg={3}
        className="hidden lg:block sticky top-0 h-screen overflow-hidden"
        style={{ marginLeft: "auto" }} // push to right edge
      >
        <RightPart />
      </Grid>

    </Grid>
  )
}

export default HomePage
