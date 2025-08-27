import React, { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Prayer from './Prayer';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import {  OutlinedInput } from '@mui/material';
import axios from 'axios';
import moment from "moment";
import "moment/dist/locale/ar-dz";

moment.locale("ar-dz");

export default function MainContent() {
  const [nextPrayerIndex,setNextPrayerIndex]=useState(0);
  const [today,setToday]=useState("");
  const [city,setCity]=useState ("Algiers")
  const [timings,setTimings]=useState({
    Fajr:"04:10",
    Dhuhr:"11:50", // Fixed typo: was Dhuhur
    Asr:"15:18",
    Maghrib:"18:03",
    Isha:"19:03"
  })
  const [remainTime , setRemainTime]=useState("");

  const PrayersArray = [
    { key: "Fajr", displayName: "الفجر" },
    { key: "Dhuhr", displayName: "الظهر" },
    { key: "Asr", displayName: "العصر" },
    { key: "Maghrib", displayName: "المغرب" },
    { key: "Isha", displayName: "العشاء" }
  ];

  const getTimings = async ()=>{
    console.log("helleo  before fetch");
    const response = await axios.get(`https://api.aladhan.com/v1/timingsByCity?country=DZA&city=${city}`);
    setTimings(response.data.data.timings);
    console.log("helleo  after fetch");
  }

  useEffect(()=>{
    getTimings();
  },[city])

  useEffect(()=>{
    setupCounterdownTimer();
    let interval = setInterval(()=>{
      setupCounterdownTimer();
    },1000)
    setToday(moment().format('MMMM Do YYYY | HH:mm '));
    return ()=>{
      clearInterval(interval);
    }
  },[timings],[]) 

  const setupCounterdownTimer = ()=>{
    const momentNow = moment();
    let prayerIndex = 0;
    
    
    const fajrTime = moment(timings.Fajr, "HH:mm");
    const dhuhrTime = moment(timings.Dhuhr, "HH:mm"); 
    const asrTime = moment(timings.Asr, "HH:mm");
    const maghribTime = moment(timings.Maghrib, "HH:mm");
    const ishaTime = moment(timings.Isha, "HH:mm");
    
    if (momentNow.isBefore(fajrTime)) {
      
      prayerIndex = 0;
    } else if (momentNow.isBefore(dhuhrTime)) {
      
      prayerIndex = 1;
    } else if (momentNow.isBefore(asrTime)) {
      
      prayerIndex = 2;
    } else if (momentNow.isBefore(maghribTime)) {
      
      prayerIndex = 3;
    } else if (momentNow.isBefore(ishaTime)) {
     
      prayerIndex = 4;
    } else {
      
      prayerIndex = 0;
    }
    
    setNextPrayerIndex(prayerIndex);
    const nextPrayerObject = PrayersArray[prayerIndex]
    const nextPrayerTime = timings[(nextPrayerObject).key];
    
    const remainingTime = moment(nextPrayerTime, "HH,mm").diff(momentNow);
    const durationRemainingTime=moment.duration(remainingTime);
    setRemainTime(`${durationRemainingTime.seconds()} : ${durationRemainingTime.minutes()} : ${durationRemainingTime.hours()}   ` )
    
  }

  const handleCityChange=(event)=>{
    setCity(event.target.value);
  }

  return (
    <div>
        <Grid  container spacing={2} >
            <Grid size={6}>
                <div>
                    <h2>{today}</h2>
                    <h1> {city=="Algiers"?"الجزائر":city=="Oran"?"وهران":"قسنطينة"}</h1>
                </div>
            </Grid>
            <Grid size={6}>
                <div>
                    <h2 >متبقي حتى صلاة {PrayersArray[nextPrayerIndex].displayName}</h2>
                    <h1>{remainTime}</h1>
                </div>
            </Grid>
        </Grid>
        <Divider style={{borderColor:"white",opacity:"0.1"}} />
        <div style={{marginTop:"50px",display:"grid",gridTemplateColumns:"repeat(5,1fr)"}}  >
            <Prayer name={"الفجر"} time={timings.Fajr} image={"/images/fajr.png"} />
            <Prayer name={"الظهر"} time={timings.Dhuhr} image={"/images/dhuhr.png"} />
            <Prayer name={"العصر"} time={timings.Asr} image={"/images/asr.png"} />
            <Prayer name={"المغرب"} time={timings.Maghrib} image={"/images/maghrib.png"} />
            <Prayer name={"العشاء"} time={timings.Isha} image={"/images/aisha.png"} />
        </div>
        <div style={{width:"25%",margin:" 30px auto"}} >
            <FormControl fullWidth >
                <InputLabel id="demo-simple-select-label" ><span style={{color:"white"}}>المدينة</span></InputLabel>
                <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={city}
                label="المدينة"
                style={{color:"white"}}
                onChange={handleCityChange}
                >
                <MenuItem value={"Algiers"}>الجزائر</MenuItem>
                <MenuItem value={"Oran"}>وهران</MenuItem>
                <MenuItem value={"Constantine"}>قسنطينة</MenuItem>
                </Select>
            </FormControl>
        </div>
    </div>
  )
}