import React from 'react'
import { Button } from '@mui/material'
import { ArrowLeft, ArrowRight, Public, Book, Person } from '@mui/icons-material'
import style from './Header.module.css'
import img from './logo.png.webp'
const Header = () => {
  return (
    <div className={style.Headercontent}>
        <div className={style.Header}> 
            <div className={style.logo}>
                <img src={img} alt="logo"/>
                <h2>Courses</h2>
            </div>
            <div className={style.list}>
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact</li>
                    <li>News</li>
                    <li>Element</li>
                </ul>
            </div>
            <div className={style.button}>
                <Button className={style.login} variant="contained">Login</Button>
            </div>   
        </div>
        <div className={style.space}>
        </div>
        <h1 style={{color:"whitesmoke",fontSize:"80px"}}>Gain Your <span>Knowledge</span> Today</h1>
        <div className={style.centerHeader}>
            <div className={style.previous}>
                <Button variant="outlined" startIcon={<ArrowLeft />}>
                    PREV
                </Button>
            </div>
            
            <div className={style.carddata}>
                <div className={style.card}>
                    <Public className={style.custom_icon} />
                    <h2>Online Courses</h2>
                    <p>View More</p>
                </div>
                <div className={style.card}>
                    <Book className={style.custom_icon} />
                    <h2>Our Library</h2>
                    <p>View More</p>
                </div>
                <div className={style.card}>
                    <Person className={style.custom_icon} />
                    <h2>Our Teacher</h2>
                    <p>View More</p>
                </div>
            </div>
            <div className={style.next}>
                <Button variant="outlined" endIcon={<ArrowRight />}>
                    NEXT
                </Button>
            </div>
        </div>
     </div>
  )
}

export default Header
