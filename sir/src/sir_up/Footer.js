import React from "react";
import style from "./Footer.module.css";
import { TextField, Button, Avatar } from "@mui/material";
import { Twitter, Instagram, Facebook, LinkedIn, Pinterest, LocationOn, Phone, Email } from "@mui/icons-material";
import Logo from './logo.png.webp'
const Footer = () => {
  return (
    <div className={style.footer_container}>
      <div className={style.newsletter_section}>
        <h2>Subscribe to New Journey</h2>
        <div className={style.newsletter_input}>
          <TextField type="email" placeholder="Email Address" variant="outlined" size="small" />
          <Button variant="contained">Subscribe</Button>
        </div>
      </div>


      <div className={style.footer_content}>
        <div className={style.footer_logo}>
          <h2>
            <Avatar style={{display:"inline",padding:'10px'}} src={Logo} alt="Logo"/>
            COURSES</h2>
          <p>
          Our online learning platform is the best way to master any course. 
          With expert instructors we make learning easy and effective. 
          Experience the convenience of online education with tools that keep you motivated and on track. 
          Learn with us and unlock your full potential!
          </p>
        </div>

        <div className={style.footer_menu}>
          <h3>Menu</h3>
          <ul>
            <li>Home</li>
            <li>About Us</li>
            <li>Courses</li>
            <li>News</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className={style.footer_useful_links}>
          <h3>Useful Links</h3>
          <ul>
            <li>Testimonials</li>
            <li>FAQ</li>
            <li>Community</li>
            <li>Campus Pictures</li>
            <li>Tuitions</li>
          </ul>
        </div>


        <div className={style.footer_contact}>
          <h3>Contact</h3>
          <ul>
            <li><LocationOn className={style.Icons}/>Palestine</li>
            <li><Phone className={style.Icons}/>91234567890</li>
            <li><Email className={style.Icons}/> hello@company.com</li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className={style.footer_bottom}>
        <p> Copyright ©2025 All rights reserved to me </p>
        <div className={style.social_icons}>
          <a href="#!"><Twitter className={style.Icons}/></a>
          <a href="#!"><Instagram className={style.Icons}/></a>
          <a href="#!"><Facebook className={style.Icons}/></a>
          <a href="#!"><LinkedIn className={style.Icons}/></a>
          <a href="#!"><Pinterest className={style.Icons}/></a>
        </div>
      </div>
    </div>
  );
};

export default Footer;
