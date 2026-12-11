import React, { useEffect, useMemo, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import "./styles.css";
import "./theme-green.css";

const products = [
  {
    id:"pro-200", name:"Pro-200", category:"Treadmills", price:449, rating:4.8, reviews:86, maxWeight:85, weightTier:"premium",
    meta:"High Grade Motor | Foldable | Home & Gym", image:"/assets/pro-200.png",
    description:"Pro-200 treadmill with a high-grade 2.0HP continuous motor, 4.0HP peak power and a comfortable diamond-pattern running belt.",
    details:[
      "Motor: High Grade 2.0HP Continuous & 4.0HP PEAK, with RoHS Certified.",
      "Max User Weight: 85 Kg.",
      "Incline: Manual with 3 levels.",
      "Speed: 0.8-14.8 Km/hr.",
      "Running Surface: 420mm x 1150mm.",
      "Display: Big blue LCD, Time, Speed, Distance, Calories and Pulse.",
      "Music: MP3 with USB and High-Quality Inbuilt Speakers.",
      "Running Belt: Comfortable diamond pattern with top quality.",
      "Foldable With Easy Moving Wheels.",
      "1 Year Warranty + 1 Free Full-Service.",
      "Free Toolkit And Silicon Oil.",
      "4 High-Quality Speakers.",
      "360-Degree Stereo Hifi Sound.",
      "We Supply A Voltage Stabilizer Along With A Treadmill."
    ]
  },
  {
    id:"t-20cz-pro-600", name:"Model: T-20CZ / Pro 600", category:"Treadmills", price:749, rating:4.8, reviews:92, maxWeight:140, weightTier:"gold",
    meta:"3.5HP Motor | Auto Incline | Foldable", image:"/assets/t-20cz-pro-600.png",
    description:"T-20CZ / Pro 600 treadmill with a 3.5 HP continuous duty motor, auto incline, shock-absorbing springs and a large LCD control panel.",
    details:[
      "Motor: 3.5 Hp Continuous Duty Motor, 7.0 Hp Peak Dc.",
      "Max. User Wt: 140 Kg.",
      "Power Incline: 1~15%.",
      "Speed: 1.0-20.0 Km /hr.",
      "Running Area: 19.2 X 56.0 Inch.",
      "Console: 5 Inches Lcd Screen With Blue Back Lit.",
      "Display: Speed, Distance, Time, Calories and Pulse.",
      "Inclination: 0-15% Auto Incline.",
      "08 Shock Absorbing Springs Cushions.",
      "Foldable / Movable.",
      "Double Layer Running Board.",
      "Exquisite Smooth Glossy Control Panel With 1 Large LCD Display Speed, Distance, Time, Calorie, Pulse, Incline, Clock And Body Fat With Inbuilt Mp3 Speakers.",
      "Usb, Sd Card & Aux Input."
    ]
  },
  {
    id:"pro-600a", name:"Model: Pro 600A", category:"Treadmills", price:799, rating:4.9, reviews:88, maxWeight:140, weightTier:"gold",
    meta:"4HP Peak AC Motor | 2 Hours Continuous Usage | Auto Incline", image:"/assets/pro-600a.png",
    description:"Pro 600A treadmill with a 4 HP peak AC heavy-duty motor, up to 2 hours continuous usage, auto incline and multiple console features.",
    details:[
      "Don't limit continuous usage to 30 mins (2 hours continuous usage).",
      "Motor: 4 HP Peak AC Heavy Duty Motor (does not have a usage limit of 30-40 minutes).",
      "Max. User Wt: 140 Kg.",
      "Power Incline: 1~15%.",
      "Speed: 1.0-20.0 Km /hr.",
      "Running Area: 19.2 X 56.0 Inch.",
      "Console: 5 Inches Lcd Screen With Blue Back Lit.",
      "Display: Speed, Distance, Time, Calories and Pulse.",
      "Inclination: 0-15% Auto Incline.",
      "08 Shock Absorbing Springs Cushions.",
      "Foldable / Movable.",
      "Double Layer Running Board.",
      "Exquisite Smooth Glossy Control Panel With 1 Large LCD Display Speed, Distance, Time, Calorie, Pulse, Incline, Clock And Body Fat With Inbuilt Mp3 Speakers.",
      "Usb, Sd Card & Aux Input."
    ]
  },
  {
    id:"t-15cz-pro-400", name:"Model: T-15CZ / Pro 400", category:"Treadmills", price:599, rating:4.8, reviews:0, maxWeight:120, weightTier:"premium",
    meta:"3.00HP Continuous Motor | Auto Incline 0-15% | Foldable", image:"/assets/t-15cz-pro-400.png",
    description:"T-15CZ / Pro 400 treadmill with a 3.00 HP continuous motor, 6.0 HP peak power, auto incline, shock absorbing springs and multimedia features.",
    details:[
      "Motor: 3.00 HP Continuous & 6.0HP PEAK.",
      "Max. User Wt: 120 Kg.",
      "Incline: Auto Incline 0-15%.",
      "Speed: 0.8-16 Km/Hr.",
      "Running Area: 18.5 x 51 inches.",
      "Display: Time, Speed, Distance, Calories, Pulse and Incline.",
      "8 Point Support On Shock Absorbing Springs.",
      "2 Main Shock Absorbing Springs.",
      "Foldable And Moveable.",
      "USB And Audio Input Aux Lead.",
      "Good Shock Reduction Function.",
      "4 High Quality Speakers.",
      "360 Degree Stereo Hifi Sound.",
      "We Supply Voltage Stabilizer Along With Treadmill."
    ]
  },
  {
    id:"pro-500", name:"Model: Pro500", category:"Treadmills", price:649, rating:4.8, reviews:0, maxWeight:120, weightTier:"premium",
    meta:"4HP Motor | Auto Incline 0-15% | USB, MP3 & Bluetooth", image:"/assets/pro-500.png",
    description:"Pro500 treadmill with a 4 HP high-insulation motor, auto power incline, LCD display console and USB, MP3 and Bluetooth features.",
    details:[
      "Motor: 4 HP High insulation.",
      "Max. User Wt: 120 Kg.",
      "Power Incline: 0-15% Auto.",
      "Speed: 0.8-16 KM/Hr.",
      "Running Area: 450 x 1260mm.",
      "12 Programs, 3 Modes, USB, MP3, Inbuilt Bluetooth app.",
      "Features: DC 2HP Continuous Power, 4HP Peak Power.",
      "5 Inches LCD Display Console With Time, Speed, Distance Calculation, Pulse, Fat Measure.",
      "Included Components: 1 Treadmill, Toolkit, User Manual And Warranty Card."
    ]
  },
  {
    id:"t-12", name:"Model: T-12", category:"Treadmills", price:399, price3Month:1197, price6Month:2394, rating:4.7, reviews:0, maxWeight:75, treadmillTier:"premium",
    meta:"2HP Continuous Motor | Manual Incline | 75 Kg Max",
    image:"/assets/t-12.png",
    description:"T-12 treadmill with a 2.0 HP continuous motor, manual incline, compact running deck and LCD workout display.",
    details:[
      "Motor: 2.0 HP Continuous, 4.0 HP Peak.",
      "Max User Weight: 75 Kg.",
      "Incline: Manual.",
      "Speed: 0.8-12 Km/hr.",
      "Running Surface: 42 x 120 cm.",
      "Display: Time, Speed, Distance, Calories and Pulse.",
      "15 Programs for varied workouts.",
      "Compact design suitable for home use."
    ]
  },
  {
    id:"t-13", name:"Model: T-13", category:"Treadmills", price:449, price3Month:1347, price6Month:2694, rating:4.7, reviews:0, maxWeight:100, treadmillTier:"premium",
    meta:"2.5HP Continuous Motor | Manual Incline | 100 Kg Max",
    image:"/assets/t-13.png",
    description:"T-13 treadmill with 2.5 HP continuous power, manual incline, 16 km/h speed and an LCD workout display.",
    details:[
      "Motor: 2.5 HP Continuous, 5.0 HP Peak.",
      "Max User Weight: 100 Kg.",
      "Incline: Manual.",
      "Speed: 1-16 Km/hr.",
      "Running Surface: 46 x 130 cm.",
      "Display: Time, Speed, Distance, Calories and Pulse.",
      "15 Programs.",
      "Home-friendly treadmill design."
    ]
  },
  {
    id:"t-370", name:"Model: T-370", category:"Treadmills", price:499, price3Month:1497, price6Month:2994, rating:4.8, reviews:0, maxWeight:100, treadmillTier:"premium",
    meta:"3.5HP Continuous Motor | Motorized Incline | 100 Kg Max",
    image:"/assets/t-370.png",
    description:"T-370 treadmill with 3.5 HP continuous motor, motorized 0-15% incline, 16 km/h speed and a feature-rich console.",
    details:[
      "Motor: 3.5 HP Continuous, 6.0 HP Peak.",
      "Max User Weight: 100 Kg.",
      "Incline: Motorized 0-15%.",
      "Speed: 1-16 Km/hr.",
      "Running Surface: 48 x 140 cm.",
      "Display: Time, Speed, Distance, Calories and Pulse.",
      "12 Speed Programs and Body Fat / Fitness functions.",
      "LCD display with workout information."
    ]
  },
  {
    id:"t-1200cb", name:"Model: T-1200CB", category:"Treadmills", price:449, price3Month:1347, price6Month:2694, rating:4.7, reviews:0, maxWeight:100, treadmillTier:"premium",
    meta:"2.5HP Continuous Motor | Manual Incline | 100 Kg Max",
    image:"/assets/t-1200cb.png",
    description:"T-1200CB treadmill with continuous-duty motor, manual incline, compact running deck and LCD display with essential workout metrics.",
    details:[
      "Motor: 2.5 HP Continuous, 4.5 HP Peak.",
      "Max User Weight: 100 Kg.",
      "Incline: Manual.",
      "Speed: Up to 14 Km/hr.",
      "Display: Time, Speed, Distance, Calories and Pulse.",
      "Foldable and practical for home workouts.",
      "Workout information is shown on the console."
    ]
  },
  {
    id:"t-12000cb", name:"Model: T-12000CB", category:"Treadmills", price:399, price3Month:1197, price6Month:2394, rating:4.6, reviews:0, maxWeight:100, treadmillTier:"premium",
    meta:"1.5HP Continuous Motor | Foldable | 100 Kg Max",
    image:"/assets/t-12000cb.png",
    description:"T-12000CB compact treadmill with a 1.5 HP continuous motor, foldable construction and essential workout display features.",
    details:[
      "Motor: 1.5 HP Continuous, 3.0 HP Peak.",
      "Max User Weight: 100 Kg.",
      "Speed: Up to 10 Km/hr.",
      "Foldable design.",
      "LCD workout display.",
      "Time, Speed, Distance, Calories and Pulse information.",
      "Compact option for home workouts."
    ]
  },
  {
    id:"t-15", name:"Model: T-15", category:"Treadmills", price:449, price3Month:1347, price6Month:2694, rating:4.7, reviews:0, maxWeight:100, treadmillTier:"premium",
    meta:"2.5HP Continuous Motor | Manual Incline | 100 Kg Max",
    image:"/assets/t-15.png",
    description:"T-15 treadmill with 2.5 HP continuous power, manual incline, 16 km/h speed and a practical LCD display.",
    details:[
      "Motor: 2.5 HP Continuous, 4.5 HP Peak.",
      "Max User Weight: 100 Kg.",
      "Incline: Manual.",
      "Speed: Up to 16 Km/hr.",
      "Display: Time, Speed, Distance, Calories and Pulse.",
      "Multiple workout programs.",
      "Practical treadmill for regular home training."
    ]
  },
  {
    id:"t-375", name:"Model: T-375", category:"Treadmills", price:499, price3Month:1497, price6Month:2994, rating:4.7, reviews:0, maxWeight:100, treadmillTier:"premium",
    meta:"2.5HP Continuous Motor | Manual Incline | 100 Kg Max",
    image:"/assets/t-375.png",
    description:"T-375 treadmill with 2.5 HP continuous motor, manual incline, LCD display and multiple workout programs.",
    details:[
      "Motor: 2.5 HP Continuous, 5.0 HP Peak.",
      "Max User Weight: 100 Kg.",
      "Incline: Manual.",
      "Speed: Up to 16 Km/hr.",
      "Running Surface: approximately 40 x 120 cm.",
      "Display: Time, Speed, Distance, Calories and Pulse.",
      "12 Speed Programs and Body Fat functions.",
      "Quick access speed keys."
    ]
  },
  {
    id:"t-17", name:"Model: T-17", category:"Treadmills", price:549, price3Month:1647, price6Month:3294, rating:4.8, reviews:0, maxWeight:120, treadmillTier:"gold",
    meta:"2.5HP Continuous Motor | Manual Incline | 120 Kg Max",
    image:"/assets/t-17.png",
    description:"T-17 treadmill with 2.5 HP continuous motor, manual incline, 16 km/h speed and a full LCD workout display.",
    details:[
      "Motor: 2.5 HP Continuous, 5.0 HP Peak.",
      "Max User Weight: 120 Kg.",
      "Incline: Manual.",
      "Speed: Up to 16 Km/hr.",
      "Display: Time, Speed, Distance, Calories and Pulse.",
      "LCD display with workout information.",
      "Multiple workout programs."
    ]
  },
  {
    id:"t-378", name:"Model: T-378", category:"Treadmills", price:599, price3Month:1797, price6Month:3594, rating:4.8, reviews:0, maxWeight:120, treadmillTier:"gold",
    meta:"2.5HP High-Insulation Motor | Manual Incline | 120 Kg Max",
    image:"/assets/t-378.png",
    description:"T-378 treadmill with a high-insulation motor, manual incline, LCD console, multiple programs and enhanced shock support.",
    details:[
      "Motor: 2.5 HP High Insulation Motor.",
      "Max User Weight: 120 Kg.",
      "Incline: Manual.",
      "Speed: Up to 16 Km/hr.",
      "Running Surface: 50 x 130 cm.",
      "Display: Time, Speed, Distance, Calories, Pulse and Incline.",
      "12 speed programs and body fat functions.",
      "Enhanced shock-absorbing running support."
    ]
  },
  {
    id:"t-14", name:"Model: T-14", category:"Treadmills", price:549, price3Month:1647, price6Month:3294, rating:4.8, reviews:0, maxWeight:130, treadmillTier:"gold",
    meta:"3HP Continuous Motor | Manual Incline | 130 Kg Max",
    image:"/assets/t-14.png",
    description:"T-14 treadmill with 3 HP continuous power, manual incline, LCD display and multiple preset workout programs.",
    details:[
      "Motor: 3.0 HP Continuous.",
      "Max User Weight: 130 Kg.",
      "Incline: Manual.",
      "Speed: Up to 16 Km/hr.",
      "Display: Time, Speed, Distance, Calories and Pulse.",
      "25 preset programs.",
      "Practical treadmill for regular home and gym workouts."
    ]
  },
  {
    id:"t-590", name:"Model: T-590", category:"Treadmills", price:599, price3Month:1797, price6Month:3594, rating:4.8, reviews:0, maxWeight:130, treadmillTier:"gold",
    meta:"3HP Continuous Motor | Auto Incline | 130 Kg Max",
    image:"/assets/t-590.png",
    description:"T-590 treadmill with auto incline, 15 km/h speed, large LCD console, multiple programs and shock-absorbing support.",
    details:[
      "Motor: 3.0 HP Continuous.",
      "Max User Weight: 130 Kg.",
      "Incline: Auto Incline 0-15%.",
      "Speed: 1-15 Km/hr.",
      "Large LCD display with time, speed, distance, calories and pulse.",
      "15 preset programs, 9 user and manual modes.",
      "Large shock-absorbing support system.",
      "Body fat function and quick speed controls."
    ]
  },
  {
    id:"t-640", name:"Model: T-640", category:"Treadmills", price:699, price3Month:2097, price6Month:4194, rating:4.9, reviews:0, maxWeight:140, treadmillTier:"elite",
    meta:"4HP Continuous Motor | Power Incline | 140 Kg Max",
    image:"/assets/t-640.png",
    description:"T-640 heavy-duty treadmill with a powerful motor, power incline, large running deck and advanced workout programs.",
    details:[
      "Powerful treadmill motor with heavy-duty construction.",
      "Max User Weight: 140 Kg.",
      "Power Incline: 1-17%.",
      "Speed: Up to 20 Km/hr.",
      "Large running surface.",
      "Display: Time, Speed, Distance, Calories and Pulse.",
      "Multiple preset programs and manual mode.",
      "Quick access speed controls."
    ]
  },
  {
    id:"elite-t-855ac", name:"Model: Elite T-855AC", category:"Treadmills", price:799, price3Month:2397, price6Month:4794, rating:4.9, reviews:0, maxWeight:140, treadmillTier:"elite",
    meta:"4.5HP High-Grade AC Motor | Long-Use Design | 140 Kg Max",
    image:"/assets/elite-t-855ac.png",
    description:"Elite T-855AC heavy-duty treadmill designed for extended continuous usage, with a high-grade AC motor and advanced training programs.",
    details:[
      "High-grade AC motor designed for extended continuous usage.",
      "Max User Weight: 140 Kg.",
      "Speed: Up to 20 Km/hr.",
      "Large running deck.",
      "12 preset programs and user/manual modes.",
      "Body Fat function.",
      "Multiple display and workout controls.",
      "Heavy-duty design for demanding training sessions."
    ]
  },
  {
    id:"ct-5600", name:"Model: CT-5600", category:"Cross Trainers", price:399, rating:4.8, reviews:0,
    meta:"Deluxe Magnetic Elliptical Bike | 8 Level Manual Tension", image:"/assets/ct-5600.png",
    description:"Deluxe magnetic elliptical bike with 8 level manual tension control, step-through frame, practical design and an integrated computer display.",
    details:[
      "Deluxe Magnetic Elliptical Bike.",
      "8 Level Manual Tension Control.",
      "Step Through Frame For Easy Access.",
      "Stylish And Practical Folding Design.",
      "Computer Display Time, Distance, Speed, Calorie And Pulse Along With 4 Integrated Riding Games.",
      "Handle Bar Design Offer Superb Ergonomics And Versatile Options.",
      "Ultimate Cross Trainer Frame For The Most Demanding User.",
      "Top Quality Components Ensure Perfect Training Ergonomic.",
      "Long Stride And 10 Kg Of Rotating Mass Ensures Smooth And Dynamic Movement."
    ]
  },
  {
    id:"ct-01", name:"Model: CT-01", category:"Cross Trainers", price:399, rating:4.8, reviews:0,
    meta:"Deluxe Magnetic Elliptical Bike | 8 Level Manual Tension", image:"/assets/ct-01.png",
    description:"Deluxe magnetic elliptical bike with 8 level manual tension control, step-through frame, practical design and an integrated computer display.",
    details:[
      "Deluxe Magnetic Elliptical Bike.",
      "8 Level Manual Tension Control.",
      "Step Through Frame For Easy Access.",
      "Stylish And Practical Folding Design.",
      "Computer Display Time, Distance, Speed, Calorie And Pulse Along With 4 Integrated Riding Games.",
      "Handle Bar Design Offer Superb Ergonomics And Versatile Options.",
      "Ultimate Cross Trainer Frame For The Most Demanding User.",
      "Top Quality Components Ensure Perfect Training Ergonomic.",
      "Long Stride And 10 Kg Of Rotating Mass Ensures Smooth And Dynamic Movement."
    ]
  },
  {
    id:"ct-504", name:"Model: CT-504", category:"Cross Trainers", price:399, rating:4.8, reviews:0,
    meta:"Deluxe Magnetic Elliptical Bike | 8 Level Manual Tension", image:"/assets/ct-504.png",
    description:"Deluxe magnetic elliptical bike with 8 level manual tension control, step-through frame, practical design and an integrated computer display.",
    details:[
      "Deluxe Magnetic Elliptical Bike.",
      "8 Level Manual Tension Control.",
      "Step Through Frame For Easy Access.",
      "Stylish And Practical Fitting Design.",
      "Computer Display Time, Distance, Speed, Calorie And Pulse Along With 4 Integrated Riding Games.",
      "Handle Bar Design Offer Superb Ergonomics And Versatile Options.",
      "Ultimate Cross Trainer Frame For The Most Demanding User.",
      "Top Quality Components Ensure Perfect Training Ergonomic.",
      "Long Stride And 10 Kg Of Rotating Mass Ensures Smooth And Dynamic Movement."
    ]
  },

  {
    id:"ct-509", name:"Model: CT-509", category:"Cross Trainers", price:449, rating:4.8, reviews:0,
    meta:"Magnetic Elliptical Bike | Compact Design | 10 Kg Rotating Mass", image:"/assets/ct-509.png",
    description:"Magnetic elliptical bike with a compact design, smooth step-through movement and a 10 Kg rotating mass for steady, dynamic workouts.",
    details:[
      "Magnetic Elliptical Bike.",
      "Computer Display: Time, Distance, Speed, Time, Calorie And Pulse.",
      "Compact Size, Fits Everywhere.",
      "Sparkle Limited Touch Design.",
      "Light Weight Yet Sturdy Construction.",
      "Rich Driven & Light Manual Tension Control.",
      "Step Through Frame For Easy Access.",
      "Stylish And Practical Folding Design.",
      "Top Quality Components And Whole Adjustable Frame For Perfect Training Experience.",
      "Long Stride And 10 Kg Of Rotating Mass Ensures Smooth And Dynamic Movement."
    ]
  },
  {
    id:"ct-bk78h", name:"Model: CT-BK78H", category:"Cross Trainers", price:449, rating:4.8, reviews:0,
    meta:"Deluxe Magnetic Elliptical Bike | 8 Level Manual Tension | 120 Kg Max", image:"/assets/ct-bk78h.png",
    description:"Deluxe magnetic elliptical bike with adjustable manual tension, computer display, smooth pedal action and a sturdy 120 Kg user capacity.",
    details:[
      "Deluxe Magnetic Elliptical Bike.",
      "Resistance: 8 Level Manual Tension Control.",
      "Computer Display: Time, Distance, Speed, Calorie And Pulse.",
      "Flywheel: 7 Kg.",
      "Crank Type: 3 Pieces.",
      "Slippage Free Pedals.",
      "Strong Sturdy Frame.",
      "User Weight Limit: 120 Kg."
    ]
  },
  {
    id:"ct-ce2000", name:"Model: CT-CE2000", category:"Cross Trainers", price:499, rating:4.8, reviews:0,
    meta:"Front Drive Elliptical | 2 Level Manual Resistance | 120 Kg Max", image:"/assets/ct-ce2000.png",
    description:"Front-drive elliptical trainer with manual resistance, magnetic flywheel, three-piece crank and digital controlled resistance for smooth training.",
    details:[
      "Front Drive.",
      "Resistance: 2 Level Manual.",
      "Flywheel: 8.2 Kg Magnetic.",
      "Crank Type: 3 Pieces.",
      "With Hand Pulse.",
      "Adjustable Pedal / Position.",
      "Digital Controlled Resistance System.",
      "User Weight Limit: 120 Kg."
    ]
  },
  {
    id:"ct-1002", name:"Model: CT-1002", category:"Cross Trainers", price:499, rating:4.8, reviews:0,
    meta:"EMS System | 2 Level Manual Resistance | 120 Kg Max", image:"/assets/ct-1002.png",
    description:"EMS-system elliptical trainer with manual resistance, magnetic flywheel, hand pulse monitoring and digital controlled resistance.",
    details:[
      "EMS System.",
      "Resistance: 2 Level Manual.",
      "Flywheel: 8.2 Kg Magnetic.",
      "Crank Type: 3 Pieces.",
      "With Hand Pulse.",
      "Adjustable Pedal / Position.",
      "Digital Controlled Resistance System.",
      "User Weight Limit: 120 Kg."
    ]
  },
  {
    id:"ub-312", name:"Model: UB-312", category:"Exercise Bikes", price:249, rating:4.8, reviews:0,
    meta:"Deluxe Magnetic Upright Bike | 8 Level Manual Tension", image:"/assets/ub-312.jpg",
    description:"Deluxe magnetic upright bike with 8 level manual tension control, touch screen display and 12 training programs for smooth, effective workouts.",
    details:[
      "Deluxe Magnetic Upright Bike.",
      "8 Level Manual Tension Control.",
      "Touch Screen Display Time, Distance, Speed, Calorie, Pulse, And Temperature.",
      "Easily Legible Oversized Digits In Display.",
      "12 Programs With Recovery Including Manual, Body Fat, Hrc, Rpm And User Setting.",
      "Ergonomics Dimensions Enable Completely Natural And Effective Training.",
      "Completely Adjustable Seat, Comfort Pedals And Console.",
      "Long Stride And 5.5 Kg Of Rotating Mass Ensures Smooth And Dynamic Movement."
    ]
  },
  {
    id:"ub-5230", name:"Model: UB-5230", category:"Exercise Bikes", price:269, rating:4.8, reviews:0,
    meta:"Deluxe Magnetic Upright Bike | 8 Level Manual Tension", image:"/assets/ub-5230.jpg",
    description:"Deluxe magnetic upright bike with an easy-access step-through frame, integrated racing games and smooth, efficient pedaling.",
    details:[
      "Deluxe Magnetic Upright Bike.",
      "8 Level Manual Tension Control.",
      "Step Through Frame For Easy Access.",
      "Computer Display Time, Distance, Speed, Calorie, Pulse And Rpm, Along With 4 Integrated Racing Games.",
      "Shortened Pedal Distance For Bike-Like, Efficient Pedaling.",
      "Dynamic Power, Smooth Pedal Movement, Strengthened Cranks.",
      "Completely Adjustable Seat, Comfort Pedals And Console.",
      "Long Stride And 6.0 Kg Of Rotating Mass Ensures Smooth And Dynamic Movement."
    ]
  },
  {
    id:"spin-bike-c22", name:"Model: Spin-Bike (C22)", category:"Exercise Bikes", price:299, rating:4.9, reviews:0,
    meta:"Ergonomic Spin Bike | 16 Kg Rotating Mass | 130 Kg Max User Weight", image:"/assets/spin-bike-c22.jpg",
    maxWeight:130,
    description:"Ergonomic spin bike with a cushioned PU foam seat, 16 Kg wheel rotating mass, meter display and manual resistance control.",
    details:[
      "Ergonomic design and dimensions.",
      "Cushioned PU foam seat.",
      "16Kg. wheel rotating masses ensure smooth and dynamic movement.",
      "Meter Display: time, distance, speed, calorie and pulse.",
      "Easily legible oversized digits in display.",
      "Manual testing control.",
      "Maximum user weight: 130kg."
    ]
  },
  { id:"bike", name:"Exercise Bike", category:"Exercise Bikes", price:199, rating:4.6, reviews:76, meta:"Magnetic | Silent", image:"https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=900&q=85", description:"Low-noise magnetic resistance bike designed for convenient home workouts." },
  { id:"bike-pro", name:"Exercise Bike Pro", category:"Exercise Bikes", price:229, rating:4.7, reviews:81, meta:"Adjustable | Silent", image:"https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=900&q=85", description:"Comfortable adjustable exercise bike for daily cardio and endurance training." }
];

const PRODUCT_STORAGE_KEY = "fitrent_products_v6";
const DELETED_PRODUCT_STORAGE_KEY = "fitrent_deleted_products_v1";
const ADMIN_STORAGE_KEY = "fitrent_admin";
const OFFER_STORAGE_KEY = "fitrent_offer";
const RETURN_POLICY_STORAGE_KEY = "fitrent_return_policy";
// Backend sync — live API on Render (so a change on one device shows on all devices)
// Localhost (npm run dev) talks to the local backend, so local admin changes
// stay in the local database; the live site keeps using the Render backend.
const API_URL = ["localhost", "127.0.0.1"].includes(window.location.hostname) ? "http://localhost:5000" : "https://inhouse-gym-backend.onrender.com";
const ADMIN_KEY = "ig-admin-9xK2mQ7";
const ADMIN_EMAIL = "inhousegym.admin@gmail.com";
const ADMIN_PASSWORD = "InHouseGym#2026$Admin";
// For Brevo — change only these 3 lines, leave everything else untouched
const OTP_SERVICE_ID = "service_8z3cvun";
const OTP_PUBLIC_KEY = "q-TRgIm_vP8q4ZPP3";
const OTP_TEMPLATE_ID = "template_pw7x2yj";
const ORDER_TEMPLATE_ID = "template_8gtpn5e";

const money = n => `₹${n.toLocaleString("en-IN")}`;
function sendCancelEmail(rental) {
  const orderNo = rental.order || "N/A";
  const cancellationParams = {
    // Keep the same variable names used by the working admin template.
    name: "InHouseGym",
    customer_name: rental.customer_name || "Customer",
    phone: rental.phone || "Not Available",
    product: rental.product || "Equipment",
    duration: `CANCELLED - Order #${orderNo}`,
    amount: "Rental Cancelled",
    address: `Order #${orderNo} - Customer cancelled the rental`,

    // Extra variables for the dedicated cancellation template.
    order: orderNo,
    order_id: orderNo,
    status: "CANCELLED",
    event_type: "Rental Cancellation",
    email_title: "Order Cancellation",
    email_message: "The following rental order has been cancelled by the customer.",
    action_required: "Customer cancelled this rental. Please update the order in the Admin Dashboard.",
    customer_email: rental.customer_email || "Not Available"
  };

  emailjs.send(
    ADMIN_SERVICE_ID,
    ADMIN_CANCEL_TEMPLATE_ID,
    cancellationParams,
    ADMIN_PUBLIC_KEY
  )
  .then(() => {
    console.log("Cancellation email sent");
  })
  .catch((err) => {
    // Keep the existing working admin template as a safety fallback.
    console.error("Cancellation template failed:", err);
    return emailjs.send(
      ADMIN_SERVICE_ID,
      ADMIN_ORDER_TEMPLATE_ID,
      {
        name: "InHouseGym",
        customer_name: `[CANCELLED] ${rental.customer_name || "Customer"}`,
        phone: rental.phone || "Not Available",
        product: rental.product || "Equipment",
        duration: `CANCELLED - Order #${orderNo}`,
        amount: "Rental Cancelled",
        address: `Order #${orderNo} - Customer cancelled the rental`,
        email_title: "Order Cancellation",
        email_message: "The following rental order has been cancelled by the customer.",
        action_required: "Customer cancelled this rental. Please update the order in the Admin Dashboard.",
        customer_email: rental.customer_email || "Not Available"
      },
      ADMIN_PUBLIC_KEY
    );
  })
  .then(() => {
    console.log("Cancellation email delivered to admin");
  })
  .catch((fallbackErr) => {
    console.error("Cancellation email failed:", fallbackErr);
  });
}


// Customer confirmation email uses the NEW EmailJS account (service + template + key must all be from that same account)
// ---- Customer confirmation email: EmailJS account "anil kumar" (service + template + key must be from that account)
const CUSTOMER_SERVICE_ID = "service_on27p6l";
const CUSTOMER_PUBLIC_KEY = "0IGE7qSmZxWOutkzm"; // Account > General > Public Key
const CUSTOMER_TEMPLATE_ID = "template_b05i101";
// Customer email used ONLY when a new account was created with the order (it contains the login card).
// Paste the Template ID of the "Order Confirmation - New Account" template here.
const CUSTOMER_NEW_ACCOUNT_TEMPLATE_ID = "template_REPLACE_ME";

// ---- Admin emails (new order + cancelled order): EmailJS account "Inhouse" (service_fvly2p3)
const ADMIN_SERVICE_ID = "service_fvly2p3";
const ADMIN_PUBLIC_KEY = "ZLZ3GMWzO9i-v8rZW"; // Account > General > Public Key
const ADMIN_ORDER_TEMPLATE_ID = "template_hj7y7qu";   // new order alert -> admin
const ADMIN_CANCEL_TEMPLATE_ID = "template_1l8aze4";  // cancelled order alert -> admin

// Login box for the customer email. Returns "" unless a NEW account was created with this order,
// so the email shows the box only the first time. In the EmailJS template put {{{login_block}}} (3 braces).
const escHtml=t=>String(t==null?"":t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
function buildLoginBlock(acc){
  if(!acc||acc.status!=="created") return "";
  return '<div style="margin-top:20px;background:#fff8e6;border:1px solid #f5d98b;border-radius:12px;padding:16px 18px;font-family:Arial,Helvetica,sans-serif;">'
    +'<div style="font-size:15px;font-weight:bold;color:#7a4a00;">Your login details</div>'
    +'<div style="font-size:13px;color:#4b5563;line-height:1.6;margin:6px 0 12px;">We created an account for you. Use these details to login and track your rental under My Rentals.</div>'
    +'<table width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;">'
    +'<tr><td style="padding:6px 0;color:#6b7280;">Login ID</td><td style="padding:6px 0;text-align:right;color:#111827;font-weight:bold;">'+escHtml(acc.email)+'</td></tr>'
    +'<tr><td style="padding:6px 0;color:#6b7280;">Password</td><td style="padding:6px 0;text-align:right;color:#111827;font-weight:bold;">'+escHtml(acc.password)+'</td></tr>'
    +'</table>'
    +'<div style="font-size:12px;color:#6b7280;margin-top:8px;">Please keep these details safe.</div>'
    +'</div>';
}

async function sendOrderEmails(o) {
  if (/PASTE/i.test(ADMIN_PUBLIC_KEY) || /PASTE/i.test(CUSTOMER_PUBLIC_KEY)) {
    console.error("EmailJS: paste the real Public Keys into ADMIN_PUBLIC_KEY and CUSTOMER_PUBLIC_KEY in main.jsx (EmailJS > Account > General).");
  }
  // o = { order, customer_name, customer_email, phone, product, duration, amount, address, ... }
  const { login_new, login_title, login_id, login_password, login_note, login_details, login_block, ...adminParams } = o; // keep the password out of the admin mail

  // 1) Admin receives full order details (does not block the customer email)
  emailjs.send(
    ADMIN_SERVICE_ID,
    ADMIN_ORDER_TEMPLATE_ID,
    {
      name: "InHouseGym",
      status: "NEW ORDER",
      email_title: "New Rental Order",
      email_message: "A new rental order has been placed.",
      action_required: "Please check the Admin Dashboard to process this order.",
      ...adminParams
    },
    ADMIN_PUBLIC_KEY
  )
    .then(() => console.log("Admin email sent"))
    .catch(err => console.error("Admin email failed", err));

  // 2) Customer receives order confirmation. Returns true only if EmailJS accepted it.
  if (!o.customer_email) return false;
  try {
    const customerTemplateId = CUSTOMER_TEMPLATE_ID;
    await emailjs.send(
      CUSTOMER_SERVICE_ID,
      customerTemplateId,
      { to_email: o.customer_email, ...o },
      CUSTOMER_PUBLIC_KEY
    );
    console.log("Customer email sent");
    return true;
  } catch (err) {
    console.error("Customer email failed", err);
    return false;
  }
}

// ---- Delivery details email (customer fills the form on the "Order Confirmed" popup) -> admin
// This is a SEPARATE email with its own EmailJS template. It never uses or changes the existing
// order / cancellation templates. Create the template once in EmailJS (account "Inhouse") and
// paste its Template ID below (it looks like "template_xxxxxxx").
const ADMIN_DELIVERY_TEMPLATE_ID = "template_hrwcvn8";
// The template must live in the SAME EmailJS account as the service and public key used to send it.
// By default that is the admin account. If you created the template in a different EmailJS account,
// put that account's Service ID and Public Key here instead.
const DELIVERY_SERVICE_ID = "service_on27p6l";
const DELIVERY_PUBLIC_KEY = "0IGE7qSmZxWOutkzm";

async function sendDeliveryDetails(d) {
  const params = {
    name: "InHouseGym",
    status: d.is_update ? "DELIVERY DETAILS UPDATED" : "DELIVERY DETAILS",
    email_title: d.is_update ? "Delivery Details Updated" : "Delivery Details Received",
    email_message: d.is_update
      ? `Customer has UPDATED the delivery details for Order #${d.order}. Please use these latest details.`
      : `Customer has shared delivery details for Order #${d.order}.`,
    action_required: "Please call the customer and schedule the delivery as per the preferences below.",
    order: d.order,
    order_id: d.order,
    customer_name: d.customer_name,
    customer_email: d.customer_email,
    phone: d.phone,
    delivery_address: d.delivery_address,
    live_location: d.location_link || "Not shared",
    location_link: d.location_link || "Not shared",
    latitude: d.latitude || "Not shared",
    longitude: d.longitude || "Not shared",
    location_accuracy: d.location_accuracy || "Not shared",
    landmark: d.landmark,
    day_pref: d.day_pref,
    time_slot: d.time_slot,
    floor: d.floor,
    lift: d.lift,
    alt_phone: d.alt_phone,
    customer_note: d.customer_note
  };
  if (/PASTE/i.test(ADMIN_DELIVERY_TEMPLATE_ID)) {
    console.error("Delivery details email not sent: set ADMIN_DELIVERY_TEMPLATE_ID in main.jsx.");
    return false;
  }
  try {
    await emailjs.send(DELIVERY_SERVICE_ID, ADMIN_DELIVERY_TEMPLATE_ID, params, DELIVERY_PUBLIC_KEY);
    return true;
  } catch (err) {
    console.error("Delivery details email failed:", err && err.status, err && err.text, err);
    return false;
  }
}

// Delivery details are remembered on this device (per order number), so the customer can
// open My Rentals later and update them. Kept in a separate key so rental sync never overwrites it.
function getDeliveryPrefs(orderNo) {
  try { const m = JSON.parse(localStorage.getItem("fitrent_delivery") || "{}"); return m[String(orderNo)] || null; } catch (e) { return null; }
}
function saveDeliveryPrefs(orderNo, prefs) {
  try {
    const m = JSON.parse(localStorage.getItem("fitrent_delivery") || "{}");
    m[String(orderNo)] = prefs;
    localStorage.setItem("fitrent_delivery", JSON.stringify(m));
  } catch (e) {}
}
// ---- Auto account for customers who order without signing up ----
// Login ID = e-mail used at checkout | Password = first 4 letters of name + "@" + last 3 digits of phone (e.g. rahu@091)
function makeAutoPassword(name, phone) {
  const letters = String(name || "").replace(/[^a-zA-Z]/g, "").slice(0, 4).toLowerCase() || "user";
  const digits = String(phone || "").replace(/\D/g, "").slice(-3) || "000";
  return `${letters}@${digits}`;
}
async function createGuestAccount({ name, email, phone }) {
  const cleanEmail = String(email || "").trim().toLowerCase();
  if (!cleanEmail) return { status: "none" };
  const users = getStorage("fitrent_users", []);
  if (users.some(u => (u.email || "").toLowerCase() === cleanEmail)) return { status: "exists", email: cleanEmail };
  const password = makeAutoPassword(name, phone);
  const reg = await callApi("POST", `${API_URL}/api/auth/register`, { name: String(name || "").trim(), email: cleanEmail, password }, false);
  if (reg && reg.status === 409) return { status: "exists", email: cleanEmail };
  try {
    localStorage.setItem("fitrent_users", JSON.stringify([...getStorage("fitrent_users", []), { id: Date.now(), name: String(name || "").trim(), email: cleanEmail, password, autoCreated: true }]));
  } catch (e) {}
  return { status: "created", email: cleanEmail, password, name: String(name || "").trim() };
}

function getStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
// ---------- Backend sync for users & rentals (admin cross-device fix) ----------
// LocalStorage is only a fallback. The real data is saved in the backend (Render + MongoDB),
// so the admin sees users and rentals on any device.
function stripPassword(u) {
  if (!u) return u;
  const { password, ...rest } = u;
  return rest;
}
async function callApi(method, url, body, useAdmin) {
  try {
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", ...(useAdmin ? { "x-admin-key": ADMIN_KEY } : {}) },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {})
    });
    let data = null;
    try { data = await res.json(); } catch {}
    return { ok: res.ok, status: res.status, data };
  } catch { return null; }
}
async function getBackendJSON(url, useAdmin) {
  try {
    const res = await fetch(url, { headers: useAdmin ? { "x-admin-key": ADMIN_KEY } : {} });
    if (!res.ok) return null;
    return await res.json().catch(() => null);
  } catch { return null; }
}
async function syncRentalsToBackend(newRentals) {
  if (!newRentals || !newRentals.length) return null;
  return callApi("POST", `${API_URL}/api/rentals`, newRentals, false);
}
// New order number: 5-digit, sequential (10001, 10002, ...).
// This is only a fallback — for when no number comes from the backend (e.g. offline).
// Normally the backend gives the number from its own counter and finish() uses that.
function nextLocalOrderNo(previous) {
  let max = 10000;
  (previous || []).forEach((r) => {
    const n = Number(r && r.order);
    if (/^\d{5}$/.test(String(r && r.order)) && n > max) max = n;
  });
  return String(max + 1);
}
function generatePasswordOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
async function sendPasswordResetOTP(email, name) {
  const otp = generatePasswordOTP();

  const resetData = {
    email: email.toLowerCase(),
    otp: otp,
    expiresAt: Date.now() + 10 * 60 * 1000
  };

  localStorage.setItem(
    "fitrent_password_reset",
    JSON.stringify(resetData)
  );

  await emailjs.send(
    OTP_SERVICE_ID,
    OTP_TEMPLATE_ID,
    {
      email: email,
      to_name: name || "InHouseGym User",
      otp: otp,
      from_name: "InHouseGym",
      reply_to: "inhousegym.admin@gmail.com",
      subject: "Your InHouseGym verification code"
    },
    OTP_PUBLIC_KEY
  );

  return true;
}

function Icon({name, size=20}) {
  const paths = {
    search:<><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    cart:<><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></>,
    user:<><circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 3.5-6 8-6s7.2 2 8 6"/></>,
    heart:<path d="M20.8 8.7c0 5.2-8.8 10.1-8.8 10.1S3.2 13.9 3.2 8.7A5 5 0 0 1 12 6.1a5 5 0 0 1 8.8 2.6Z"/>,
    trash:<><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"/><path d="M10 11v5M14 11v5"/></>,
    check:<path d="m5 12 4 4L19 6"/>,
    arrow:<><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    back:<><path d="M19 12H5"/><path d="m11 18-6-6 6-6"/></>,
    menu:<><path d="M4 6h16M4 12h16M4 18h16"/></>,
    close:<><path d="M6 6l12 12M18 6 6 18"/></>,
    card:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></>,
    shield:<><path d="M12 3 20 6v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6l8-3Z"/><path d="m8 12 2.5 2.5L16 9"/></>,
    box:<><path d="m3 7 9-4 9 4-9 4-9-4Z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/></>,
    clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    home:<><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></>,
    plus:<><path d="M12 5v14M5 12h14"/></>,
    minus:<path d="M5 12h14"/>,
    chevron:<path d="m7 10 5 5 5-5"/>,
    logout:<><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M21 19V5a2 2 0 0 0-2-2h-6"/></>,
    phone:<><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/></>,
    pin:<><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    globe:<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></>,
    mail:<><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></>
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

function Logo() {
  return <div className="logo"><img src="/assets/inhousegym-logo.png" alt="InHouseGym"/></div>;
}

function Header({page, setPage, setShopCategory, cartCount, user, setShowAuth, setShowCart, onLogout, onNavigate, products = []}) {
  const [mobile,setMobile]=useState(false);
  const [accountOpen,setAccountOpen]=useState(false);
  const accountRef = useRef(null);

useEffect(() => {
  const handleOutsideClick = (event) => {
    if (
      accountOpen &&
      accountRef.current &&
      !accountRef.current.contains(event.target)
    ) {
      setAccountOpen(false);
    }
  };

  document.addEventListener("mousedown", handleOutsideClick);

  return () => {
    document.removeEventListener("mousedown", handleOutsideClick);
  };
}, [accountOpen]);
  return <header className="header">
    <div className="header-inner">
      <button className="mobile-menu" type="button" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} onClick={()=>setMobile(!mobile)}><Icon name={mobile?"close":"menu"}/></button>
      <button className="logo-btn" onClick={()=>{(onNavigate||setPage)("home")}}><Logo/></button>
      <nav className={mobile?"nav open":"nav"}>
        {[['home','Home'],['how','How It Works'],['about','About'],['contact','Contact Us']].map(([id,label])=><button key={id} className={page===id?"active":""} onClick={()=>{(onNavigate||setPage)(id);setMobile(false)}}>{label}</button>)}
      <div className="mobile-category-links">
  <div className="mobile-category-title">
    SHOP BY CATEGORY
  </div>

  <button onClick={()=>{
    setShopCategory("All Equipment");
    (onNavigate||setPage)("shop");
    setMobile(false);
  }}>
    All Equipment
  </button>

  {[...new Set(products.map(p=>p.category).filter(Boolean))].map(category=>(
    <button
      key={category}
      onClick={()=>{
        setShopCategory(category);
        (onNavigate||setPage)("shop");
        setMobile(false);
      }}
    >
      {category}
    </button>
  ))}
</div>
      </nav>
      <div className="header-actions">
        <button className="icon-btn cart-btn" onClick={()=>setShowCart(true)}><Icon name="cart"/>{cartCount>0&&<em>{cartCount}</em>}</button>
        <div className="account-menu-wrap" ref={accountRef}>
          <button className={user?"avatar-btn":"account-trigger"} onClick={()=>setAccountOpen(v=>!v)} aria-label="Account"><span>{user ? (user.name?.[0]?.toUpperCase()||"U") : <Icon name="user" size={18}/>}</span></button>
          {accountOpen && <div className="account-menu">
            {user ? <>
              <div className="account-menu-head"><strong>{user.name||"Member"}</strong><small>{user.email}</small></div>
              <button onClick={()=>{(onNavigate||setPage)("rentals");setAccountOpen(false)}}><Icon name="user" size={16}/> My Dashboard</button>
              <button onClick={()=>{onLogout?.();setAccountOpen(false)}}><Icon name="logout" size={16}/> Logout</button>
              <div className="account-divider"/>
            </> : <>
              <div className="account-menu-head"><strong>Account</strong><small>Choose how you want to sign in</small></div>
              <button onClick={()=>{setShowAuth("login");setAccountOpen(false)}}><Icon name="user" size={16}/> User Login</button>
              <button onClick={()=>{(onNavigate||setPage)("rentals");setAccountOpen(false)}}><Icon name="box" size={16}/> View My Rentals</button>
              <div className="account-divider"/>
              <button className="account-signup" onClick={()=>{setShowAuth("signup");setAccountOpen(false)}}>Create User Account</button>
            </>}
          </div>}
        </div>
        {!user && <button className="signup-btn" onClick={()=>setShowAuth("signup")}>Sign Up</button>}
      </div>
    </div>
  </header>;
}
// One equipment's final discount %: if the admin set an individual %
// for that equipment, that applies; otherwise the category/global offer.
// The individual % only applies when the offer is ON (enabled); 0/empty = no individual %.
function getProductDiscount(p, offer) {
  if (!isOfferLive(offer)) return 0;
  const individual = Number(offer.productOffers?.[p.id] || 0);
  if (individual > 0) return individual;
  return (offer.category === "All Equipment" || offer.category === p.category)
    ? Number(offer.discount || 0)
    : 0;
}

const statusPill=(bg,fg)=>({display:"inline-block",padding:"3px 11px",borderRadius:"999px",fontSize:"12px",fontWeight:700,background:bg,color:fg,lineHeight:1.5});

// ---------- STOCK STATUS ----------
// p.stockStatus: "in_stock" (default) | "returning" | "coming_soon" | "out_of_stock"
// p.availableFrom: "YYYY-MM-DD" (sirf "returning" ke liye)
const STOCK_OPTIONS=[["in_stock","In Stock"],["returning","On Rent (wapas aayegi)"],["coming_soon","Coming Soon"],["out_of_stock","Out of Stock"]];
function getStock(p){
  const key=p?.stockStatus||"in_stock";
  if(key==="returning"){
    const now=new Date();
    const today=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
    // Date khaali ho ya nikal chuki ho to "Returning Soon"
    const date=p.availableFrom && p.availableFrom>=today
      ? new Date(`${p.availableFrom}T00:00:00`).toLocaleDateString("en-IN",{day:"numeric",month:"short"})
      : "";
    return {key,canRent:false,date,label:date?`Available from ${date}`:"Returning Soon",action:"Pre-Book"};
  }
  if(key==="coming_soon") return {key,canRent:false,label:"Coming Soon",action:""};
  if(key==="out_of_stock") return {key,canRent:false,label:"Out of Stock",action:""};
  return {key:"in_stock",canRent:true,label:"In Stock",action:""};
}

// Order ke naam se pata lagana ki Pre-Book hai: "... (Pre-Book, delivery from 24 Dec)"
const PREBOOK_RE=/\s*\(Pre-Book[^)]*\)/g;
function parsePreBook(name){
  const text=String(name||"");
  const pre=text.includes("(Pre-Book");
  const date=(text.match(/\(Pre-Book,[^)]*delivery from ([^)|,]+)/)||[])[1]||"";
  return {pre,date:date.trim(),clean:text.replace(PREBOOK_RE,"")};
}
const preBookWhen=date=>date?`Delivery from ${date}`:"Delivery date on call";
function PreName({name,suffix}){
  const x=parsePreBook(name);
  return <>{x.clean}{suffix}{x.pre&&<span className="pb-line"><span className="pb-badge">PRE-BOOK</span><span className="pb-when">{preBookWhen(x.date)}</span></span>}</>;
}

// Admin: teeno status ke alag switch. Ek ON karne par baaki OFF; sab OFF = In Stock.
const STOCK_SWITCHES=[["out_of_stock","Out of Stock"],["coming_soon","Coming Soon"],["returning","On Rent"]];
function StockSwitches({name,status,date,onChange}) {
  const current=status||"in_stock";
  const now=new Date();
  const today=`${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  const past=!!date && date<today;
  const shown=getStock({stockStatus:"returning",availableFrom:date}).date;
  const labelStyle={flex:"0 0 92px",fontSize:"11px",fontWeight:700,color:"#6b7280"};
  const row={display:"flex",alignItems:"center",gap:"10px"};
  return <div style={{display:"flex",flexDirection:"column",gap:"8px"}}>
    {STOCK_SWITCHES.map(([key,label])=><div key={key} style={row}>
      <span style={labelStyle}>{label}</span>
      <label className="equipment-switch">
        <input type="checkbox" aria-label={`${label}: ${name}`} checked={current===key}
          onChange={e=>onChange(e.target.checked?key:"in_stock", e.target.checked&&key==="returning"?(date||""):"")}/>
        <span className="switch-slider"></span>
      </label>
    </div>)}
    {current==="returning" && <div style={row}>
      <span style={labelStyle}>Delivery kab se</span>
      <input type="date" min={today} aria-label={`Available from date for ${name}`} value={date||""} onChange={e=>onChange("returning",e.target.value)} style={{flex:1,minWidth:0,padding:"6px",fontSize:"12px",borderRadius:"8px"}}/>
    </div>}
    {current==="returning" && <small role="status" style={{display:"block",width:"210px",maxWidth:"100%",whiteSpace:"normal",fontSize:"11px",fontWeight:600,lineHeight:1.4,color:past?"#b42318":"#14503a"}}>
      {past?"Yeh date nikal chuki hai, customer ko nahi dikhegi. Aage ki date daalo."
        :shown?`Customer ko dikhega: Approx. delivery ${shown}`:"Date daaloge to customer ko approx. delivery dikhegi."}
    </small>}
  </div>;
}

function ProductCard({p,onView,onAdd,offer,viewOnly}) {
  const open=()=>onView(p);
  const stock=getStock(p);
  const rentalBase=Number(p.price3Month || p.price*3);
  const discountPct=getProductDiscount(p, offer);
  const offerApplies=discountPct>0;
  const rentalPrice=offerApplies
    ? Math.round(rentalBase*(100-discountPct)/100)
    : rentalBase;
  const reviews=Number(p.reviews)||0;
  const chipIcon={in_stock:"check",coming_soon:"calendar",returning:"clock",out_of_stock:"x"}[stock.key]||"check";
  return <article className="ihg-card" onClick={open}>
    <span className={`ihg-chip ihg-chip--${stock.key}`}><IhgIcon name={chipIcon}/>{stock.label}</span>
    <button type="button" className="ihg-card__media" onClick={e=>{e.stopPropagation();open()}} aria-label={`View details for ${p.name}`}>
      <img src={p.image} alt={p.name} loading="lazy" decoding="async" width="240" height="220"/>
    </button>
    <h3 className="ihg-card__name" title={p.name}>{String(p.name).replace(/^Model:\s*/i,"")}</h3>
    <div className="ihg-card__rating"><IhgStar/><span>{p.rating}{reviews>0?` (${reviews} reviews)`:""}</span></div>
    {p.category==="Treadmills" && p.maxWeight ? <span className="ihg-weight">Max user weight: {p.maxWeight} kg</span> : null}
    <div className="ihg-price">
      {offerApplies && <del>{money(rentalBase)}</del>}
      <strong>{money(rentalPrice)}</strong>
      <small>/ 3 months</small>
      {offerApplies && <span className="ihg-off">{discountPct}% OFF</span>}
    </div>
    {viewOnly || !stock.canRent ? (
      <button type="button" className={`ihg-btn ${stock.key==="out_of_stock"?"ihg-btn--muted":"ihg-btn--primary"}`} onClick={e=>{e.stopPropagation();open()}}>View Details</button>
    ) : (
      <button type="button" className="ihg-btn ihg-btn--primary" onClick={e=>{e.stopPropagation();onAdd({...p,rentalPrice},3,1)}}>Add to Cart</button>
    )}
  </article>;
}

function WhatsAppChat(){
  const [open,setOpen]=useState(false);
  const [message,setMessage]=useState("");
  // Replace this with the website owner's WhatsApp number (country code + number, no + or spaces).
  const adminNumber="919899194863";

  const sendWhatsApp=()=>{
    const clean=message.trim();
    if(!clean) return;
    const text=encodeURIComponent(`Hi InHouseGym, I have a question: ${clean}`);
    window.open(`https://wa.me/${adminNumber}?text=${text}`,"_blank","noopener,noreferrer");
  };

  return <div className="wa-support">
    {open&&<div className="wa-panel" role="dialog" aria-label="WhatsApp support">
      <div className="wa-head">
        <div className="wa-avatar">IG</div>
        <div><strong>InHouseGym Support</strong><span>Ask us about rentals & equipment</span></div>
        <button className="wa-close" onClick={()=>setOpen(false)} aria-label="Close chat">×</button>
      </div>
      <div className="wa-body">
        <div className="wa-bubble">Hi 👋 How can we help you today?</div>
      </div>
      <div className="wa-compose">
        <textarea value={message} onChange={e=>setMessage(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendWhatsApp();}}} placeholder="Type your doubt..." rows="2" />
        <button onClick={sendWhatsApp} aria-label="Send on WhatsApp">➤</button>
      </div>
      <div className="wa-note">Opens WhatsApp with your message ready to send.</div>
    </div>}
    <button className="wa-fab" onClick={()=>setOpen(v=>!v)} aria-label="Chat with InHouseGym on WhatsApp">
      <svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3C9.42 3 4.05 8.3 4.05 14.84c0 2.3.67 4.54 1.94 6.46L4 28.5l7.43-1.94a12.1 12.1 0 0 0 4.6.91h.01c6.62 0 12-5.3 12-11.84C28.04 9.1 22.66 3 16.04 3Zm0 22.47h-.01a10.1 10.1 0 0 1-4.15-.88l-.53-.23-4.41 1.15 1.18-4.25-.27-.55a9.77 9.77 0 0 1-1.02-4.34c0-5.44 4.47-9.86 9.97-9.86 5.5 0 9.98 4.42 9.98 9.86 0 5.43-4.48 9.86-9.98 9.86Zm5.47-7.39c-.3-.15-1.77-.86-2.04-.96-.28-.1-.48-.15-.68.15-.2.3-.78.96-.96 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47a8.9 8.9 0 0 1-1.66-2.04c-.18-.3-.02-.46.13-.6.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.62-.93-2.22-.25-.59-.5-.5-.68-.51h-.58c-.2 0-.53.07-.8.37-.28.3-1.06 1.03-1.06 2.5 0 1.48 1.09 2.9 1.24 3.1.15.2 2.14 3.23 5.18 4.53.72.31 1.29.5 1.73.64.73.23 1.39.2 1.91.12.58-.09 1.77-.72 2.02-1.41.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/></svg>
    </button>
  </div>;
}

// Offer time limit: treat the offer as live only when Enable is ON AND the end date/time is still ahead.
// (If offer.end is empty, the offer has no time limit — it runs as before.)
function isOfferLive(offer) {
  if (!offer || !offer.enabled) return false;
  if (offer.end && new Date(offer.end).getTime() <= Date.now()) return false;
  if (offer.start && new Date(offer.start).getTime() > Date.now()) return false;
  return true;
}
function toDateTimeLocal(v) {
  if (!v) return "";
  const d = new Date(v);
  if (isNaN(d.getTime())) return "";
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
function formatOfferEnd(v) {
  if (!v) return "";
  const d = new Date(v);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) + ", " + d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}
// Live countdown — updates every second: "2 days 14:32:10"
function OfferCountdown({ end, boxes }) {
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!end) return;
    const t = setInterval(() => setTick(x => x + 1), 1000);
    return () => clearInterval(t);
  }, [end]);
  if (!end) return null;
  const diff = new Date(end).getTime() - Date.now();
  if (diff <= 0) return null;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  const p = n => String(n).padStart(2, "0");
  return boxes ? <span><span className="cd-box">{d} days</span> <span className="cd-box">{p(h)}:{p(m)}:{p(s)}</span></span> : <span>{d} days {p(h)}:{p(m)}:{p(s)}</span>;
}

// The offer ribbon's theme is built automatically from the offer TITLE —
// whatever festival the admin types, the banner shows in matching colours.
function getOfferTheme(title = "") {
  const t = String(title).toLowerCase();
  if (/diwali|deepavali|deepawali|dhanteras/.test(t)) return { icon: "🪔", bg: "linear-gradient(90deg,#4a0e18,#7b1230 35%,#a31621 55%,#5c0a2e)" };
  if (/dussehra|dusshera|dussera|vijayadashami|ram navami/.test(t)) return { icon: "🏹", bg: "linear-gradient(90deg,#7c2d12,#ea580c 45%,#f59e0b)" };
  if (/navratri|durga|dandiya|garba/.test(t)) return { icon: "💃", bg: "linear-gradient(90deg,#7a0c02,#d9381e 40%,#f97316 70%,#b91c1c)" };
  if (/ganesh|ganpati|vinayagar/.test(t)) return { icon: "🐘", bg: "linear-gradient(90deg,#7f1d1d,#c2410c 50%,#b45309)" };
  if (/holi/.test(t)) return { icon: "🎨", bg: "linear-gradient(90deg,#d6336c,#f59e0b 30%,#22c55e 60%,#3b82f6)" };
  if (/christmas|xmas|santa|winter/.test(t)) return { icon: "🎄", bg: "linear-gradient(90deg,#052e16,#166534 45%,#991b1b)" };
  if (/new year|newyear|nye/.test(t)) return { icon: "🎉", bg: "linear-gradient(90deg,#0b1026,#1e3a8a 45%,#b45309)" };
  if (/eid|ramadan|ramzan/.test(t)) return { icon: "🌙", bg: "linear-gradient(90deg,#022c22,#065f46 50%,#92400e)" };
  if (/karwa/.test(t)) return { icon: "🌙", bg: "linear-gradient(90deg,#831843,#be185d 50%,#9f1239)" };
  if (/independence|republic|tiranga|15 august|26 january/.test(t)) return { icon: "🇮🇳", bg: "linear-gradient(90deg,#f97316 0%,#f8fafc 50%,#16a34a 100%)", dark: true };
  if (/birthday|anniversary/.test(t)) return { icon: "🎂", bg: "linear-gradient(90deg,#701a75,#db2777 50%,#7c3aed)" };
  if (/valentine|love/.test(t)) return { icon: "❤️", bg: "linear-gradient(90deg,#881337,#e11d48 50%,#9f1239)" };
  if (/summer|garmi/.test(t)) return { icon: "☀️", bg: "linear-gradient(90deg,#92400e,#f59e0b 50%,#ea580c)" };
  if (/monsoon|saawan|sawan|rainy/.test(t)) return { icon: "🌧️", bg: "linear-gradient(90deg,#0c4a6e,#0369a1 50%,#0e7490)" };
  if (/rakhi|raksha/.test(t)) return { icon: "🧵", bg: "linear-gradient(90deg,#7c2d12,#ea580c 45%,#b91c1c)" };
  if (/bhai dooj|bhaidooj/.test(t)) return { icon: "🎁", bg: "linear-gradient(90deg,#713f12,#d97706 50%,#b45309)" };
  if (/teej/.test(t)) return { icon: "🌿", bg: "linear-gradient(90deg,#14532d,#16a34a 50%,#65a30d)" };
  if (/chhath/.test(t)) return { icon: "🌅", bg: "linear-gradient(90deg,#7c2d12,#f97316 55%,#facc15)" };
  if (/akshaya/.test(t)) return { icon: "🪙", bg: "linear-gradient(90deg,#713f12,#d97706 50%,#f59e0b)" };
  if (/wedding|shaadi|marriage/.test(t)) return { icon: "💍", bg: "linear-gradient(90deg,#831843,#db2777 40%,#b45309)" };
  if (/women|mahila/.test(t)) return { icon: "💜", bg: "linear-gradient(90deg,#4a044e,#a21caf 50%,#7e22ce)" };
  if (/mother|mom/.test(t)) return { icon: "🌸", bg: "linear-gradient(90deg,#831843,#ec4899 50%,#f472b6)" };
  if (/pongal|onam|ugadi|bihu|lohri|makar/.test(t)) return { icon: "🌾", bg: "linear-gradient(90deg,#365314,#65a30d 45%,#b45309)" };
  return { icon: "🏷️", bg: "linear-gradient(90deg,#7f1d1d,#dc2626 50%,#991b1b)" };
}


async function copyCouponCode(t){ try{ await navigator.clipboard.writeText(t); return true; }catch(e){ try{ const ta=document.createElement("textarea"); ta.value=t; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); return true; }catch(_){ return false; } } }

function CouponsSection({showOnHome}){
  const [list,setList]=useState([]);
  const [copied,setCopied]=useState("");
  useEffect(()=>{ let on=true; fetch(`${API_URL}/api/coupons`).then(r=>r.json()).then(d=>{ if(on&&Array.isArray(d)) setList(d); }).catch(()=>{}); return ()=>{on=false}; },[]);
  if(showOnHome===false||!list.length) return null;
  const palettes=[["#e31b23","#ff7847"],["#0ea5a5","#22c55e"],["#7c3aed","#ec4899"],["#f59e0b","#ef4444"],["#2563eb","#06b6d4"],["#db2777","#f97316"]];
  const fmtDate=(x)=>{ if(!x) return "No expiry"; try{ return "Valid till "+new Date(x+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}); }catch(e){ return "Valid till "+x; } };
  return <section className="coupons-section">
    <div className="coupons-head"><span className="home-v2-kicker">SAVE MORE</span><h2>Offers & Coupons</h2><p>Copy a code and use it at checkout to get your discount</p></div>
    <div className="coupon-grid">
      {list.map((c,i)=>{ const pal=palettes[i%palettes.length]; return <article className="coupon-card" key={c._id} style={{background:`linear-gradient(135deg,${pal[0]},${pal[1]})`}}>
        <div className="coupon-card-top"><span className="coupon-tag">COUPON</span><span className="coupon-exp-lbl">{fmtDate(c.expiry)}</span></div>
        <div className="coupon-big">{c.type==="flat"?`\u20B9${Number(c.value).toLocaleString("en-IN")} OFF`:`${c.value}% OFF`}</div>
        <p className="coupon-for">{(c.category&&c.category!=="All Equipment"?`Only on ${c.category} \u00B7 `:"")+(c.minOrder>0?`On orders above \u20B9${Number(c.minOrder).toLocaleString("en-IN")}`:"No minimum order")}</p>
        <div className="coupon-codebox"><b>{c.code}</b><button type="button" onClick={async()=>{ if(await copyCouponCode(c.code)){ setCopied(c.code); setTimeout(()=>setCopied(""),1800); } }}>{copied===c.code?"Copied \u2713":"COPY"}</button></div>
      </article>; })}
    </div>
  </section>;
}

function ReviewsSection({products}) {
  const seed={name:"Rohit Kumar",role:"Home Fitness Enthusiast",rating:5,text:"The equipment was in excellent condition and delivery was right on time. The experience made home workouts so much easier."};
  const [list,setList]=useState([seed]);
  const [idx,setIdx]=useState(0);
  const [showForm,setShowForm]=useState(false);
  const [sent,setSent]=useState(false);
  const [form,setForm]=useState({name:"",product:"",rating:5,text:""});
  useEffect(()=>{ let live=true;
    fetch(`${API_URL}/api/reviews`).then(r=>r.json()).then(d=>{ if(live&&Array.isArray(d)&&d.length){ setList([...d.map(x=>({name:x.name,role:x.product?`Rented: ${x.product}`:"Verified Customer",rating:x.rating||5,text:x.text})),seed]); } }).catch(()=>{});
    return ()=>{live=false};
  },[]);
  useEffect(()=>{ if(list.length<2) return undefined; const t=setInterval(()=>setIdx(i=>(i+1)%list.length),5500); return ()=>clearInterval(t); },[list.length]);
  const cur=list[Math.min(idx,list.length-1)];
  const initials=(cur.name||"").trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase()||"S";
  const submitReview=async()=>{
    if(!form.name.trim()||!form.text.trim()){ alert("Please write your name and your review."); return; }
    try{
      const res=await fetch(`${API_URL}/api/reviews`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(form)});
      if(!res.ok) throw new Error("send failed");
      setSent(true); setShowForm(false);
    }catch(e){ alert("Sorry, your review could not be sent right now. Please try again later."); }
  };
  return <section className="home-v2-testimonials story-reveal">
      <div className="home-v2-testimonial-inner">
        <span className="home-v2-kicker">FROM OUR CUSTOMERS</span><h2>Real people. Real results.</h2>
        <div className="home-v2-quote"><div className="home-v2-avatar">{initials}</div><div><p>“{cur.text}”</p><b>{cur.name}</b><small>{cur.role}</small><div className="home-v2-stars">{"★".repeat(cur.rating)}<span className="star-off">{"★".repeat(5-cur.rating)}</span></div></div></div>
        {list.length>1&&<div className="review-dots">{list.map((_,i)=><button key={i} type="button" className={i===idx?"active":""} onClick={()=>setIdx(i)} aria-label={`Show review ${i+1}`}/>)}</div>}
        {!showForm&&!sent&&<button type="button" className="review-write-btn" onClick={()=>setShowForm(true)}>Write a Review</button>}
        {sent&&<p className="review-thanks">Thank you for your review! It will appear here after a quick approval.</p>}
        {showForm&&!sent&&<div className="review-form">
          <div className="review-form-row">
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name *" maxLength={60}/>
            <select value={form.product} onChange={e=>setForm({...form,product:e.target.value})}>
              <option value="">Which equipment did you rent? (optional)</option>
              {(products||[]).map(pp=><option key={pp.id} value={pp.name}>{pp.name}</option>)}
            </select>
          </div>
          <div className="review-stars-pick" aria-label="Your rating">{[1,2,3,4,5].map(n=><button key={n} type="button" className={n<=form.rating?"on":""} onClick={()=>setForm({...form,rating:n})}>★</button>)}</div>
          <textarea value={form.text} onChange={e=>setForm({...form,text:e.target.value})} placeholder="Write your review *" maxLength={600} rows={3}/>
          <div className="review-form-actions"><button type="button" className="review-submit" onClick={submitReview}>Submit Review</button><button type="button" className="review-cancel" onClick={()=>setShowForm(false)}>Cancel</button></div>
        </div>}
      </div>
    </section>;
}

// ===================== GREEN THEME: shared pieces (Home + Shop) =====================
const ihgSv={viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":true,focusable:"false"};
function IhgIcon({name}) {
  switch(name){
    case "check": return <svg {...ihgSv}><path d="M5 12.5l4.2 4.2L19 7"/></svg>;
    case "calendar": return <svg {...ihgSv}><rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M9 3.5v4M15 3.5v4"/></svg>;
    case "clock": return <svg {...ihgSv}><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>;
    case "x": return <svg {...ihgSv}><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>;
    case "treadmill": return <svg {...ihgSv}><circle cx="10" cy="4.5" r="1.3"/><path d="M10 7l-2 6M4 19h15l2-3.5M8 13l4 2"/></svg>;
    case "cross": return <svg {...ihgSv}><path d="M8 3.5l-2 7M16 8l-4 5-3 6.5M5 20h14M12 13l4 1.5"/></svg>;
    case "bike": return <svg {...ihgSv}><circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9l2 7M9 6h3"/></svg>;
    case "grid": return <svg {...ihgSv}><rect x="4" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.8"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.8"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.8"/></svg>;
    case "arrow": return <svg {...ihgSv}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    default: return <svg {...ihgSv}><path d="M3.5 9.5v5M6.5 7v10M17.5 7v10M20.5 9.5v5M6.5 12h11"/></svg>;
  }
}
function IhgStar() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.2l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.9-5.4 2.9 1-6L3.2 9.6l6.1-.9L12 3.2z"/></svg>;
}
function ihgCategoryIcon(name) {
  const n=String(name).toLowerCase();
  if(n==="all") return "grid";
  if(n.includes("tread")) return "treadmill";
  if(n.includes("cross")||n.includes("ellip")) return "cross";
  if(n.includes("bike")||n.includes("cycle")) return "bike";
  return "dumbbell";
}

// Category tiles + treadmill weight chips + product grid. Used by Home AND Shop.
const IHG_TIERS=[{id:"premium",label:"Up to 110 kg"},{id:"gold",label:"Up to 135 kg"},{id:"elite",label:"Above 135 kg"}];
// old Shop only read treadmillTier, so models saved with weightTier never matched
const ihgTier=p=>p.treadmillTier ?? p.weightTier ?? "premium";

// category icons (design image se)
const CAT_ICONS={
  "Treadmills":"data:image/png;base64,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",
  "Cross Trainers":"data:image/png;base64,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",
  "Exercise Bikes":"data:image/png;base64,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",
  "All":"data:image/png;base64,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",
};
function CategoryShop({products,offer,onView,onAdd,initialCategory,syncKey=0,onCategoryChange,onOpen,id="shop-categories"}) {
  const start=(initialCategory==="All Equipment"||initialCategory==="All") ? "All" : (initialCategory||null);
  const [sel,setSel]=useState(start);
  const [weight,setWeight]=useState("all");
  useEffect(()=>{setSel(start);setWeight("all")},[start,syncKey]);

  const visible=useMemo(()=>products.filter(p=>p.enabled!==false),[products]);
  const cats=useMemo(()=>[...new Set(visible.map(p=>p.category).filter(Boolean))],[visible]);
  const tiles=[...cats,"All"];
  const active=tiles.includes(sel) ? sel : (cats[0]||"All");
  const isTread=/treadmill/i.test(active);

  const inCat=active==="All" ? visible : visible.filter(p=>p.category===active);
  const groups=isTread ? IHG_TIERS.filter(g=>inCat.some(p=>ihgTier(p)===g.id)) : [];
  const list=isTread && weight!=="all" ? inCat.filter(p=>ihgTier(p)===weight) : inCat;
  // onOpen mila (home page) to tile us category ka page kholta hai
  const pick=c=>{
    if(onOpen){onOpen(c==="All"?"All Equipment":c);return}
    setSel(c);setWeight("all");onCategoryChange?.(c)
  };
  const shown=onOpen ? list.slice(0,6) : list;

  return <section className="ihg-shop" id={id} aria-labelledby={`${id}-title`}>
    <div className="ihg-shop__head">
      <h2 className="ihg-shop__title" id={`${id}-title`}>Shop by Category</h2>
      <button type="button" className="ihg-viewall" onClick={()=>pick("All")}>View All <IhgIcon name="arrow"/></button>
    </div>
    <ul className="ihg-tiles" style={{"--ihg-tiles":tiles.length}}>
      {tiles.map(c=><li key={c}>
        <button type="button" className="ihg-tile" aria-pressed={active===c} onClick={()=>pick(c)}>
          {CAT_ICONS[c] ? <i className="cat-ico" style={{"--ico":`url(${CAT_ICONS[c]})`}} aria-hidden="true"/> : <IhgIcon name={ihgCategoryIcon(c)}/>}<span>{c}</span>
        </button>
      </li>)}
    </ul>

    <div className="ihg-list-head">
      <h2>{active==="All" ? "All Equipment" : active}</h2>
      <span aria-live="polite">{list.length} {list.length===1?"item":"items"}</span>
    </div>

    {list.length===0
      ? <p className="ihg-empty">No equipment here yet. Try another category.</p>
      : <ul className="ihg-grid">{shown.map(p=><li key={p.id}><ProductCard p={p} onView={onView} onAdd={onAdd} offer={offer} viewOnly/></li>)}</ul>}

    {onOpen && list.length>0 && <button type="button" className="ihg-btn ihg-btn--primary ihg-more" onClick={()=>pick(active)}>View All {active} <IhgIcon name="arrow"/></button>}
  </section>;
}

// Hero: real HTML text on a photo. Photos must be CLEAN (no text baked into the image).
const HERO_PHOTO_1='data:image/jpeg;base64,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';
const HERO_PHOTO_2='data:image/jpeg;base64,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';
const HERO_PHOTO_3='data:image/jpeg;base64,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';
const HERO_PHOTO_4='data:image/jpeg;base64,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';
const IHG_HERO_SLIDES=[
  {src:HERO_PHOTO_1,cat:'Exercise Bikes',alt:"Push Your Limits, Find Your Strength – Start Training Now"},
  {src:HERO_PHOTO_2,cat:'Treadmills',alt:"Don’t Wait for Tomorrow, Build Your Best Self – Start Training Now"},
  {src:HERO_PHOTO_3,cat:'Cross Trainers',alt:"No Excuses. Just Daily Progress. – Start Training Now"},
  {src:HERO_PHOTO_4,cat:'Treadmills',alt:"Own Your Health Every Single Day – Start Training Now"}
];
const ihgReduced=()=>typeof window!=="undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
function HomeHero({slides=IHG_HERO_SLIDES,onShop}) {
  const n=slides.length;
  // dono taraf 2 copy, taaki slider bina ruke gol ghoomta rahe
  const items=[slides[n-2],slides[n-1],...slides,slides[0],slides[1]];
  const [pos,setPos]=useState(2);
  const [anim,setAnim]=useState(true);
  const [dx,setDx]=useState(0);
  const [dragging,setDragging]=useState(false);
  const startX=useRef(null), moved=useRef(false);
  const active=((pos-2)%n+n)%n;
  const go=d=>{setAnim(true);setPos(p=>(p+d<1||p+d>n+2)?p:p+d)};

  // copy wali slide par pahunchne ke baad chupchaap asli slide par
  useEffect(()=>{
    if(pos>=2&&pos<n+2) return;
    const t=setTimeout(()=>{setAnim(false);setPos(((pos-2)%n+n)%n+2)},520);
    return ()=>clearTimeout(t);
  },[pos,n]);
  // auto slide; swipe/tap ke baad timer dobara shuru
  useEffect(()=>{
    if(dragging||ihgReduced()) return;
    // interval: tab band/minimize hone par ek baari chhoot bhi jaye to slider ruke nahi
    const t=setInterval(()=>{if(!document.hidden) go(1)},3000);
    return ()=>clearInterval(t);
  },[pos,dragging]);

  const down=e=>{startX.current=e.clientX;moved.current=false;setDragging(true)};
  const move=e=>{
    if(startX.current===null) return;
    const d=e.clientX-startX.current;
    if(Math.abs(d)>8 && !moved.current){moved.current=true;e.currentTarget.setPointerCapture?.(e.pointerId)}
    if(moved.current) setDx(d);
  };
  const up=()=>{
    if(startX.current===null) return;
    if(moved.current && Math.abs(dx)>40) go(dx<0?1:-1);
    startX.current=null;setDx(0);setDragging(false);
  };

  return <section className="ihg-car" aria-roledescription="carousel" aria-label="Featured equipment">
    <div className="ihg-car__view" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={()=>{if(!moved.current)up()}}>
      <div className={"ihg-car__track"+(anim&&!dragging?" is-anim":"")} style={{"--pos":pos,"--dx":`${dx}px`}}>
        {items.map((sl,k)=><button type="button" key={k} className={"ihg-car__slide"+(k===pos?" is-on":"")}
          tabIndex={k===pos?0:-1} aria-hidden={k!==pos}
          onClick={()=>{if(!moved.current){k===pos?onShop(sl.cat):go(k-pos)}}}>
          <img src={sl.src} alt={sl.alt} draggable="false" decoding="async"/>
        </button>)}
      </div>
    </div>
    <div className="ihg-car__dots">
      {slides.map((s,k)=><button key={k} type="button" aria-label={`Show slide ${k+1}`} aria-current={k===active} onClick={()=>{setAnim(true);setPos(k+2)}}><i/></button>)}
    </div>
  </section>;
}

const IHG_TRUST=[
  {a:"Free",b:"Delivery",d:<><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></>},
  {a:"Pay on",b:"Delivery",d:<><rect x="3" y="6.5" width="18" height="11" rx="2.5"/><circle cx="12" cy="12" r="2.5"/></>},
  {a:"Easy",b:"Returns",d:<path d="M20 11a8 8 0 0 0-14-4M4 4v4h4M4 13a8 8 0 0 0 14 4M20 20v-4h-4"/>},
  {a:"WhatsApp",b:"Support",d:<path d="M4 5.5h16v10H10l-4.5 3.5v-3.5H4z"/>}
];
function TrustStrip() {
  return <ul className="ihg-trust">{IHG_TRUST.map(t=><li key={t.a+t.b}><svg {...ihgSv}>{t.d}</svg><span>{t.a}<br/>{t.b}</span></li>)}</ul>;
}
// ====================================================================================

function Home({setPage,onView,onAdd,onCategory,products,offer,returnPolicy,initialCategory,onCategoryChange}) {
  const shopNow=(cat)=>onCategory(cat||"All Equipment");

  useEffect(()=>{
    const nodes=[...document.querySelectorAll('.home-v2 .story-reveal')];
    if(!nodes.length) return;
    const observer=new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },{threshold:.14});
    nodes.forEach(node=>observer.observe(node));
    return()=>observer.disconnect();
  },[]);


  return <main className="home-v2 ihg-home-main">
    {isOfferLive(offer) && (() => {
      const theme = getOfferTheme(offer.title);
      const offerName = String(offer.title || "SPECIAL SALE").trim().toUpperCase();
      const offerScope = offer.category === "All Equipment" ? "ALL EQUIPMENT" : String(offer.category || "").toUpperCase();
      return (<div className="offer-ribbon-wrap">
      <div className={`offer-ribbon offer-ribbon-marquee${theme.dark ? " offer-ribbon-dark" : ""}`} style={{ "--ribbon-bg": theme.bg }}>
<span className="offer-ribbon-lights" aria-hidden="true" />
<div className="ribbon-track">
  {[0, 1, 2, 3].map(k => (
    <span className="ribbon-set" key={k}>
      <span className="offer-ribbon-icon" aria-hidden="true">{theme.icon}</span>
      <span className="offer-ribbon-text">
        <b>{offerName}</b>
        <i aria-hidden="true">•</i>
        <strong>FLAT {Number(offer.discount || 0)}% OFF</strong>
        <i aria-hidden="true">•</i>
        <span>ON {offerScope}</span>
      </span>
      <span className="offer-ribbon-icon" aria-hidden="true">{theme.icon}</span>
    </span>
  ))}
</div>
</div>
      {offer?.end && <div className="timer-strip">⏰ Offer ends in <OfferCountdown end={offer.end} boxes /></div>}
      </div>);
    })()}

    <div className="ihg-home">
      <HomeHero onShop={shopNow}/>
      <TrustStrip/>
      <CategoryShop products={products} offer={offer} onView={onView} onAdd={onAdd}
        initialCategory="Treadmills" onOpen={onCategory}/>
    </div>

    <CouponsSection showOnHome={offer?.showCouponsOnHome!==false}/>

    <section className="growth1-section">
      <div className="growth1-panel">
        <h2>Our Growth is Because of You.<br/>Thanks To You</h2>
        <div className="growth1-row">
          <div className="growth1-cell"><strong>21+</strong><span>Years</span></div>
          <div className="growth1-cell"><strong>80000+</strong><span>Total Happy Customers</span></div>
          <div className="growth1-cell"><strong>1000+</strong><span>Monthly Orders</span></div>
        </div>
      </div>
    </section>

    <section className="home-v2-benefits story-reveal">
      <div className="home-v2-benefit-image"><img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=88" alt="Fitness training"/></div>
      <div className="home-v2-benefit-copy">
        <span className="home-v2-kicker">WHY INHOUSEGYM</span><h2>Everything you need.<br/><span>Nothing you don't.</span></h2>
        <div className="home-v2-benefit-list">
          {[["box","Flexible Rentals","Choose 1, 3 or 6 months rental periods."],["shield","Clean & Maintained","Every piece is inspected before delivery."],["clock","Fast Delivery","Convenient doorstep delivery in your area."],["card","Secure Payments","Simple and secure checkout experience."]].map(([ic,t,d])=><div key={t}><i><Icon name={ic}/></i><span><b>{t}</b><small>{d}</small></span></div>)}
        </div>
      </div>
    </section>

    <ReviewsSection products={products}/>

    <section className="home-v2-cta story-reveal">
      <div><span className="home-v2-kicker">READY TO START?</span><h2>Your fitness journey<br/><span>starts here.</span></h2><p>Choose your equipment, pick your rental period, and get training.</p></div>
      <button onClick={()=>onCategory('All Equipment')}>Explore equipment <Icon name="arrow" size={16}/></button>
    </section>
  </main>;
}

function Shop({onView,onAdd,onCategoryChange,onHome,initialCategory="All Equipment",products,offer}) {
  return <main className="ihg-page">
    <button type="button" className="ihg-back-home" onClick={onHome}>← Back to Home</button>
    <CategoryShop products={products} offer={offer} onView={onView} onAdd={onAdd}
      initialCategory={initialCategory} onCategoryChange={onCategoryChange}/>
  </main>;
}

function ProductReviews({p}) {
  const [list,setList]=useState([]);
  const [loaded,setLoaded]=useState(false);
  const [showForm,setShowForm]=useState(false);
  const [sent,setSent]=useState(false);
  const [form,setForm]=useState({name:"",rating:5,text:""});
  useEffect(()=>{ let live=true;
    fetch(`${API_URL}/api/reviews`).then(r=>r.json()).then(d=>{ if(live){ setList(Array.isArray(d)?d.filter(x=>x.product===p.name):[]); setLoaded(true); } }).catch(()=>{ if(live) setLoaded(true); });
    return ()=>{live=false};
  },[p.name]);
  const count=list.length;
  const avg=count?list.reduce((sm,x)=>sm+(x.rating||5),0)/count:(Number(p.rating)||0);
  const pct=n=>count?Math.round(list.filter(x=>(x.rating||5)===n).length*100/count):0;
  const stars=n=><span className="pd-stars">{"★".repeat(Math.max(0,Math.min(5,n)))}<span className="pd-stars-off">{"★".repeat(Math.max(0,5-n))}</span></span>;
  const submitReview=async()=>{
    if(!form.name.trim()||!form.text.trim()){ alert("Please write your name and your review."); return; }
    try{
      const res=await fetch(`${API_URL}/api/reviews`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:form.name,product:p.name,rating:form.rating,text:form.text})});
      if(!res.ok) throw new Error("send failed");
      setSent(true); setShowForm(false);
    }catch(e){ alert("Sorry, your review could not be sent right now. Please try again later."); }
  };
  return <div className="pd-reviews">
    {count>0&&<div className="pd-review-summary">
      <div className="pd-review-score"><strong>{avg?avg.toFixed(1):"—"}</strong>{stars(Math.round(avg))}<small>Based on {count} customer review{count===1?"":"s"}</small></div>
      <div className="pd-review-bars">{[5,4,3,2,1].map(n=><div className="pd-bar-row" key={n}><span>{n}★</span><div className="pd-bar-track"><div className="pd-bar-fill" style={{width:`${pct(n)}%`}}/></div><span className="pd-bar-pct">{pct(n)}%</span></div>)}</div>
    </div>}
    {loaded&&count===0&&<p className="pd-no-reviews">No reviews yet for this equipment. Be the first to share your experience!</p>}
    {list.map(r=><div className="pd-review-card" key={r._id}>
      <div className="pd-review-head"><div className="pd-review-avatar">{(r.name||"").trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase()||"C"}</div><div><b>{r.name}</b><span className="pd-verified">Verified Customer</span>{stars(r.rating||5)}</div></div>
      <p>{r.text}</p>
    </div>)}
    {!sent&&!showForm&&<button type="button" className="pd-write-btn" onClick={()=>setShowForm(true)}>Write a Review</button>}
    {sent&&<p className="pd-review-thanks">Thank you for your review! It will appear here after a quick approval.</p>}
    {showForm&&!sent&&<div className="pd-review-form">
      <b>Write your review</b>
      <div className="pd-stars-pick">{[1,2,3,4,5].map(n=><button key={n} type="button" className={n<=form.rating?"on":""} onClick={()=>setForm({...form,rating:n})}>★</button>)}</div>
      <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name *" maxLength={60}/>
      <textarea value={form.text} onChange={e=>setForm({...form,text:e.target.value})} placeholder="Write your review *" maxLength={600} rows={3}/>
      <div className="pd-review-actions"><button type="button" className="pd-submit-btn" onClick={submitReview}>Submit Review</button><button type="button" className="pd-cancel-btn" onClick={()=>setShowForm(false)}>Cancel</button></div>
    </div>}
  </div>;
}

function ProductDetail({p,onBack,onAdd,onRentNow,offer}) {
  const [duration,setDuration] = useState(3);
  const [qty,setQty] = useState(1);
  const [activeTab,setActiveTab] = useState("description");
  const [activeGalleryImage,setActiveGalleryImage] = useState(p.image);
  // The product's main image + all extra images from the admin gallery
  // (duplicates removed) — no images from other equipments.
  const galleryImages = [...new Set([p.image, ...(p.images || [])].filter(Boolean))];

  useEffect(() => {
    setActiveGalleryImage(p.image);
  }, [p.id, p.image]);

  // Mobile gallery: swipe left/right to change photo, tap photo to open
  // the full-screen viewer (Amazon-style). Desktop zoom is untouched.
  const [viewerOpen,setViewerOpen]=useState(false);
  const touchStart=useRef(null);
  const showGalleryImage=(dir)=>{
    if(galleryImages.length<2) return;
    const i=galleryImages.indexOf(activeGalleryImage);
    setActiveGalleryImage(galleryImages[(i+dir+galleryImages.length)%galleryImages.length]);
  };
  const onGalleryTouchStart=(e)=>{const t=e.touches[0];touchStart.current={x:t.clientX,y:t.clientY};};
  const onGalleryTouchEnd=(e)=>{
    if(!touchStart.current) return;
    const t=e.changedTouches[0];
    const dx=t.clientX-touchStart.current.x;
    const dy=t.clientY-touchStart.current.y;
    touchStart.current=null;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){showGalleryImage(dx<0?1:-1);}
    else if(Math.abs(dx)<10&&Math.abs(dy)<10&&window.innerWidth<=760){setViewerOpen(true);}
  };
  const onViewerTouchEnd=(e)=>{
    if(!touchStart.current) return;
    const t=e.changedTouches[0];
    const dx=t.clientX-touchStart.current.x;
    const dy=t.clientY-touchStart.current.y;
    touchStart.current=null;
    if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)){showGalleryImage(dx<0?1:-1);}
  };

  // Prices entered by the admin are the source for the 3-month / 6-month options.
  // The 1-month option uses the monthly price; older products that do not have
  // the 3/6-month fields fall back to the existing base price.
  const baseRentalPrice = duration === 1
    ? Number(p.price)
    : duration === 3
      ? Number(p.price3Month || p.price * 3)
      : Number(p.price6Month || p.price * 6);

  const discountPct = getProductDiscount(p, offer);

  const pricePerRental = discountPct > 0
      ? Math.round(baseRentalPrice * (100 - discountPct) / 100)
      : baseRentalPrice;

  const decreaseQty = () => setQty(q => Math.max(1, q - 1));
  const increaseQty = () => setQty(q => q + 1);

  const stock = getStock(p);

  const rentalItem = {
    ...p,
    selectedDuration: duration,
    rentalMonths: duration,
    rentalPrice: pricePerRental
  };

  const handleAdd = () => {
    onAdd(rentalItem, duration, qty);
  };

  // Pre-Book: seedha order page. Naam mein date jodi hai taaki order, email aur admin sab mein dikhe
  const handlePreBook = () => {
    const when = stock.date ? `delivery from ${stock.date}` : "delivery date on call";
    onRentNow({...rentalItem, name:`${p.name} (Pre-Book, ${when})`, preBook:true, deliveryBy:stock.date||""}, duration, qty);
  };

  const handleRentNow = () => {
    onRentNow(rentalItem, duration, qty);
  };

  return (
    <main className="page detail-page">

      <button className="back-btn" onClick={onBack}>
        <Icon name="back" size={16}/> Back to Shop
      </button>

      <div className="detail">

        {/* SOFT-CARD PRODUCT GALLERY — Design 4 */}
        <div className={`detail-gallery design4-gallery${galleryImages.length < 2 ? " single" : ""}`}>
          {galleryImages.length > 1 && (<div className="detail-thumbs" aria-label="Product images">
            {galleryImages.map((src, index) => (
              <button type="button" key={src} className={`detail-thumb ${activeGalleryImage === src ? "active" : ""}`}
                onClick={() => setActiveGalleryImage(src)} aria-label={`View product image ${index + 1}`}>
                <img src={src} alt={`${p.name} view ${index + 1}`} />
              </button>
            ))}
          </div>)}
          <div className="detail-image-wrap">
            <span className="detail-popular-badge">Popular</span>
            <div className="detail-image" style={{touchAction:"pan-y"}} onTouchStart={onGalleryTouchStart} onTouchEnd={onGalleryTouchEnd} onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--zx",`${((e.clientX-r.left)/r.width)*100}%`);e.currentTarget.style.setProperty("--zy",`${((e.clientY-r.top)/r.height)*100}%`)}}>
  <img src={activeGalleryImage || p.image} alt={p.name}/>
</div>

            {galleryImages.length > 1 && <div className="gallery-dots" aria-label="Image selection">
              {galleryImages.map(src => <button key={src} type="button" className={activeGalleryImage === src ? "active" : ""} onClick={() => setActiveGalleryImage(src)} aria-label="Select image" />)}
            </div>}
          </div>
        </div>

        {viewerOpen&&createPortal(<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.92)",zIndex:9999,display:"flex",flexDirection:"column"}} role="dialog" aria-label="Product images">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 16px",color:"#fff"}}>
            <span style={{fontSize:"14px",fontWeight:700}}>{galleryImages.indexOf(activeGalleryImage)+1} / {galleryImages.length}</span>
            <button type="button" onClick={()=>setViewerOpen(false)} aria-label="Close image viewer" style={{background:"transparent",border:"1px solid #fff",color:"#fff",borderRadius:"50%",width:"36px",height:"36px",fontSize:"20px",cursor:"pointer"}}>×</button>
          </div>
          <div style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",minHeight:0,touchAction:"pan-y",position:"relative"}} onTouchStart={onGalleryTouchStart} onTouchEnd={onViewerTouchEnd}>
            <button type="button" onClick={()=>showGalleryImage(-1)} aria-label="Previous image" style={{position:"absolute",left:"8px",zIndex:2,background:"rgba(255,255,255,0.9)",border:"none",borderRadius:"50%",width:"38px",height:"38px",fontSize:"22px",cursor:"pointer"}}>‹</button>
            <img src={activeGalleryImage||p.image} alt={p.name} style={{maxWidth:"100%",maxHeight:"100%",objectFit:"contain"}}/>
            <button type="button" onClick={()=>showGalleryImage(1)} aria-label="Next image" style={{position:"absolute",right:"8px",zIndex:2,background:"rgba(255,255,255,0.9)",border:"none",borderRadius:"50%",width:"38px",height:"38px",fontSize:"22px",cursor:"pointer"}}>›</button>
          </div>
          <div style={{display:"flex",gap:"8px",overflowX:"auto",padding:"12px 16px 20px"}}>
            {galleryImages.map((src,index)=>(<button type="button" key={src} onClick={()=>setActiveGalleryImage(src)} aria-label={`View product image ${index+1}`} style={{flex:"0 0 auto",padding:0,border:activeGalleryImage===src?"2px solid #e31b23":"2px solid transparent",borderRadius:"8px",overflow:"hidden",cursor:"pointer",background:"transparent"}}><img src={src} alt={`${p.name} view ${index+1}`} style={{width:"64px",height:"64px",objectFit:"cover",display:"block"}}/></button>))}
          </div>
        </div>,document.body)}


        {/* RIGHT CONTENT */}
        <div className="detail-copy">

          <div className="detail-category">{p.category || "Gym Equipment"}</div>

          <div className="rating-large">
            ★★★★★
            <span>
              {p.rating} ({p.reviews} reviews)
            </span>
          </div>

          <h1>{p.name}</h1>

          <span className={`stock-badge ${stock.key}`}>{stock.label}</span>

          {p.maxWeight && (
            <div className="detail-weight">
              <span>Maximum User Weight</span>
              <b>{p.maxWeight} kg</b>
            </div>
          )}


          {/* PRICE */}
          <div className="detail-price">

            {discountPct > 0 && (
              <span className="detail-original-price">
                {money(baseRentalPrice)}
              </span>
            )}

            <strong className="detail-final-price">
              {money(pricePerRental)}
            </strong>

            <small>
              / {duration} month{duration === 1 ? "" : "s"}
            </small>

            {discountPct > 0 && (
                <span className="offer-badge offer-badge-small">
                  {discountPct}% OFF
                </span>
            )}

          </div>

          {/* GST LINES */}
          <div className="detail-gst-box">
            <div className="detail-gst-incl">
              <span>Including GST (18%)</span>
              <b>{money(Math.round(pricePerRental * 1.18))}</b>
            </div>
            <div className="detail-gst-excl">
              <span>Excluding GST</span>
              <span>{money(pricePerRental)}</span>
            </div>
            {discountPct > 0 && offer?.end && (
              <div className="gst-timer">⏰ Hurry! Offer ends {formatOfferEnd(offer.end)} (<OfferCountdown end={offer.end} /> left)</div>
            )}
          </div>


          {/* DELIVERY INFO PILLS */}
          <div className="delivery-pills">
            <span className="delivery-pill cod">💵 COD</span>
            <span className="delivery-pill ncr">📍 Free Delivery in NCR </span>
            <span className="delivery-pill fast">🚚 Delivery Within 48 Hours</span>

          </div>

          {/* stabilizer sirf treadmill ke saath */}
          {p.category==="Treadmills" && (
          <div className="stab-badge">
            <span className="stab-badge-icon">⚡</span>
            <span>STABILIZER FREE<small>Included with every rental</small></span>
          </div>
          )}

          <p className="detail-desc">
            {p.description}
          </p>


          {/* HIGHLIGHTS */}
          <div className="spec-pills">

            <span>✓ Multi-position</span>

            {p.maxWeight && (
              <span>
                ✓ Max user weight: {p.maxWeight} kg
              </span>
            )}

            <span>✓ Compact design</span>

          </div>


          {/* RENTAL DURATION */}
          <h4>Rental Duration</h4>

          <div className="duration-row">

            <button
              className={duration === 1 ? "chosen" : ""}
              onClick={() => setDuration(1)}
            >
              1 Month
            </button>

            <button
              className={duration === 3 ? "chosen" : ""}
              onClick={() => setDuration(3)}
            >
              3 Months
            </button>

            <button
              className={duration === 6 ? "chosen" : ""}
              onClick={() => setDuration(6)}
            >
              6 Months
            </button>

          </div>


          {/* QUANTITY + CART */}
          <div className="detail-actions">

            <div className="detail-rent-actions">
              {stock.canRent ? (<>
              <button
                className="dark-btn detail-rent-now"
                onClick={handleRentNow}
              >
                Rent Now
                <Icon name="arrow" size={17}/>
              </button>

              <button
                className="outline-btn detail-add-cart"
                onClick={handleAdd}
              >
                Add to Cart
              </button>
              </>) : (
                <button className="dark-btn detail-rent-now" disabled={stock.key!=="returning"} onClick={handlePreBook}>
                  {stock.key==="returning" ? "Pre-Book" : stock.label}
                </button>
              )}
            </div>

          </div>


        </div>
      </div>

      {/* FULL-WIDTH DETAILS BELOW THE IMAGE AND PRODUCT PANEL */}
      <section className="detail-lower-panel">
          {/* TABS */}
          <div className="tabs">

            <button
              type="button"
              className={activeTab === "description" ? "active" : ""}
              onClick={(e) => { e.preventDefault(); setActiveTab("description"); }}
            >
              Description
            </button>

            <button
              type="button"
              className={activeTab === "specifications" ? "active" : ""}
              onClick={(e) => { e.preventDefault(); setActiveTab("specifications"); }}
            >
              Specifications
            </button>

            <button
              type="button"
              className={activeTab === "reviews" ? "active" : ""}
              onClick={(e) => { e.preventDefault(); setActiveTab("reviews"); }}
            >
              Reviews
            </button>

          </div>


          {/* TAB CONTENT */}
          <div className="tab-copy">

            {activeTab === "description" && (
              <>
                <h3>About this equipment</h3>

                <p>
                  {p.description}
                </p>

                {p.details?.length ? (
                  <ul className="detail-spec-list">
                    {p.details.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                ) : (
                  <p>
                    This equipment is designed for comfortable,
                    reliable workouts at home. It is maintained
                    before every rental and delivered ready to use.
                  </p>
                )}
              </>
            )}


            {activeTab === "specifications" && (
              <div className="detail-specifications">

                <div>
                  <span>Equipment</span>
                  <b>{p.name}</b>
                </div>

                <div>
                  <span>Category</span>
                  <b>{p.category}</b>
                </div>

                {p.maxWeight && (
                  <div>
                    <span>Maximum User Weight</span>
                    <b>{p.maxWeight} kg</b>
                  </div>
                )}

                <div>
                  <span>Rental Options</span>
                  <b>1 Month / 3 Months / 6 Months</b>
                </div>

                <div>
                  <span>Rating</span>
                  <b>★ {p.rating}/5</b>
                </div>

                {(p.specs||[]).map((x,i)=>(
                  <div key={i}>
                    <span>{x.label}</span>
                    <b>{x.value}</b>
                  </div>
                ))}

              </div>
            )}


            {activeTab === "reviews" && <ProductReviews p={p}/>}

          </div>

      </section>
    </main>
  );
}

function Cart({items,setItems,onCheckout,onClose}) {

  const getRentalPrice = (item) => {
    if (item.rentalPrice != null) return Number(item.rentalPrice);
    if (item.rentalMonths === 1) return Number(item.price);
    if (item.rentalMonths === 3) return Number(item.price3Month || item.price * 3);
    if (item.rentalMonths === 6) return Number(item.price6Month || item.price * 6);
    return Number(item.price);
  };

  const total = items.reduce(
    (s, i) => s + getRentalPrice(i) * i.qty,
    0
  );

  const update=(key,delta)=>
    setItems(
      items.map(i =>
        i.key===key
          ? {...i,qty:Math.max(1,i.qty+delta)}
          : i
      )
    );

  return (
    <div
      className="modal-backdrop"
      onMouseDown={e=>e.target===e.currentTarget&&onClose()}
    >
      <aside className="cart-drawer">

        <div className="drawer-head">
          <div>
            <span className="section-kicker">YOUR ORDER</span>
            <h2>Your Cart ({items.length})</h2>
          </div>

          <button className="icon-btn" onClick={onClose}>
            <Icon name="close"/>
          </button>
        </div>

        {items.length===0 ?

          <div className="empty">
            <div>🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add some equipment to start your rental.</p>
            <button className="outline-btn" style={{width:"100%",padding:"12px",marginTop:"16px"}} onClick={onClose}>← Back</button>

          </div>

        :

          <>
            <div className="cart-items">

              {items.map(i=>
                <div className="cart-item" key={i.key}>

                  <img src={i.image} alt={i.name}/>

                  <div className="cart-item-copy">

                    <b>{i.name}</b>

                    <span>{i.meta}</span>

                    <strong>
                      {money(getRentalPrice(i))}
                    </strong>

                    <small>
                      {i.rentalMonths === 1
                        ? "1 month rental"
                        : i.rentalMonths === 3
                        ? "3 month rental"
                        : i.rentalMonths === 6
                        ? "6 month rental"
                        : "Rental"}
                    </small>

                    <div className="mini-qty">
                      <button onClick={()=>update(i.key,-1)}>
                        -
                      </button>

                      <span>{i.qty}</span>

                      <button onClick={()=>update(i.key,1)}>
                        +
                      </button>
                    </div>

                  </div>

                  <button
                    className="trash"
                    onClick={()=>setItems(
                      items.filter(x=>x.key!==i.key)
                    )}
                  >
                    <Icon name="trash" size={16}/>
                  </button>

                </div>
              )}

            </div>

            <div className="cart-summary">

              <div>
                <span>Subtotal</span>
                <b>{money(total)}</b>
              </div>

              <div>
                <span>Delivery</span>
                <b>FREE</b>
              </div>

              <hr/>

              <div className="total">
                <span>Total Amount</span>
                <b>{money(total)}</b>
              </div>

            <button className="outline-btn" style={{width:"100%",padding:"12px",marginBottom:"10px"}} onClick={onClose}>← Back</button>
<button className="dark-btn full" onClick={onCheckout}>Proceed to Checkout <Icon name="arrow" size={17}/></button>


            </div>
          </>
        }

      </aside>
    </div>
  );
}

function Auth({mode,setMode,onClose,onLogin}) {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [showPass,setShowPass]=useState(false);
  const [error,setError]=useState("");

  const validEmail=(value)=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value.trim());

  const submit=async e=>{
    e.preventDefault();
    setError("");
    const cleanEmail=email.trim().toLowerCase();

    if(!validEmail(cleanEmail)){
      setError("Please enter a valid email address.");
      return;
    }

    if(!pass || pass.length<6){
      setError("Password must be at least 6 characters.");
      return;
    }

    const users=getStorage("fitrent_users",[]);

    if(mode==="signup"){
      if(!name.trim()){
        setError("Please enter your full name.");
        return;
      }
      if(users.some(u=>(u.email||"").toLowerCase()===cleanEmail)){
        setError("An account with this email already exists. Please login.");
        return;
      }
      const newUser={
        id:Date.now(),
        name:name.trim(),
        email:cleanEmail,
        password:pass
      };
      // Try the backend first: if the account already exists on the backend, do not create a duplicate.
      // If the backend is offline, the local save is enough; admin migration will move it to the backend later.
      const backendSignup = await callApi("POST", `${API_URL}/api/auth/register`, { name: newUser.name, email: newUser.email, password: newUser.password }, false);
      if (backendSignup && backendSignup.status === 409) {
        setError("An account with this email already exists. Please login.");
        return;
      }
      localStorage.setItem("fitrent_users",JSON.stringify([...users,newUser]));
      // Do not auto-login after signup. Keep the auth modal open and
      // require the user to explicitly log in with the newly registered
      // email/password. This is especially important when Rent Now was
      // clicked by a guest: pendingRent remains intact until login succeeds.
      setName("");
      setPass("");
      setEmail(cleanEmail);
      setMode("login");
      setError("Account created successfully. Please login with your registered email and password.");
      return;
    }

    // Try backend login first — an account created on another device works through this too.
    const backendLogin = await callApi("POST", `${API_URL}/api/auth/login`, { email: cleanEmail, password: pass }, false);
    if (backendLogin && backendLogin.ok && backendLogin.data) {
      const bu = backendLogin.data;
      const localAccount = users.find(u=>(u.email||"").toLowerCase()===cleanEmail);
      if (!localAccount) {
        localStorage.setItem("fitrent_users", JSON.stringify([...users, { id: bu._id || Date.now(), name: bu.name, email: bu.email, password: pass }]));
      } else if (localAccount.password !== pass) {
        localStorage.setItem("fitrent_users", JSON.stringify(users.map(u=>(u.email||"").toLowerCase()===cleanEmail ? { ...u, password: pass } : u)));
      }
      onLogin({ name: bu.name || cleanEmail.split("@")[0], email: bu.email });
      return;
    }
    const account=users.find(u=>(u.email||"").toLowerCase()===cleanEmail && u.password===pass);
    if(!account){
      setError("Incorrect email or password. Please use the email and password from your registered account.");
      return;
    }
    onLogin({name:account.name||cleanEmail.split("@")[0],email:account.email});
  };

  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="auth-card">
    <button className="modal-close" onClick={onClose}><Icon name="close"/></button>
    <Logo/><span className="section-kicker">{mode==="login"?"WELCOME BACK":"JOIN INHOUSEGYM"}</span><h2>{mode==="login"?"Login to your account":"Create your account"}</h2>
    <form onSubmit={submit} autoComplete="off">
    {mode==="signup"&&<label>Full Name *<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your full name" required/></label>}
  <label>Email Address<input type="email" name="customer-email" value={email} onChange={e=>{setEmail(e.target.value);setError("")}} onBlur={()=>email && !validEmail(email) && setError("Please enter a valid email address.")} onFocus={e=>e.currentTarget.removeAttribute("readonly")} placeholder="you@example.com" autoComplete="off" readOnly required/></label>
    <label>Password
      <div className="password-field">
        <input
          type={showPass ? "text" : "password"}
          name="customer-password"
          value={pass}
          onChange={e=>{setPass(e.target.value);setError("")}}
          onFocus={e=>e.currentTarget.removeAttribute("readonly")}
          placeholder="Enter your password"
          autoComplete="new-password"
          minLength={6}
          readOnly
          required
        />
        <button
          type="button"
          className="password-toggle"
          onClick={()=>setShowPass(v=>!v)}
          aria-label={showPass ? "Hide password" : "Show password"}
          title={showPass ? "Hide password" : "Show password"}
        >
          {showPass ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M2.2 12s3.5-5.5 9.8-5.5S21.8 12 21.8 12 18.3 17.5 12 17.5 2.2 12 2.2 12Z"/>
              <circle cx="12" cy="12" r="2.8"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 3l18 18"/>
              <path d="M9.9 6.8A10.7 10.7 0 0 1 12 6.5c6.3 0 9.8 5.5 9.8 5.5a17.8 17.8 0 0 1-3.1 3.4"/>
              <path d="M6.1 9.1A17.5 17.5 0 0 0 2.2 12S5.7 17.5 12 17.5c1.2 0 2.3-.2 3.3-.6"/>
            </svg>
          )}
        </button>
      </div>
    </label>
    {error&&<div className={error.startsWith("Account created successfully")?"auth-success":"auth-error"}>{error}</div>}

    {mode==="login"&&<div className="auth-options"><label className="check"><input type="checkbox"/> Remember me</label><button
  type="button"
  onClick={() => setMode("forgot")}
>
  Forgot password?
</button></div>}
    <button className="dark-btn full" type="submit">{mode==="login"?"Login":"Create Account"} <Icon name="arrow" size={16}/></button>
    </form>
    <div className="auth-switch">{mode==="login"?"Don't have an account?":"Already have an account?"} <button type="button" onClick={()=>{setError("");setMode(mode==="login"?"signup":"login")}}>{mode==="login"?"Sign Up":"Login"}</button></div>
    <button type="button" className="outline-btn" style={{width:"100%",padding:"12px",marginTop:"12px"}} onClick={onClose}>← Back</button>

    <div className="demo-note">Your account is saved on the server, so you can log in from any device.</div>
  </div></div>;
}

// ---------- Delivery details: styles, icons, form, popup and "Add details" card ----------
const DELIVERY_CSS = `
.ddf-overlay{position:fixed;inset:0;z-index:100000;background:rgba(15,23,42,.62);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(3px);animation:ddfFade .18s ease}
.ddf-modal{width:100%;max-width:580px;max-height:92vh;display:flex;flex-direction:column;background:#f6f7f9;border-radius:20px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.35);animation:ddfPop .22s ease;font-family:inherit;text-align:left;color:#111}
.ddf-head{position:relative;padding:22px 24px 20px;color:#fff;background:linear-gradient(135deg,#e31b23 0%,#a3121a 100%);flex:none}
.ddf-head h2{margin:6px 0 0;font-size:21px;line-height:1.25;font-weight:800;color:#fff;font-family:inherit;letter-spacing:0}
.ddf-head p{margin:6px 0 0;font-size:13px;line-height:1.5;color:rgba(255,255,255,.88)}
.ddf-kicker{font-size:11px;letter-spacing:.14em;font-weight:700;opacity:.85}
.ddf-pill{display:inline-block;margin-top:12px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);border-radius:999px;padding:4px 12px;font-size:12px;font-weight:600}
.ddf-x{position:absolute;top:14px;right:14px;width:34px;height:34px;border-radius:50%;border:none;background:rgba(255,255,255,.18);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}
.ddf-x:hover{background:rgba(255,255,255,.32)}
.ddf-scroll{overflow-y:auto;flex:1;padding:16px 16px 0}
.ddf-card{background:#fff;border:1px solid #eceef2;border-radius:16px;padding:16px;margin-bottom:12px;box-shadow:0 1px 2px rgba(16,24,40,.04)}
.ddf-ch{display:flex;gap:12px;align-items:center;margin-bottom:12px}
.ddf-ic{width:38px;height:38px;border-radius:11px;background:#fff1f1;color:#e31b23;display:flex;align-items:center;justify-content:center;flex:none}
.ddf-ct{font-size:14px;font-weight:800;color:#111;line-height:1.2}
.ddf-cs{font-size:12px;color:#6b7280;margin-top:3px;line-height:1.4}
.ddf-lbl{display:block;font-size:12px;font-weight:700;color:#374151;margin:14px 0 6px}
.ddf-in{width:100%;box-sizing:border-box;padding:12px 14px;border:1.5px solid #e5e7eb;border-radius:10px;font-size:14px;font-family:inherit;background:#fff;color:#111;transition:border-color .15s,box-shadow .15s}
.ddf-in:focus{outline:none;border-color:#e31b23;box-shadow:0 0 0 3px rgba(227,27,35,.12)}
.ddf-grid{display:grid;gap:8px}
.ddf-opt{border:1.5px solid #e5e7eb;background:#fff;border-radius:12px;padding:11px 8px;cursor:pointer;font-family:inherit;text-align:center;color:#374151;transition:all .15s;display:flex;flex-direction:column;align-items:center;gap:3px;line-height:1.25}
.ddf-opt:hover{border-color:#e31b23}
.ddf-opt.on{border-color:#e31b23;background:#fff5f5;color:#e31b23;box-shadow:0 0 0 3px rgba(227,27,35,.08)}
.ddf-opt b{font-size:13px;font-weight:700}
.ddf-opt span{font-size:11px;opacity:.75}
.ddf-loc{width:100%;display:flex;align-items:center;gap:12px;padding:13px 14px;border-radius:12px;border:1.5px dashed #93c5fd;background:#eff6ff;color:#1d4ed8;cursor:pointer;font-family:inherit;text-align:left;transition:background .15s}
.ddf-loc:hover{background:#dbeafe}
.ddf-loc b{display:block;font-size:14px;font-weight:700}
.ddf-loc span{display:block;font-size:12px;opacity:.8;margin-top:1px}
.ddf-locok{display:flex;align-items:center;gap:12px;padding:13px 14px;border-radius:12px;border:1.5px solid #86efac;background:#f0fdf4;color:#15803d}
.ddf-locok b{display:block;font-size:14px}
.ddf-locok span{display:block;font-size:12px;margin-top:1px;color:#166534}
.ddf-locok a{color:#1d4ed8;font-weight:600}
.ddf-link{background:none;border:none;color:#e31b23;font-weight:700;font-size:12px;cursor:pointer;padding:0;font-family:inherit}
.ddf-err{margin:4px 0 12px;padding:10px 12px;border-radius:10px;background:#fef2f2;border:1px solid #fecaca;color:#b91c1c;font-size:12.5px;line-height:1.5}
.ddf-hint{font-size:11.5px;color:#9ca3af;margin-top:8px;line-height:1.5;display:flex;gap:6px;align-items:flex-start}
.ddf-foot{position:sticky;bottom:0;margin:0 -16px;padding:14px 16px 16px;background:linear-gradient(180deg,rgba(246,247,249,0),#f6f7f9 28%)}
.ddf-primary{width:100%;padding:14px;border:none;border-radius:12px;background:#e31b23;color:#fff;font-weight:800;font-size:15px;cursor:pointer;font-family:inherit;box-shadow:0 8px 20px rgba(227,27,35,.28);display:flex;align-items:center;justify-content:center;gap:8px;transition:background .15s,transform .05s}
.ddf-primary:hover{background:#c8151c}
.ddf-primary:active{transform:translateY(1px)}
.ddf-primary:disabled{opacity:.7;cursor:wait}
.ddf-dark{background:#111;box-shadow:none}
.ddf-dark:hover{background:#000}
.ddf-done{text-align:center;padding:26px 18px 30px}
.ddf-done h3{margin:14px 0 6px;font-size:19px;font-weight:800;color:#111;font-family:inherit}
.ddf-done p{margin:0 auto 18px;max-width:380px;font-size:13.5px;line-height:1.6;color:#4b5563}
.ddf-tick{width:64px;height:64px;border-radius:50%;background:#dcfce7;color:#16a34a;display:flex;align-items:center;justify-content:center;margin:0 auto}
.ddf-spin{width:18px;height:18px;border:2.5px solid #bfdbfe;border-top-color:#2563eb;border-radius:50%;animation:ddfSpin .8s linear infinite;flex:none}
.ddf-cta{margin:0 0 14px;padding:14px 16px;border-radius:14px;border:1px solid #fecaca;background:linear-gradient(135deg,#fff5f5 0%,#fff 70%);display:flex;align-items:center;gap:14px;text-align:left}
.ddf-cta.ok{border-color:#bbf7d0;background:linear-gradient(135deg,#f0fdf4 0%,#fff 70%)}
.ddf-cta-ic{width:44px;height:44px;border-radius:12px;background:#e31b23;color:#fff;display:flex;align-items:center;justify-content:center;flex:none}
.ddf-cta.ok .ddf-cta-ic{background:#16a34a}
.ddf-cta-t{font-size:14px;font-weight:800;color:#111;line-height:1.3}
.ddf-cta-s{font-size:12px;color:#6b7280;margin-top:2px;line-height:1.45}
.ddf-cta-b{flex:none;border:none;border-radius:10px;background:#e31b23;color:#fff;font-weight:700;font-size:13px;padding:10px 14px;cursor:pointer;font-family:inherit;white-space:nowrap}
.ddf-cta-b:hover{background:#c8151c}
.ddf-cta.ok .ddf-cta-b{background:#fff;color:#15803d;border:1.5px solid #86efac}
@keyframes ddfFade{from{opacity:0}to{opacity:1}}
@keyframes ddfPop{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}
@keyframes ddfSpin{to{transform:rotate(360deg)}}
@media (max-width:520px){
  .ddf-overlay{padding:0;align-items:flex-end}
  .ddf-modal{max-height:94vh;border-radius:20px 20px 0 0}
  .ddf-head{padding:20px 18px 18px}
  .ddf-cta{flex-wrap:wrap}
  .ddf-cta-b{width:100%}
}
`;

const DELIVERY_ICONS = {
  pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0116 0z"/><circle cx="12" cy="10" r="3"/>',
  locate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
  calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  building:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  chat:'<path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  sunrise:'<path d="M17 18a5 5 0 00-10 0M12 2v7M4.22 10.22l1.42 1.42M1 18h2M21 18h2M18.36 11.64l1.42-1.42M23 22H1M8 6l4-4 4 4"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  sunset:'<path d="M17 18a5 5 0 00-10 0M12 9V2M4.22 10.22l1.42 1.42M1 18h2M21 18h2M18.36 11.64l1.42-1.42M23 22H1M16 5l-4 4-4-4"/>',
  check:'<path d="M20 6L9 17l-5-5"/>',
  truck:'<rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
  close:'<path d="M18 6L6 18M6 6l12 12"/>',
  send:'<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>'
};
function DIcon({name,size=18}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{__html:DELIVERY_ICONS[name]||""}}/>;
}

const DELIVERY_DAYS=[
  {v:"Weekdays (Mon-Fri)",t:"Weekdays",s:"Mon - Fri"},
  {v:"Weekends (Sat-Sun)",t:"Weekends",s:"Sat - Sun"},
  {v:"Any day",t:"Any day",s:"No preference"}
];
const DELIVERY_SLOTS=[
  {v:"Anytime",t:"Anytime",s:"I am flexible",i:"clock"},
  {v:"First Half (9 AM - 2 PM)",t:"First Half",s:"9 AM - 2 PM",i:"sunrise"},
  {v:"Second Half (2 PM - 8 PM)",t:"Second Half",s:"2 PM - 8 PM",i:"sunset"}
];

function DCard({icon,title,sub,children}) {
  return <section className="ddf-card">
    <div className="ddf-ch"><div className="ddf-ic"><DIcon name={icon} size={19}/></div><div><div className="ddf-ct">{title}</div>{sub&&<div className="ddf-cs">{sub}</div>}</div></div>
    {children}
  </section>;
}

function DeliveryDetailsForm({orderNo,info,initial,onSaved,onDone,preBook}) {
  const ini=initial||{};
  const editing=!!initial;
  const [loc,setLoc]=useState(ini.loc||null);
  const [locState,setLocState]=useState(ini.loc?"ok":"idle"); // idle | loading | ok | error
  const [locMsg,setLocMsg]=useState("");
  const [landmark,setLandmark]=useState(ini.landmark||"");
  const [dayPref,setDayPref]=useState(ini.dayPref||"Any day");
  const [slot,setSlot]=useState(ini.slot||"Anytime");
  const [floor,setFloor]=useState(ini.floor||"Ground floor");
  const [lift,setLift]=useState(ini.lift&&ini.lift!=="Not applicable"?ini.lift:"Lift available");
  const [altPhone,setAltPhone]=useState(ini.altPhone||"");
  const [note,setNote]=useState(ini.note||"");
  const [status,setStatus]=useState("idle"); // idle | sending | sent
  const [sentCount,setSentCount]=useState(0);
  const [err,setErr]=useState("");

  const getLocation=()=>{
    if(!navigator.geolocation){setLocState("error");setLocMsg("Your browser does not support location. Please type a landmark below.");return;}
    setLocState("loading");setLocMsg("");
    navigator.geolocation.getCurrentPosition(
      pos=>{
        const c=pos.coords;
        setLoc({lat:c.latitude.toFixed(6),lng:c.longitude.toFixed(6),acc:Math.round(c.accuracy)});
        setLocState("ok");
      },
      e=>{
        setLocState("error");
        setLocMsg(e&&e.code===1?"Location access is blocked. Please turn on Location on your device and allow it for this site in your browser, or type a landmark below.":"Could not get your location. Please try again, or type a landmark below.");
      },
      {enableHighAccuracy:true,timeout:15000,maximumAge:0}
    );
  };

  const submit=async()=>{
    setErr("");
    if(altPhone&&!/^[6-9]\d{9}$/.test(altPhone)){setErr("Please enter a valid 10 digit alternate number, or leave it empty.");return;}
    setStatus("sending");
    const ok=await sendDeliveryDetails({
      is_update:editing||sentCount>0,
      order:(orderNo||"")+(preBook?` (PRE-BOOK - ${preBook})`:""), // admin ki email me bhi dikhe
      customer_name:(info&&info.name)||"Customer",
      customer_email:(info&&info.email)||"Not Available",
      phone:(info&&info.phone)||"Not Available",
      delivery_address:[info&&info.address,info&&info.city,info&&info.pin].filter(Boolean).join(", ")||"Not Available",
      location_link:loc?`https://www.google.com/maps?q=${loc.lat},${loc.lng}`:"Not shared",
      latitude:loc?loc.lat:"Not shared",
      longitude:loc?loc.lng:"Not shared",
      location_accuracy:loc?`about ${loc.acc} m`:"Not shared",
      landmark:landmark.trim()||"Not provided",
      day_pref:dayPref,
      time_slot:slot,
      floor:floor,
      lift:floor==="Ground floor"?"Not applicable":lift,
      alt_phone:altPhone||"Not provided",
      customer_note:note.trim()||"No message"
    });
    if(ok){
      const prefs={loc,landmark:landmark.trim(),dayPref,slot,floor,lift:floor==="Ground floor"?"Not applicable":lift,altPhone,note:note.trim(),savedAt:new Date().toISOString()};
      saveDeliveryPrefs(orderNo,prefs);
      setSentCount(c=>c+1);
      setStatus("sent");
      if(onSaved) onSaved(prefs);
    }
    else{setStatus("idle");setErr("Could not send right now. Please try again, or call us at +91 98714 82091.");}
  };

  if(status==="sent") return <div className="ddf-scroll"><div className="ddf-card ddf-done">
    <div className="ddf-tick"><DIcon name="check" size={32}/></div>
    <h3>{sentCount>1||editing?"Delivery details updated":"Delivery details sent"}</h3>
    <p>Thank you! Our team has received your delivery preferences and will call you to confirm the delivery time.</p>
    {preBook&&<div className="pb-note"><span className="pb-badge">PRE-BOOK</span> {preBook}</div>}
    {onDone&&<button type="button" className="ddf-primary ddf-dark" onClick={onDone}>Done</button>}
    <div style={{marginTop:"12px"}}><button type="button" className="ddf-link" onClick={()=>setStatus("idle")}>Edit and send again</button></div>
  </div></div>;

  return <>
    <div className="ddf-scroll">
      <DCard icon="pin" title="Delivery location" sub="Tap the button while you are at the delivery address.">
        {locState==="ok"&&loc
          ? <div className="ddf-locok">
              <DIcon name="check" size={22}/>
              <div style={{flex:1}}><b>Location captured</b><span>Accuracy about {loc.acc} m {"\u00B7"} <a href={`https://www.google.com/maps?q=${loc.lat},${loc.lng}`} target="_blank" rel="noopener noreferrer">View on map</a></span></div>
              <button type="button" className="ddf-link" onClick={getLocation}>Refresh</button>
            </div>
          : <button type="button" className="ddf-loc" onClick={getLocation} disabled={locState==="loading"}>
              {locState==="loading"?<div className="ddf-spin"/>:<DIcon name="locate" size={22}/>}
              <div><b>{locState==="loading"?"Getting your location...":"Use my current location"}</b><span>{locState==="loading"?"Please allow location access if your browser asks":"We will pin your exact spot on the map"}</span></div>
            </button>}
        {locState==="error"&&<div className="ddf-err" style={{marginTop:"10px",marginBottom:0}}>{locMsg}</div>}
        <label className="ddf-lbl">Landmark near your address</label>
        <input className="ddf-in" value={landmark} onChange={e=>setLandmark(e.target.value)} maxLength={120} placeholder="e.g. Near City Mall, opposite Gate 2"/>
        <div className="ddf-hint"><span style={{marginTop:"1px",flex:"none"}}><DIcon name="lock" size={12}/></span><span>Your location is used only to deliver your order.</span></div>
      </DCard>

      <DCard icon="calendar" title="Delivery schedule" sub="Tell us when someone will be home to receive it.">
        <label className="ddf-lbl" style={{marginTop:0}}>Preferred days</label>
        <div className="ddf-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
          {DELIVERY_DAYS.map(o=><button type="button" key={o.v} className={"ddf-opt"+(dayPref===o.v?" on":"")} onClick={()=>setDayPref(o.v)}><b>{o.t}</b><span>{o.s}</span></button>)}
        </div>
        <label className="ddf-lbl">Preferred time slot</label>
        <div className="ddf-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
          {DELIVERY_SLOTS.map(o=><button type="button" key={o.v} className={"ddf-opt"+(slot===o.v?" on":"")} onClick={()=>setSlot(o.v)}><DIcon name={o.i} size={20}/><b>{o.t}</b><span>{o.s}</span></button>)}
        </div>
      </DCard>

      <DCard icon="building" title="Property details" sub="Helps our team bring the equipment safely to your room.">
        <label className="ddf-lbl" style={{marginTop:0}}>Which floor is the equipment going to?</label>
        <select className="ddf-in" value={floor} onChange={e=>setFloor(e.target.value)}>
          {["Ground floor","1st floor","2nd floor","3rd floor","4th floor or above"].map(f=><option key={f} value={f}>{f}</option>)}
        </select>
        {floor!=="Ground floor"&&<>
          <label className="ddf-lbl">Is there a lift?</label>
          <div className="ddf-grid" style={{gridTemplateColumns:"repeat(2,1fr)"}}>
            {[{v:"Lift available",t:"Lift available",s:"Easy to carry up"},{v:"No lift (stairs only)",t:"No lift",s:"Stairs only"}].map(o=><button type="button" key={o.v} className={"ddf-opt"+(lift===o.v?" on":"")} onClick={()=>setLift(o.v)}><b>{o.t}</b><span>{o.s}</span></button>)}
          </div>
        </>}
      </DCard>

      <DCard icon="chat" title="Contact and notes" sub="Optional, but it makes the delivery smoother.">
        <label className="ddf-lbl" style={{marginTop:0}}>Alternate contact number</label>
        <input className="ddf-in" inputMode="numeric" value={altPhone} onChange={e=>setAltPhone(e.target.value.replace(/\D/g,"").slice(0,10))} placeholder="10 digit mobile number"/>
        <label className="ddf-lbl">Anything else you want to tell us?</label>
        <textarea className="ddf-in" style={{minHeight:"84px",resize:"vertical"}} value={note} onChange={e=>setNote(e.target.value)} maxLength={500} placeholder="e.g. Please call before arriving, narrow staircase, society gate pass needed..."/>
        <div style={{fontSize:"11px",color:"#9ca3af",textAlign:"right",marginTop:"4px"}}>{note.length}/500</div>
      </DCard>

      <div className="ddf-foot">
        {err&&<div className="ddf-err">{err}</div>}
        <button type="button" className="ddf-primary" onClick={submit} disabled={status==="sending"}>
          {status==="sending"?<><div className="ddf-spin" style={{borderColor:"rgba(255,255,255,.4)",borderTopColor:"#fff"}}/>Sending...</>:<><DIcon name="send" size={17}/>{editing||sentCount>0?"Update Delivery Details":"Send Delivery Details"}</>}
        </button>
      </div>
    </div>
  </>;
}

// Popup shell (rendered into document.body so it always sits above other popups)
function DeliveryModalShell({orderNo,info,subtitle,onClose,onSaved}) {
  const [initial]=useState(()=>getDeliveryPrefs(orderNo)); // read once, so the first send still says "sent"
  useEffect(()=>{
    const onKey=e=>{if(e.key==="Escape")onClose();};
    document.addEventListener("keydown",onKey);
    return ()=>document.removeEventListener("keydown",onKey);
  },[]);
  const pb=parsePreBook(subtitle);
  return createPortal(
    <div className="ddf-overlay" onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
      <style>{DELIVERY_CSS}</style>
      <div className="ddf-modal" role="dialog" aria-modal="true" aria-label="Delivery details">
        <div className="ddf-head">
          <button type="button" className="ddf-x" onClick={onClose} aria-label="Close"><DIcon name="close" size={18}/></button>
          <div className="ddf-kicker">{pb.pre?"PRE-BOOK \u00B7 DELIVERY DETAILS":"DELIVERY DETAILS"}</div>
          <h2>{initial?"Update your delivery details":"Where and when should we deliver?"}</h2>
          <p>{pb.clean?pb.clean+". ":""}{initial?"Your last saved details are filled in. Change anything and send the latest version.":"Share your location and timing so our team can plan a smooth delivery."}</p>
          {orderNo?<span className="ddf-pill">Order #{orderNo}</span>:null}
          {pb.pre&&<span className="ddf-pill ddf-prepill">PRE-BOOK {"\u00B7"} {preBookWhen(pb.date)}</span>}
        </div>
        <DeliveryDetailsForm orderNo={orderNo} preBook={pb.pre?preBookWhen(pb.date):""} info={info} initial={initial} onSaved={onSaved} onDone={onClose}/>
      </div>
    </div>,
    document.body
  );
}

// Used on My Rentals
function DeliveryDetailsModal({r,user,onClose,onSaved}) {
  const info={
    name:r.customerName||(user&&user.name)||"Customer",
    email:r.contactEmail||r.customerEmail||(user&&user.email)||"",
    phone:r.customerPhone||"",
    address:r.customerAddress||"",
    city:r.customerCity||"",
    pin:r.customerPin||""
  };
  return <DeliveryModalShell orderNo={r.order} info={info} subtitle={r.name} onClose={onClose} onSaved={onSaved}/>;
}

// Small card on the "Order Confirmed" popup: one tap opens the form above
function DeliveryCta({orderNo,info}) {
  const [open,setOpen]=useState(false);
  const [saved,setSaved]=useState(!!getDeliveryPrefs(orderNo));
  const names=((info&&info.items)||[]).map(i=>i.name).filter(Boolean).join(", ");
  return <>
    <style>{DELIVERY_CSS}</style>
    <div className={"ddf-cta"+(saved?" ok":"")}>
      <div className="ddf-cta-ic"><DIcon name={saved?"check":"truck"} size={22}/></div>
      <div style={{flex:1,minWidth:0}}>
        <div className="ddf-cta-t">{saved?"Delivery details shared":"Help us deliver faster"}</div>
        <div className="ddf-cta-s">{saved?"Our team has your details. You can edit them anytime.":"Share your location and preferred delivery time. It takes about a minute."}</div>
      </div>
      <button type="button" className="ddf-cta-b" onClick={()=>setOpen(true)}>{saved?"Edit details":"Add details"}</button>
    </div>
    {open&&<DeliveryModalShell orderNo={orderNo} info={info} subtitle={names} onClose={()=>setOpen(false)} onSaved={()=>setSaved(true)}/>}
  </>;
}

function OrderSuccess({orderNo,info,onRentals,onHome,syncFailed}) {
  const colors=["#14503a","#2f9e6b","#f2c14e","#8fd3ae","#e07a3f","#ffffff"];
  const items=(info&&info.items)||[];
  const preItems=items.map(it=>parsePreBook(it.name)).filter(x=>x.pre);
  const allPre=preItems.length>0&&preItems.length===items.length;
  const firstName=((info&&info.name)||"").trim().split(/\s+/)[0];
  const email=(info&&info.email)||"";
  const isGmail=/@(gmail|googlemail)\.com$/i.test(email);
  // Payment breakdown (falls back to calculating it if a value is missing)
  const rentAmt=Number(info&&info.rent)||items.reduce((t,it)=>t+(Number(it.price)||0),0);
  const discAmt=Number(info&&info.discount)||0;
  const gstAmt=Number(info&&info.gst)>0?Number(info.gst):Math.round(Math.max(0,rentAmt-discAmt)*18/100);
  const totalAmt=Number(info&&info.total)||(Math.max(0,rentAmt-discAmt)+gstAmt);
  return <div className="modal-backdrop"><div className={"order-success-card os-card"+(preItems.length?" os-pre":"")}>
    <div className="os-hero">
    <div className="confetti-wrap">{Array.from({length:18}).map((_,i)=><span key={i} className="confetti-piece" style={{left:`${(i*53)%100}%`,animationDelay:`${(i%9)*0.18}s`,background:colors[i%colors.length]}}/>)}</div>
    <div className="os-check"><DIcon name="check" size={36}/></div>
    {preItems.length>0&&<div className="os-preflag">{allPre?"PRE-BOOK ORDER":"INCLUDES PRE-BOOK ITEM"}</div>}
    <h2>{allPre?"Pre-Booking Confirmed!":"Order Confirmed!"}</h2>
    {orderNo&&<p className="order-success-no">Order #{orderNo}</p>}
    <p className="os-thanks">
      {firstName?`Thank you for choosing InHouseGym, ${firstName}.`:"Thank you for choosing InHouseGym."} {syncFailed?"Your order has been received.":"Your order is confirmed."}
    </p>
    </div>
    <div className="os-body">

    {preItems.length>0&&<div className="os-box os-prebox">
      <div className="os-title">{"\uD83D\uDCC5"} This is a Pre-Book order</div>
      {preItems.map((x,i)=><div className="os-prerow" key={i}><span>{x.clean}</span><b>{preBookWhen(x.date)}</b></div>)}
      <div className="os-text">This equipment is not in stock right now. Our team will call you before delivery.</div>
    </div>}

    {syncFailed
      ? <div className="os-box os-warm">
          <div className="os-title">{"\uD83D\uDCCB"} Order received</div>
          <div className="os-text">Our team will contact you shortly to confirm your order and schedule your doorstep delivery.</div>
        </div>
      : <div className="os-box os-mint">
          <div className="os-title">{"\u2709\uFE0F"} Confirmation email sent</div>
          <div className="os-text">
            {email?<>We have sent your order confirmation to <b>{email}</b>. </>:"We have sent the confirmation email with your order details. "}
            Please check your Inbox. If you do not see it, look in your Spam or Promotions folder.
          </div>
          {isGmail&&<a href="https://mail.google.com" target="_blank" rel="noopener noreferrer" className="os-mailbtn">Open Gmail</a>}
        </div>}

    {items.length>0&&<div className="os-sum">
      <div className="os-cap">ORDER SUMMARY</div>
      {items.map((it,i)=><div key={i} className="os-row os-item"><span><PreName name={it.name} suffix={` \u00D7 ${it.qty}`}/></span><span>{it.months} month{it.months===1?"":"s"}{Number(it.price)>0?` \u00B7 ${money(Number(it.price))}`:""}</span></div>)}
      <div className="os-row"><span>Payment</span><span>Cash on Delivery</span></div>
      {info&&info.address&&<div className="os-row"><span>Delivery address</span><span>{info.address}</span></div>}
      <div className="os-row"><span>Rent Amount</span><span>{money(rentAmt)}</span></div>
      {discAmt>0&&<div className="os-row os-disc"><span>Coupon Discount{info&&info.coupon?` (${info.coupon})`:""}</span><span>{"\u2212"} {money(discAmt)}</span></div>}
      <div className="os-row"><span>GST (18%)</span><span>+ {money(gstAmt)}</span></div>
      <div className="os-total"><span>Total Amount (incl. GST)</span><span>{money(totalAmt)}</span></div>
    </div>}

    {info&&info.account&&info.account.status==="created"&&<div className="os-box os-warm">
      <div className="os-title">{"\uD83D\uDD11"} Your login details</div>
      <div className="os-text" style={{marginBottom:"10px"}}>We created an account for you. Use these details to login and track your rental under <b>My Rentals</b>.</div>
      <div className="os-cred"><span>Login ID</span><b>{info.account.email}</b></div>
      <div className="os-cred"><span>Password</span><b>{info.account.password}</b></div>
      <div className="os-small">Please note these down and keep them safe.</div>
    </div>}
    {info&&info.account&&info.account.status==="exists"&&<div className="os-box os-warm">
      <div className="os-title">{"\uD83D\uDD11"} You already have an account</div>
      <div className="os-text">This order is added to your account <b>{info.account.email}</b>. Please login with your existing password to track it under <b>My Rentals</b>.</div>
    </div>}

    <DeliveryCta orderNo={orderNo} info={info}/>

    <div className="os-box os-next">
      <div className="os-title">What happens next</div>
      <ol className="os-steps">
        <li>Our team will contact you to schedule your doorstep delivery.</li>
        <li>{items.some(it=>String(it.name).includes("(Pre-Book")) ? "Your pre-booked equipment is delivered on the date shown above." : "Your equipment is delivered within 48 hours."}</li>
        <li>Pay by cash when the equipment arrives.</li>
      </ol>
    </div>

    <p className="os-help">Need any help? Call us at <a href="tel:+919871482091">+91 98714 82091</a></p>

    <div className="order-success-actions">
      <button type="button" className="dark-btn" onClick={onRentals}>View My Rentals</button>
      <button type="button" className="outline-btn" onClick={onHome}>Continue Shopping</button>
    </div>
    </div>
  </div></div>;
}

function Checkout({items,onClose,onSuccess,user}) {
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({name:"",phone:"",email:user?.email||"",address:"",city:"",pin:"",aadhaar:"",pan:"",aadhaarFile:null,panFile:null,aadhaarFileName:"",panFileName:""});
  const total=items.reduce((s,i)=>s+Number(i.rentalPrice||i.price)*i.qty,0);
  // Offer % for the coupon input placeholder: how many % off is applied on the equipment.
  // rentalPrice is already discounted (it comes from the card/detail page); the base price
  // is the price without any offer — the difference between the two is the offer %. No offer = 0.
  const offerPcts=[...new Set(items.map(i=>{
    const m=Number(i.duration||i.rentalMonths||3);
    const base=m===1?Number(i.price):m===6?Number(i.price6Month||i.price*6):Number(i.price3Month||i.price*3);
    const paid=Number(i.rentalPrice||0);
    return base>0&&paid>0&&paid<base?Math.round((1-paid/base)*100):0;
  }).filter(p=>p>0))];
  const [couponInput,setCouponInput]=useState("");
  const [coupon,setCoupon]=useState(null);
  const [couponMsg,setCouponMsg]=useState(null);
  const applyCoupon=async()=>{
    const code=couponInput.trim().toUpperCase();
    if(!code) return;
    try{
      const r=await fetch(`${API_URL}/api/coupons/validate`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code,total,items:items.map(i=>({category:i.category,price:Number(i.rentalPrice||i.price),qty:i.qty||1}))})});
      const d=await r.json();
      if(d&&d.valid){ setCoupon({code:d.code,discount:d.discount}); setCouponMsg({ok:true,text:`Coupon ${d.code} applied \u2014 you saved ${money(d.discount)}!${d.category&&d.category!=="All Equipment"?` (on ${d.category})`:""}`}); }
      else{ setCoupon(null); setCouponMsg({ok:false,text:(d&&d.message)||"This coupon code is invalid or has expired."}); }
    }catch(e){ setCoupon(null); setCouponMsg({ok:false,text:"This coupon code is invalid or has expired."}); }
  };
  const typedCode=couponInput.trim().toUpperCase();
  const couponIsApplied=!!coupon&&coupon.code===typedCode;
  const applyDisabled=!typedCode||couponIsApplied;
  const discountAmount=coupon?Math.min(coupon.discount,total):0;
  const afterDiscount=Math.max(0,total-discountAmount);
  const gstAmount=Math.round(afterDiscount*18/100);
  const grandTotal=afterDiscount+gstAmount;
  const set=(k,v)=>setForm({...form,[k]:v});
  const readDocument=(key,fileKey,nameKey,file)=>{
    if(!file) return;
    if(file.size > 2 * 1024 * 1024){
      alert("Please upload a document smaller than 2 MB.");
      return;
    }
    if(!(file.type==="application/pdf" || file.type.startsWith("image/"))){
      alert("Please upload a PDF or image file.");
      return;
    }
    const reader=new FileReader();
    reader.onload=()=>setForm(f=>({...f,[key]:reader.result,[nameKey]:file.name}));
    reader.readAsDataURL(file);
  };



  return <div className="modal-backdrop"><div className="checkout-card">
    <div className="checkout-head"><div><span className="section-kicker">Inhousegym checkout</span><h2>Shipping Details</h2>
</div><button className="icon-btn" onClick={onClose}><Icon name="close"/></button></div>
    {items.filter(i=>i.preBook).map(i=><div className="prebook-note" key={i.key}>
      <b>Pre-Booking</b>
      <span>{i.deliveryBy ? <>Approx. delivery date: <strong>{i.deliveryBy}</strong></> : "Delivery date will be confirmed on call."}</span>
    </div>)}

    

    <div className="form-grid">
  <label>Full Name *<input value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Your full name" required/></label>
  <label>Phone Number *<input value={form.phone} onChange={e=>set("phone",e.target.value.replace(/\D/g,"").slice(0,10))} placeholder="10 digit mobile number" inputMode="tel" maxLength={10} required/></label>
  <label className="wide">Email Address *<input type="email" value={form.email} onChange={e=>set("email",e.target.value.trim())} placeholder="you@gmail.com" autoComplete="email" required/></label>
  <label className="wide">House Address *<textarea value={form.address} onChange={e=>set("address",e.target.value)} placeholder="House no. / street / locality" required/></label>
  
</div>
<p style={{fontSize:"12px",lineHeight:"1.6",color:"#687773",background:"#fdf6ec",border:"1px solid rgba(15,61,58,.12)",padding:"10px 12px",marginTop:"14px"}}><b>Note:</b> No documents are required right now. We will collect the required documents from you on WhatsApp after your order is placed. Your order confirmation will be sent to your email.</p>


    <div className="checkout-coupon">
      <p className="checkout-coupon-title">Have a coupon code?</p>
      {couponMsg&&<p className={couponMsg.ok?"coupon-ok":"coupon-err"}>{couponMsg.text}{coupon&&<> <button type="button" className="coupon-remove" onClick={()=>{setCoupon(null);setCouponMsg(null);setCouponInput("");}}>Remove</button></>}</p>}
      <div className="coupon-apply-row"><input value={couponInput} onChange={e=>setCouponInput(e.target.value.toUpperCase())} placeholder={offerPcts.length?`${offerPcts.join("% & ")}% offer applied`:"Enter coupon code"}/><button type="button" onClick={applyCoupon} disabled={applyDisabled} style={{background:couponIsApplied?"#16a34a":applyDisabled?"#d1d5db":"#e31b23",color:(applyDisabled&&!couponIsApplied)?"#6b7280":"#fff",cursor:applyDisabled?"not-allowed":"pointer",opacity:1,transition:"background .2s"}}>{couponIsApplied?"Applied \u2713":"Apply"}</button></div>
    </div>

    <div className="checkout-bottom">
      <div className="checkout-bottom-left">
        <div style={{display:"grid",gap:"4px",fontSize:"13px",color:"#444",minWidth:"230px"}}>
          <div style={{display:"flex",justifyContent:"space-between",gap:"20px"}}><span>Rent Amount</span><span>{money(total)}</span></div>
          {coupon&&<div style={{display:"flex",justifyContent:"space-between",gap:"20px"}}><span>Coupon Discount ({coupon.code})</span><span style={{color:"#16a34a",fontWeight:600}}>{money(discountAmount)}</span></div>}
          <div style={{display:"flex",justifyContent:"space-between",gap:"20px"}}><span>GST (18%)</span><span>+ {money(gstAmount)}</span></div>
          <div style={{display:"flex",justifyContent:"space-between",gap:"20px",alignItems:"baseline",borderTop:"1px solid #ddd",paddingTop:"6px"}}><span style={{color:"#222",fontWeight:"600"}}>Total Amount</span><strong style={{color:"#16a34a",fontSize:"17px"}}>{money(grandTotal)}</strong></div>
          <div style={{marginTop:"4px",display:"inline-flex",alignItems:"center",gap:"6px",background:"#e7f6ec",color:"#15803d",border:"1px solid #bbf7d0",borderRadius:"999px",padding:"4px 10px",fontSize:"12px",fontWeight:"600",width:"fit-content"}}>🚚 Free delivery in NCR </div>
        </div>

        <button type="button" className="back-checkout-btn" onClick={onClose}>← Back</button>


    </div>
      <button className="dark-btn" onClick={()=>{
  if(!form.name.trim()||!form.phone||!form.address.trim()||!form.email.trim()){alert("Please fill all the details.");return;}

  if(!/^[6-9]\d{9}$/.test(form.phone)){alert("Please enter a valid 10 digit mobile number.");return;}

  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())){alert("Please enter a valid email address.");return;}

  onSuccess({...form,email:form.email.trim().toLowerCase(),rentTotal:total,gstAmount:gstAmount,totalAmount:grandTotal,couponCode:coupon?coupon.code:"",couponDiscount:discountAmount});
}}>Confirm Order (Cash on Delivery) <Icon name="arrow" size={17}/></button>

    </div>
  </div></div>;
}

function RentalDetailsModal({r,onClose,onCancel,onDelivery}) {
  // Show the price WITH GST: checkout saves totalAmount/gstAmount on the order.
  // For old orders that do not have these, calculate it (18% GST on the rent).
  const itemRent=Math.round(Number(r.rentalPrice||r.price||0)*(r.qty||1));
  const rentTotal=Number(r.rentTotal)>0?Number(r.rentTotal):itemRent;
  const gstAmount=Number(r.gstAmount)>0?Number(r.gstAmount):Math.round(rentTotal*18/100);
  const totalWithGst=Number(r.totalAmount)>0?Number(r.totalAmount):rentTotal+gstAmount;
  const couponDiscount=Number(r.couponDiscount)||0;
  const dp=getDeliveryPrefs(r.order);
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
    <div className="rental-details-modal">
      <button className="modal-close" onClick={onClose}><Icon name="close"/></button>
      <span className="section-kicker">RENTAL DETAILS</span>
      <h2><PreName name={r.name}/></h2>
      <div className="rental-detail-top">
        <img src={r.image} alt={r.name}/>
        <div><span className={`status ${r.status==='Cancelled'?'cancelled':''}`}>{r.status||"Active"}</span><p>Order #{r.order||"—"}</p><b>{money(totalWithGst)}</b><small>{r.duration||r.rentalMonths||3} month rental · Quantity {r.qty||1}</small><small>{couponDiscount>0?`Rent ${money(rentTotal)} \u2212 Coupon ${money(couponDiscount)} + GST (18%) ${money(gstAmount)} \u00b7 Incl. GST`:`Rent ${money(rentTotal)} + GST (18%) ${money(gstAmount)} \u00b7 Incl. GST`}</small></div>
      </div>
      <div className="rental-detail-grid">
        <div><span>Customer</span><b>{r.customerName||"—"}</b></div>
        <div><span>Phone</span><b>{r.customerPhone||"—"}</b></div>
        <div className="wide"><span>Delivery Address</span><b>{r.customerAddress||"—"}, {r.customerCity||""} {r.customerPin||""}</b></div>
      </div>
      {r.status!=='Cancelled' && onDelivery && <div style={{marginTop:"14px",padding:"12px 14px",background:"#fafafa",border:"1px solid #eee",borderRadius:"10px",fontSize:"13px",textAlign:"left"}}>
        <b>{"\uD83D\uDCCD"} Delivery preferences</b>
        {dp
          ? <div style={{color:"#4b5563",lineHeight:1.7,marginTop:"4px"}}>
              {dp.dayPref} {"\u00B7"} {dp.slot}<br/>
              {dp.landmark?`Landmark: ${dp.landmark}`:"No landmark added"}{dp.loc?" \u00B7 Live location shared":""}
            </div>
          : <div style={{color:"#6b7280",lineHeight:1.6,marginTop:"4px"}}>Not shared yet. Tell us where and when you want the delivery.</div>}
        <button type="button" className="outline-btn" style={{marginTop:"8px"}} onClick={()=>onDelivery(r)}>{dp?"Update Delivery Details":"Add Delivery Details"}</button>
      </div>}
      {r.status!=='Cancelled' && <button className="cancel-rental-btn" onClick={()=>onCancel(r)}>Cancel Rental</button>}
    </div>
  </div>;
}

function Rentals({user,setPage,onLogout}) {
  const [rentals,setRentals]=useState(()=>getStorage("fitrent_rentals",[]));
  const [selectedRental,setSelectedRental]=useState(null);
  const [deliveryRental,setDeliveryRental]=useState(null);
  const [,setDeliveryTick]=useState(0);

  // Also fetch My Rentals from the backend, so rentals still show after logging in on another device.
  useEffect(()=>{
    if(!user?.email) return;
    let cancelled=false;
    (async()=>{
      const backendRentals = await getBackendJSON(`${API_URL}/api/rentals?email=${encodeURIComponent(user.email)}`, true);
      if(cancelled || !Array.isArray(backendRentals)) return;
      const mine = backendRentals.filter(r=>(r.customerEmail||"").toLowerCase()===user.email.toLowerCase());
      const localMine = getStorage("fitrent_rentals",[]).filter(r=>(r.customerEmail||"").toLowerCase()===user.email.toLowerCase() || !r.customerEmail);
      const merged = [...mine];
      localMine.forEach(lr=>{ if(!merged.some(mr=>(mr.id && lr.id && String(mr.id)===String(lr.id)) || (mr.order===lr.order && mr.name===lr.name))) merged.push(lr); });
      // A local order that never reached the server (server failed at checkout time),
      // send it again now — so the admin sees it too. An order that is already on the backend
      // is not sent again, otherwise it would become a duplicate.
      const missing = localMine.filter(lr=>!mine.some(mr=>(mr.id && lr.id && String(mr.id)===String(lr.id)) || (mr.order===lr.order && mr.name===lr.name)));
      if(missing.length) syncRentalsToBackend(missing).catch(()=>{});
      setRentals(merged);
      localStorage.setItem("fitrent_rentals", JSON.stringify(merged));
    })();
    return ()=>{cancelled=true};
  },[user?.email]);

  const cancelRental=(r)=>{
    if(!window.confirm("Are you sure you want to cancel this rental?")) return;
    const updated=rentals.map(item=>item.id===r.id ? {...item,status:"Cancelled",cancelledAt:new Date().toISOString(),cancelledBy:"Customer"} : item);
    setRentals(updated);
    localStorage.setItem("fitrent_rentals",JSON.stringify(updated));
    const backendId = r._id || r.id;
    if(backendId){
      fetch(`${API_URL}/api/rentals/${encodeURIComponent(backendId)}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: "Cancelled", cancelledAt: new Date().toISOString(), cancelledBy: "Customer" }) }).catch(()=>{});
    }
    
    localStorage.setItem("fitrent_admin_alert",JSON.stringify({type:"rental_cancelled",order:r.order||"—",name:r.name||"Equipment",time:Date.now()}));
    sendCancelEmail({
  customer_name: r.customerName || "Customer",
  phone: r.customerPhone || "Not Available",
  customer_email: r.contactEmail || r.customerEmail || "Not Available",
  product: r.name,
  order: r.order || "N/A"
});
    setSelectedRental(null);
  };

  return <main className="page rentals-page"><div className="profile-layout">
    <aside className="profile-side">
      <div className="profile-mini"><div>{user?.name?.[0]?.toUpperCase()||"G"}</div><b>{user?.name||"Guest"}</b><span>{user?.email||"Guest rentals on this device"}</span></div>
      <button className="active"><Icon name="user" size={15}/> My Rentals</button>
      <button onClick={()=>setPage("shop")}>Browse Equipment</button>
      {user&&<button onClick={onLogout}><Icon name="logout" size={16}/> Logout</button>}
    </aside>

    <section className="rentals-main">
      <div className="page-title rentals-page-title"><div><span className="section-kicker">ACCOUNT</span><h1>My Rentals</h1><p>Manage your equipment rentals and delivery details.</p></div><button className="green-btn compact" onClick={()=>setPage("shop")}>Rent Equipment <Icon name="arrow" size={16}/></button></div>

      {rentals.filter(r=>r.status!=="Cancelled").length===0 ? <div className="empty rentals-empty"><div>🏋️</div><h2>No rentals yet</h2><p>Your active and completed rentals will appear here.</p><button className="dark-btn" onClick={()=>setPage("shop")}>Browse Equipment</button></div> :
      <div className="rental-list">{rentals.filter(r=>r.status!=="Cancelled").map((r,idx)=><div className="rental-card" key={`${r.id||"r"}-${r._id||""}-${r.name||""}-${idx}`}>
        <img src={r.image} alt={r.name}/>
        <div><span className={`status ${r.status==='Cancelled'?'cancelled':''}`}>{r.status||"Active"}</span><h3><PreName name={r.name}/></h3><p>{money(Math.round(Number(r.rentalPrice||r.price||0)*(r.qty||1)*118/100))} · {r.duration||r.rentalMonths||3} month rental · Qty {r.qty||1} · Incl. GST</p><small>Order #{r.order||"—"}</small></div>
        <div className="rental-card-actions"><button className="outline-btn" onClick={()=>setSelectedRental(r)}>View Details</button>{r.status!=='Cancelled'&&<button className="outline-btn" onClick={()=>setDeliveryRental(r)}>{getDeliveryPrefs(r.order)?"Update Delivery Details":"Add Delivery Details"}</button>}{r.status!=='Cancelled'&&<button className="cancel-inline-btn" onClick={()=>cancelRental(r)}>Cancel Rental</button>}</div>
      </div>)}</div>}
    </section>
  </div>{selectedRental&&<RentalDetailsModal r={selectedRental} onClose={()=>setSelectedRental(null)} onCancel={cancelRental} onDelivery={x=>{setSelectedRental(null);setDeliveryRental(x);}}/>}{deliveryRental&&<DeliveryDetailsModal r={deliveryRental} user={user} onClose={()=>setDeliveryRental(null)} onSaved={()=>setDeliveryTick(t=>t+1)}/>}</main>;
}

function How() {
  const steps = [
    ["01", "Choose", "Pick the equipment you need from our collection."],
    ["02", "Select Duration", "Choose a rental period that works for you."],
    ["03", "Checkout", "Enter your address and pay COD"],
    ["04", "Train", "We deliver. You train. Return when your rental ends."]
  ];
  return <main className="page simple-page how-simple">
    <div className="center-title">
      <span className="section-kicker">HOW IT WORKS</span>
      <h1>How It <span>Works</span></h1>
      <p>Get quality gym equipment at your doorstep in four easy steps.</p>
    </div>
    <div className="how-simple-timeline" id="how-renting">
      {steps.map(([no, title, text]) => (
        <div className="how-simple-step" key={no}>
          <span className="how-simple-no">{no}</span>
          <div>
            <span className="how-simple-label">STEP {no}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        </div>
      ))}
    </div>
    <div className="how-info" id="rental-duration">
      <h2>Rental Duration</h2>
      <p>Rent equipment for 1, 3 or 6 months — pick the period that suits you. The price you see is the monthly rent, and the total is worked out for the months you choose. When your rental ends, simply return the equipment.</p>
    </div>
    <div className="how-info" id="equipment-care">
      <h2>Equipment Care</h2>
      <p>Keep the equipment indoors in a dry place and wipe it down after every use. Please do not exceed the max user weight shown on the product page. If anything stops working, contact us — please do not try to repair it yourself.</p>
    </div>
    <div className="how-info" id="faqs">
      <h2>FAQs</h2>
      <details className="how-faq"><summary>How do I rent equipment?</summary><p>Pick the equipment you need, choose a rental duration, and check out. We deliver it to your home.</p></details>
      <details className="how-faq"><summary>Is delivery free?</summary><p>Yes — home delivery is free, and we usually deliver within 48 hours.</p></details>
      <details className="how-faq"><summary>How do I pay?</summary><p>Cash on Delivery — you pay at your door when the equipment arrives.</p></details>
      <details className="how-faq"><summary>What if I want to return the equipment?</summary><p>You can return it when your rental ends. A handling charge of only ₹500 applies on returns. No hidden fees.</p></details>
    </div>
  </main>;
}

function About(){
  const promises = [
    ["✦", "Clean Equipment", "Well-maintained equipment ready for your workout."],
    ["◇", "Transparent Pricing", "Clear daily pricing with no hidden surprises."],
    ["↻", "Flexible Rentals", "Choose a rental period that works for you."],
    ["✓", "Easy Checkout", "Simple booking from selection to delivery."]
  ];

  return (
    <main className="page simple-page about">
      <div className="center-title">
        <span className="section-kicker">ABOUT INHOUSEGYM</span>
        <h1>Train at home.<br/><span>Rent smart.</span></h1>
        <p>
          InHouseGym makes premium fitness equipment accessible without the cost
          and commitment of ownership.
        </p>
      </div>

      <div className="about-quote-card">
        <span className="about-quote-mark" aria-hidden="true">“</span>
        <p className="about-quote-text">We didn't follow the trend — we started it. InHouseGym has been renting premium gym equipment to homes for years.</p>
        <div className="about-quote-by">— THE INHOUSEGYM PROMISE</div>
      </div>

      <div className="about-box">
        <h2>Our <span>promise</span></h2>

        <p className="promise-intro">
          Clean equipment, transparent daily pricing, flexible rental periods
          and a simple checkout—everything designed around your workout.
        </p>

        <div className="promise-grid">
          {promises.map(([icon, title, text]) => (
            <div className="promise-card" key={title}>
              <div className="promise-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}


function Contact(){
  const rows = [
    ["phone", "PHONE", "9871482091", null],
    ["pin", "ADDRESS", "Gargs Importers and Traders LLP,Style Plaza, Jharsa Road, Sector-15, Part-1, Gurgaon (Haryana) -122001,India", null],
    ["globe", "WEBSITE", "https://inhousegym.in/", null],
    ["mail", "EMAIL", "inhousegym@gmail.com", "mailto:support@inhousegym.com"]
  ];
  return <main className="contact-page">
    <section className="contact-main">
      <div className="contact-content">
        <div className="contact-brand">INHOUSEGYM</div>
        <h1>Contact <span>Us</span></h1>
        <div className="contact-list">
          {rows.map(([icon,title,value,href]) => <div className="contact-row" key={title}>
            <div className="contact-icon"><Icon name={icon} size={21}/></div>
            <div><h3>{title}</h3>{href?<a href={href}>{value}</a>:<p>{value}</p>}</div>
          </div>)}
        </div>
      </div>
    </section>
    <aside className="contact-collage" aria-label="InHouseGym equipment gallery">
      <div className="contact-shot"><img src="/assets/t-590.png" alt="Treadmill equipment"/></div>
      <div className="contact-shot"><img src="/assets/ct-504.png" alt="Cross trainer equipment"/></div>
      <div className="contact-shot"><img src="/assets/spin-bike-c22.jpg" alt="Exercise bike equipment"/></div>
    </aside>
  </main>;
}


function AdminLoginPage({onLogin,onBack}) {
  const [email,setEmail]=useState("");
  const [pass,setPass]=useState("");
  const [error,setError]=useState("");
  const submit=e=>{
    e.preventDefault();
    if(email.trim().toLowerCase()===ADMIN_EMAIL && pass===ADMIN_PASSWORD){
      onLogin({name:"Admin",email:ADMIN_EMAIL,role:"admin"});
    } else setError("Invalid admin email or password.");
  };
  return (
  <main className="admin4-login-page">
    <div className="admin4-login-shell">
      <button className="admin4-back-site" onClick={onBack}>
        ← Back to website
      </button>

      <div className="admin4-login-card">
        <div className="admin4-login-logo">
          <Logo />
        </div>

        <span className="admin4-eyebrow">ADMINISTRATION</span>

        <h1>Admin Portal</h1>

        <p>
          Sign in to manage your InHouseGym equipment, rentals and customers.
        </p>

        <form onSubmit={submit} autoComplete="off">
          <label>
            Admin Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="Enter password"
              autoComplete="new-password"
              required
            />
          </label>

          {error && (
            <div className="admin4-login-error">{error}</div>
          )}

          <button className="admin4-login-submit" type="submit">
            Sign in to Admin Dashboard <Icon name="arrow" size={16} />
          </button>
        </form>
      </div>
    </div>
  </main>
);}
function openDocument(dataUrl){
  if(!dataUrl) return;
  if(!dataUrl.startsWith("data:")){
    window.open(dataUrl,"_blank","noopener,noreferrer");
    return;
  }
  try{
    const comma = dataUrl.indexOf(",");
    const header = dataUrl.slice(0,comma);
    const base64 = dataUrl.slice(comma+1);
    const mime = (header.match(/data:(.*?);/)||[])[1] || "application/octet-stream";
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for(let i=0;i<binary.length;i++) bytes[i]=binary.charCodeAt(i);
    const blob = new Blob([bytes],{type:mime});
    const url = URL.createObjectURL(blob);
    window.open(url,"_blank","noopener,noreferrer");
    setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch(e){
    window.open(dataUrl,"_blank","noopener,noreferrer");
  }
}

function AdminDashboard({
  products,
  onSaveProducts,
  onDeleteProduct,
  onLogout,
  offer,
  setOffer,
  returnPolicy,
  setReturnPolicy
}) {
  const [section,setSection]=useState("dashboard");
  const [editing,setEditing]=useState(null);
  const [,refreshAdminData]=useState(0);
 const emptyForm={
  name:"",
  category:"Treadmills",
  newCategory:"",

  price:"",
  price3Month:"",
  price6Month:"",

  maxWeight:"",
  treadmillTier:"premium",
  rating:"4.7",
  reviews:"0",
  meta:"",
  image:"",
  description:"",
  imagesText:"",
  detailsText:"",
  specsText:"",
  popular:false,
  enabled:true
};
  const [form,setForm]=useState(emptyForm);
  const [serverRentals,setServerRentals]=useState(null);
  const [selectedRentals,setSelectedRentals]=useState([]);
  const [productCategory,setProductCategory]=useState("All");
  const [productStatus,setProductStatus]=useState("All");

  const [serverUsers,setServerUsers]=useState(null);
  // The admin dashboard fetches data from the backend, so the admin sees everything on any device.
  // First time: it also migrates the laptop's old local data to the backend, so old data is not lost.
  useEffect(()=>{
    let cancelled=false;
    (async()=>{
      const localRentals=getStorage("fitrent_rentals",[]);
      const localUsers=getStorage("fitrent_users",[]);
      const backendRentals=await getBackendJSON(`${API_URL}/api/rentals`, true);
      const backendUsers=await getBackendJSON(`${API_URL}/api/users`, true);
      if(cancelled) return;
      let finalRentals = Array.isArray(backendRentals) ? backendRentals : null;
      let finalUsers = Array.isArray(backendUsers) ? backendUsers : null;
      if(Array.isArray(backendRentals)){
        const missingRentals=localRentals.filter(lr=>!backendRentals.some(sr=>(sr.id && lr.id && String(sr.id)===String(lr.id)) || (sr.order && lr.order && sr.order===lr.order && sr.name===lr.name)));
        if(missingRentals.length){
          await callApi("POST", `${API_URL}/api/rentals/migrate`, missingRentals, true);
          finalRentals=[...backendRentals, ...missingRentals];
        }
      }
      if(Array.isArray(backendUsers)){
        const missingUsers=localUsers.filter(lu=>!backendUsers.some(su=>(su.email||"").toLowerCase()===(lu.email||"").toLowerCase()));
        if(missingUsers.length){
          await callApi("POST", `${API_URL}/api/users/migrate`, missingUsers, true);
          finalUsers=[...backendUsers, ...missingUsers.map(stripPassword)];
        }
      }
      if(finalRentals) setServerRentals(finalRentals);
      if(finalUsers){
        setServerUsers(finalUsers);
        const mergedLocalUsers=finalUsers.map(fu=>{ const lu=localUsers.find(x=>(x.email||"").toLowerCase()===(fu.email||"").toLowerCase()); return lu ? {...fu, password:lu.password} : fu; });
        try{
          localStorage.setItem("fitrent_users", JSON.stringify(mergedLocalUsers));
          if(finalRentals) localStorage.setItem("fitrent_rentals", JSON.stringify(finalRentals));
        }catch(e){}
      } else if(finalRentals){
        try{ localStorage.setItem("fitrent_rentals", JSON.stringify(finalRentals)); }catch(e){}
      }
    })();
    return ()=>{cancelled=true};
  },[]);
  const rentals=serverRentals ?? getStorage("fitrent_rentals",[]);
  const users=serverUsers ?? getStorage("fitrent_users",[]);
  const cancelledRentals=rentals.filter(r=>r.status==="Cancelled");
  const productCategories=["All",...new Set(products.map(p=>p.category).filter(Boolean))];
  const filteredProducts=products.filter(p=>(productCategory==="All"||p.category===productCategory)&&(productStatus==="All"||(productStatus==="Enabled"?p.enabled!==false:p.enabled===false)));
  const latestAdminAlert=getStorage("fitrent_admin_alert",null);
  const treadmillCount=products.filter(p=>p.category==="Treadmills").length;
  const crossCount=products.filter(p=>p.category==="Cross Trainers").length;
  const bikeCount=products.filter(p=>p.category==="Exercise Bikes").length;
  const reset=()=>{setEditing(null);setForm(emptyForm)};
  // Sequence: move equipment up/down within its category —
  // the shop page shows the order set here.
  const moveProduct=(p,dir)=>{
    const sameCat=products.filter(x=>x.category===p.category);
    const idx=sameCat.findIndex(x=>x.id===p.id);
    const swapWith=sameCat[idx+dir];
    if(!swapWith) return;
    const a=products.findIndex(x=>x.id===p.id);
    const b=products.findIndex(x=>x.id===swapWith.id);
    const updated=[...products];
    [updated[a],updated[b]]=[updated[b],updated[a]];
    onSaveProducts(updated);
  };
  const isFirstInCategory=p=>products.find(x=>x.category===p.category)?.id===p.id;
  const isLastInCategory=p=>[...products].reverse().find(x=>x.category===p.category)?.id===p.id;
  const edit=p=>{
  setEditing(p.id);

setForm({
  ...p,
  maxWeight:p.maxWeight ?? "",
  treadmillTier:p.treadmillTier ?? p.weightTier ?? "premium",
  price:p.price ?? "",
  price3Month:p.price3Month ?? "",
  price6Month:p.price6Month ?? "",
  rating:p.rating ?? "4.7",
  reviews:p.reviews ?? "0",
  popular:p.popular ?? false,
  enabled:p.enabled !== false,
  stockStatus:p.stockStatus || "in_stock",
  availableFrom:p.availableFrom || "",
  imagesText:(p.images||[]).join("\n"),
  detailsText:(p.details||[]).join("\n"),
  specsText:(p.specs||[]).map(x=>`${x.label}: ${x.value}`).join("\n")
});

  setSection("add");

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
};
  const submit=e=>{e.preventDefault(); if(!form.name.trim()||!form.price||!form.image.trim()) return;
    const typedCategory=form.category==="__new__"?(form.newCategory||"").trim():"";
    const finalCategory=typedCategory||(form.category==="__new__"?"Treadmills":form.category);
    const item={
  ...form,
  category:finalCategory,

  id:editing || (
    `${finalCategory.toLowerCase().replace(/\s+/g,"-")}-${Date.now()}`
  ),

  price:Number(form.price),
  price3Month:Number(form.price3Month) || 0,

  price6Month:Number(form.price6Month) || 0,

  rating:Number(form.rating) || 0,
  reviews:Number(form.reviews) || 0,

 maxWeight:
  finalCategory === "Treadmills"
    ? (Number(form.maxWeight) || 0)
    : undefined,

treadmillTier:
  finalCategory === "Treadmills"
    ? form.treadmillTier
    : undefined,

popular:Boolean(form.popular),
enabled:form.enabled !== false,

stockStatus:form.stockStatus || "in_stock",
availableFrom:form.stockStatus==="returning" ? (form.availableFrom || "") : "",

details:(form.detailsText||"").split("\n").map(x=>x.trim()).filter(Boolean),

specs:(form.specsText||"").split("\n").map(x=>x.trim()).filter(Boolean).map(line=>{
  const i=line.indexOf(":");
  return i>0?{label:line.slice(0,i).trim(),value:line.slice(i+1).trim()}:{label:line,value:""};
}),

images:(form.imagesText||"").split("\n").map(x=>x.trim()).filter(Boolean)
};
    onSaveProducts(editing?products.map(x=>x.id===editing?item:x):[...products,item]); reset(); setSection("products");
  };
  const remove = (id) => {
  const product = products.find(p => p.id === id);

  if (!product) return;

  const confirmed = window.confirm(
    `Delete "${product.name}" from the website?`
  );

  if (!confirmed) return;

  onDeleteProduct(id);
};
  const removeRental = async (index) => {
  const rental = rentals[index];
  if (!rental) return;

  const confirmed = window.confirm(
    `Remove Order #${rental.order || "—"} from the admin dashboard?`
  );

  if (!confirmed) return;

  // Delete first on the server — if that fails, keep the order and tell the admin.
  // Otherwise it disappears now and comes back on the next load (the server still has it).
  const backendId = rental._id || rental.id;
  if (backendId) {
    let res = await callApi("DELETE", `${API_URL}/api/rentals/${encodeURIComponent(backendId)}`, undefined, true);
    if (!res || !res.ok) {
      // Render cold start: the first request can fail while waking the server — try once more.
      await new Promise(r=>setTimeout(r,2000));
      res = await callApi("DELETE", `${API_URL}/api/rentals/${encodeURIComponent(backendId)}`, undefined, true);
    }
    // 404 means it is already gone from the server — local delete is still correct.
    if (!res || !(res.ok || res.status===404)) {
      alert("Order delete nahi ho paya — server se delete nahi hua. Please dobara try karo.");
      return;
    }
  }
  const currentRentals = getStorage("fitrent_rentals", []);
  const updatedLocal = currentRentals.filter(x=>!((x._id && rental._id && String(x._id)===String(rental._id)) || (x.id && rental.id && String(x.id)===String(rental.id)) || (x.order===rental.order && x.name===rental.name)));
  localStorage.setItem("fitrent_rentals", JSON.stringify(updatedLocal));
    if (serverRentals) setServerRentals(serverRentals.filter(r=>rentalKey(r)!==rentalKey(rental)));
  refreshAdminData(v => v + 1);
};

  const rentalKey=(r)=>r._id?String(r._id):(r.id?String(r.id):`${r.order||""}|${r.name||""}`);
  const toggleRental=(r)=>{const k=rentalKey(r);setSelectedRentals(s=>s.includes(k)?s.filter(x=>x!==k):[...s,k]);};
  const deleteSelectedRentals=async()=>{
    if(selectedRentals.length===0) return;
    if(!window.confirm(`Delete ${selectedRentals.length} order${selectedRentals.length>1?"s":""}? This cannot be undone.`)) return;
    const toDelete=rentals.filter(r=>selectedRentals.includes(rentalKey(r)));
    const failed=[];
    for(const rental of toDelete){
      const backendId=rental._id||rental.id;
      if(!backendId) continue;
      let res=await callApi("DELETE", `${API_URL}/api/rentals/${encodeURIComponent(backendId)}`, undefined, true);
      if(!res||!res.ok){
        await new Promise(r=>setTimeout(r,2000));
        res=await callApi("DELETE", `${API_URL}/api/rentals/${encodeURIComponent(backendId)}`, undefined, true);
      }
      // 404 means it is already gone from the server — local delete is still correct.
      if(!res||!(res.ok||res.status===404)) failed.push(rentalKey(rental));
    }
    const deletedKeys=selectedRentals.filter(k=>!failed.includes(k));
    if(failed.length) alert(`${failed.length} order${failed.length>1?"s":""} server se delete nahi ho paye — woh list me rahenge. Please dobara try karo.`);
    const currentRentals=getStorage("fitrent_rentals",[]);
    const updatedLocal=currentRentals.filter(x=>!deletedKeys.includes(rentalKey(x)));
    localStorage.setItem("fitrent_rentals",JSON.stringify(updatedLocal));
    if(serverRentals) setServerRentals(serverRentals.filter(r=>!deletedKeys.includes(rentalKey(r))));
    setSelectedRentals([]);
    refreshAdminData(v => v + 1);
  };

  // Give old 6-digit order numbers 5-digit sequential numbers in one click
  // (oldest order = smallest number). The backend renumbers them,
  // then the local copy and the admin list update to the new numbers.
  const renumberOldOrders=async()=>{
    if(!window.confirm("Renumber all old orders to 5-digit sequential numbers? Old 6-digit order numbers will change permanently.")) return;
    try{
      const res=await callApi("POST", `${API_URL}/api/rentals/renumber`, {}, true);
      const mapping=(res&&res.data&&res.data.mapping)||[];
      const count=(res&&res.data&&res.data.renumbered)||0;
      if(res&&res.ok){
        if(mapping.length){
          const map={};
          mapping.forEach(m=>{ map[String(m.old)]=String(m.new); });
          const currentRentals=getStorage("fitrent_rentals",[]);
          localStorage.setItem("fitrent_rentals",JSON.stringify(currentRentals.map(r=>map[String(r.order)]?{...r,order:map[String(r.order)]}:r)));
          if(serverRentals) setServerRentals(serverRentals.map(r=>map[String(r.order)]?{...r,order:map[String(r.order)]}:r));
        }
        refreshAdminData(v=>v+1);
        alert(`Done! ${count} old order${count===1?"":"s"} renumbered to 5-digit numbers.`);
      } else alert("Renumber failed. Please try again.");
    }catch(e){ alert("Renumber failed. Please try again."); }
  };


  const removeUser = async (index) => {
  const user = users[index];
  if (!user) return;

  const confirmed = window.confirm(
    `Delete ${user.name || "this user"} from registered users?`
  );

  if (!confirmed) return;

  const backendId = user._id || user.email;
  if (backendId) {
    await callApi("DELETE", `${API_URL}/api/users/${encodeURIComponent(backendId)}`, undefined, true);
  }
  const currentUsers = getStorage("fitrent_users", []);
  localStorage.setItem("fitrent_users", JSON.stringify(currentUsers.filter(x=>(x.email||"").toLowerCase()!==(user.email||"").toLowerCase())));
  if (serverUsers) setServerUsers(serverUsers.filter((_, i) => i !== index));
  refreshAdminData(v => v + 1);
};
  const update=(k,v)=>setForm(f=>({...f,[k]:v}));
  // Pick a photo from the device (phone/laptop) — resized (max 1000px, JPEG)
  // it is added as a new line in the Gallery box.
  const addGalleryFiles=e=>{
    const files=[...(e.target.files||[])];
    e.target.value="";
    files.forEach(file=>{
      if(!file.type.startsWith("image/")) return;
      const reader=new FileReader();
      reader.onload=()=>{
        const img=new Image();
        img.onload=()=>{
          const canvas=document.createElement("canvas");
          const scale=Math.min(1,1000/Math.max(img.width,img.height));
          canvas.width=Math.round(img.width*scale);
          canvas.height=Math.round(img.height*scale);
          const ctx=canvas.getContext("2d");
          ctx.fillStyle="#ffffff";
          ctx.fillRect(0,0,canvas.width,canvas.height);
          ctx.drawImage(img,0,0,canvas.width,canvas.height);
          const dataUrl=canvas.toDataURL("image/jpeg",0.78);
          setForm(f=>({...f,imagesText:((f.imagesText||"").trim()?(f.imagesText||"").trim()+"\n":"")+dataUrl}));
        };
        img.src=reader.result;
      };
      reader.readAsDataURL(file);
    });
  };
  const addMainImageFile=e=>{
  const file=e.target.files&&e.target.files[0];
  e.target.value="";
  if(!file||!file.type.startsWith("image/")) return;
  const reader=new FileReader();
  reader.onload=()=>{
    const img=new Image();
    img.onload=()=>{
      const canvas=document.createElement("canvas");
      const scale=Math.min(1,1000/Math.max(img.width,img.height));
      canvas.width=Math.round(img.width*scale);
      canvas.height=Math.round(img.height*scale);
      const ctx=canvas.getContext("2d");
      ctx.fillStyle="#ffffff";
      ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(img,0,0,canvas.width,canvas.height);
      update("image",canvas.toDataURL("image/jpeg",0.78));
    };
    img.src=reader.result;
  };
  reader.readAsDataURL(file);
};
  const [serverReviews,setServerReviews]=useState([]);
  const loadReviews=()=>{ fetch(`${API_URL}/api/reviews/all`,{headers:{"x-admin-key":ADMIN_KEY}}).then(r=>r.json()).then(d=>{ if(Array.isArray(d)) setServerReviews(d); }).catch(()=>{}); };
  useEffect(()=>{ if(section==="reviews") loadReviews(); },[section]);
  const [serverCoupons,setServerCoupons]=useState([]);
  const [cForm,setCForm]=useState({code:"",type:"percent",value:"",expiry:"",minOrder:"",active:true,category:"All Equipment"});
  const [cEditId,setCEditId]=useState("");
  const [cMsg,setCMsg]=useState("");
  const loadCoupons=()=>{ fetch(`${API_URL}/api/coupons/all`,{headers:{"x-admin-key":ADMIN_KEY}}).then(r=>r.json()).then(d=>{ if(Array.isArray(d)) setServerCoupons(d); }).catch(()=>{}); };
  useEffect(()=>{ if(section==="coupons") loadCoupons(); },[section]);
  const couponSave=()=>{ if(!cForm.code.trim()||!(Number(cForm.value)>0)){ setCMsg("Coupon code aur discount value zaroor bharo."); return; } fetch(`${API_URL}/api/coupons`,{method:"POST",headers:{"Content-Type":"application/json","x-admin-key":ADMIN_KEY},body:JSON.stringify({_id:cEditId||undefined,code:cForm.code.trim().toUpperCase(),type:cForm.type,value:Number(cForm.value),expiry:cForm.expiry||"",minOrder:Number(cForm.minOrder)||0,active:cForm.active,category:cForm.category||"All Equipment"})}).then(async r=>{ const d=await r.json().catch(()=>({})); if(!r.ok){ setCMsg(d.error==="code exists"?"Ye code pehle se bana hua hai \u2014 doosra code rakho, ya use neeche Edit karo.":"Coupon save nahi ho paya."); return; } setCForm({code:"",type:"percent",value:"",expiry:"",minOrder:"",active:true,category:"All Equipment"}); setCEditId(""); setCMsg("Coupon save ho gaya."); loadCoupons(); }).catch(()=>setCMsg("Coupon save nahi ho paya.")); };
  const couponToggle=(c)=>{ fetch(`${API_URL}/api/coupons`,{method:"POST",headers:{"Content-Type":"application/json","x-admin-key":ADMIN_KEY},body:JSON.stringify({_id:c._id,code:c.code,type:c.type,value:c.value,expiry:c.expiry||"",minOrder:c.minOrder||0,active:c.active===false,category:c.category||"All Equipment"})}).then(()=>loadCoupons()).catch(()=>{}); };
  const couponEdit=(c)=>{ setCEditId(c._id); setCForm({code:c.code,type:c.type,value:String(c.value),expiry:c.expiry||"",minOrder:String(c.minOrder||""),active:c.active!==false,category:c.category||"All Equipment"}); setCMsg(""); };
  const couponDelete=(c)=>{ if(!window.confirm(`Delete coupon ${c.code} permanently?`)) return; fetch(`${API_URL}/api/coupons/${c._id}`,{method:"DELETE",headers:{"x-admin-key":ADMIN_KEY}}).then(()=>loadCoupons()).catch(()=>{}); };
  const reviewStatus=(id,status)=>{ fetch(`${API_URL}/api/reviews/${id}/status`,{method:"POST",headers:{"Content-Type":"application/json","x-admin-key":ADMIN_KEY},body:JSON.stringify({status})}).then(()=>loadReviews()).catch(()=>{}); };
  const reviewDelete=(id)=>{ if(!window.confirm("Delete this review permanently?")) return; fetch(`${API_URL}/api/reviews/${id}`,{method:"DELETE",headers:{"x-admin-key":ADMIN_KEY}}).then(()=>loadReviews()).catch(()=>{}); };
  const nav=[
    ["dashboard","Dashboard","⌂"],["products","Products","▦"],["add","Add Equipment","＋"],["orders","Orders / Rentals","▤"],["users","Users","♙"],["reviews","Reviews","★"],["coupons","Coupons","%"],["offers","Festive Offers","🎁"],["return-policy","Return Policy","↩"]
  ];
  const title=section==="dashboard"?"Dashboard":section==="products"?"Products":section==="add"?(editing?"Edit Equipment":"Add New Equipment"):section==="orders"?"Orders & Rentals":section==="reviews"?"Customer Reviews":section==="coupons"?"Coupons":section==="offers"?"Festive Offers":section==="return-policy"?"Return Policy":"Users";
  return <main className="admin4-app">
    <aside className="admin4-sidebar">
      <div className="admin4-brand"><Logo/><div>ADMINISTRATION</div></div>
      <div className="admin4-menu-label">MAIN MENU</div>
      <nav className="admin4-nav">{nav.map(([id,label,ic])=><button key={id} className={section===id?"active":""} onClick={()=>{setSection(id);if(id!=="add")reset()}}><span className="admin4-nav-icon">{ic}</span><span>{label}</span>{id==="products"&&<b>{products.length}</b>}</button>)}</nav>
      <div className="admin4-side-bottom"><div className="admin4-profile"><div className="admin4-avatar">A</div><div><strong>Administrator</strong><small>admin@inhousegym.com</small></div></div><button className="admin4-logout" onClick={onLogout}><Icon name="logout" size={16}/> Logout</button></div>
    </aside>

    <section className="admin4-main">
      <header className="admin4-header"><div><span className="admin4-eyebrow">INHOUSEGYM ADMIN</span><h1>{title}</h1><p>{section==="dashboard"?"Manage your equipment, rentals and customer activity.":section==="products"?"View, edit or remove equipment from your store.":section==="add"?(editing?"Update the equipment details below.":"Fill in the details to add new equipment to your store."):section==="orders"?"Keep track of customer rental activity.":section==="reviews"?"Approve customer reviews before they appear on the website.":section==="return-policy"?"Edit the return handling-charges notice shown on the home page.":"View registered customer accounts."}</p></div><div className="admin4-header-user"><span className="admin4-status-dot"/> <span>Admin</span></div></header>

      {section==="dashboard"&&<>
        <div className="admin4-stats">
          {[['Total Equipment',products.length,'All catalog items'],['Treadmills',treadmillCount,'Weight capacity tracked'],['Cross Trainers',crossCount,'Available equipment'],['Exercise Bikes',bikeCount,'Available equipment']].map(([t,n,s])=><div className="admin4-stat" key={t}><span>{t}</span><strong>{n}</strong><small>{s}</small></div>)}
        </div>
        <div className="admin4-dashboard-grid">
          <section className="admin4-card"><div className="admin4-card-head"><div><span className="admin4-label">STORE CATALOG</span><h2>Equipment Overview</h2></div><button
  className="admin4-view-products"
  onClick={()=>setSection("products")}
>
  View Products →
</button></div>
            <div className="admin4-category-list">{[['Treadmills',treadmillCount],['Cross Trainers',crossCount],['Exercise Bikes',bikeCount]].map(([name,count])=><div className="admin4-category-row" key={name}><div className="admin4-cat-icon">{name==='Treadmills'?'T':name==='Cross Trainers'?'C':'B'}</div><div><strong>{name}</strong><small>{count} equipment</small></div><span>{products.length?Math.round(count/products.length*100):0}%</span></div>)}</div>
          </section>

        </div>
        <section className="admin4-card"><div className="admin4-card-head"><div><span className="admin4-label">LATEST PRODUCTS</span><h2>Equipment in your store</h2></div><button
  className="admin4-view-all"
  onClick={()=>setSection("products")}
>
  View All →
</button></div><div className="admin4-products-grid">{products.slice(0,6).map(p=><div className="admin4-product-mini" key={p.id}><img src={p.image} alt=""/><div><strong>{p.name}</strong><small>{p.category}</small><span>{money(p.price)} / month</span></div><button onClick={()=>edit(p)}>Edit</button></div>)}</div></section>
      </>}

      {section==="products"&&<section className="admin4-card admin4-products-page"><div className="admin4-card-head"><div><span className="admin4-label">PRODUCT MANAGEMENT</span><h2>All Equipment</h2></div><button className="admin4-primary" onClick={()=>{reset();setSection("add")}}>＋ Add Equipment</button></div><div style={{display:"flex",gap:"10px",flexWrap:"wrap",alignItems:"center",marginBottom:"14px"}}><label style={{fontSize:"12px",fontWeight:700}}>Category <select value={productCategory} onChange={e=>setProductCategory(e.target.value)} style={{padding:"8px 10px",border:"1px solid #ddd",borderRadius:"6px",fontSize:"13px",background:"#fff"}}><option value="All">All Categories</option>{productCategories.filter(c=>c!=="All").map(c=><option key={c} value={c}>{c}</option>)}</select></label><label style={{fontSize:"12px",fontWeight:700}}>Status <select value={productStatus} onChange={e=>setProductStatus(e.target.value)} style={{padding:"8px 10px",border:"1px solid #ddd",borderRadius:"6px",fontSize:"13px",background:"#fff"}}><option value="All">All</option><option value="Enabled">Enabled</option><option value="Disabled">Disabled</option></select></label><span style={{fontSize:"12px",color:"#666"}}>{filteredProducts.length} of {products.length} shown</span></div><div className="admin4-table">{filteredProducts.length===0?<div className="admin4-empty"><b>No products match this filter</b><span>Try a different category or status.</span></div>:filteredProducts.map(p=><div className="admin4-table-row" key={p.id}><div className="admin4-table-product">
  <img src={p.image} alt=""/>
  <div>
    <strong style={{whiteSpace:"normal",overflow:"visible",textOverflow:"clip",wordBreak:"break-word"}}>{p.name}</strong>
    <small>{p.meta}</small>

    {p.popular && (
      <small
        style={{
          color:"#ed1c24",
          fontWeight:"700",
          marginTop:"4px"
        }}
      >
        ⭐ Popular on Home
      </small>
    )}
  </div>
</div><span>{p.category}</span><span>{money(p.price)} / month</span><span>{p.category==="Treadmills"?`${p.maxWeight} kg`:"—"}</span><span>★ {p.rating}</span><div className="admin4-actions">
  <div style={{display:"flex",flexDirection:"column",gap:"8px",width:"252px",flex:"0 0 252px",boxSizing:"border-box",padding:"10px 12px",background:"#fafafa",border:"1px solid #eceef1",borderRadius:"12px",whiteSpace:"nowrap"}}>
  <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
    <span style={{flex:"0 0 62px",fontSize:"10px",fontWeight:800,letterSpacing:".9px",color:"#9ca3af"}}>VISIBILITY</span>
    <label className="equipment-switch" title={p.enabled !== false ? "Disable for users" : "Enable for users"}>
      <input type="checkbox" checked={p.enabled !== false} onChange={() => { const updated = products.map(x => x.id === p.id ? { ...x, enabled: x.enabled === false } : x); onSaveProducts(updated); }} />
      <span className="switch-slider"></span>
    </label>
    <span style={p.enabled !== false ? statusPill("#dcfce7","#166534") : statusPill("#f3f4f6","#6b7280")}>{p.enabled !== false ? "Enabled" : "Disabled"}</span>
  </div>
  <StockSwitches name={p.name} status={p.stockStatus} date={p.availableFrom}
    onChange={(stockStatus,availableFrom)=>onSaveProducts(products.map(x=>x.id===p.id?{...x,stockStatus,availableFrom}:x))}/>
  </div>
  <span className="admin4-seq">
    <button type="button" title="Move Up" disabled={isFirstInCategory(p)} onClick={()=>moveProduct(p,-1)}>↑</button>
    <button type="button" title="Move Down" disabled={isLastInCategory(p)} onClick={()=>moveProduct(p,1)}>↓</button>
  </span>
  <button onClick={()=>edit(p)}>Edit</button>
  <button className="danger" onClick={()=>remove(p.id)}>Delete</button>
</div></div>)}</div></section>}

      {section==="add"&&<section className="admin4-form-card"><div className="admin4-form-top"><div><span className="admin4-label">PRODUCT MANAGEMENT</span><h2>{editing?"Edit Equipment":"Add New Equipment"}</h2><p>{editing?"Update the equipment details below. Changes will appear on the customer website.":"Fill in the details to add a new equipment to your store."}</p></div><button className="admin4-close-form" onClick={()=>{reset();setSection("products")}}>×</button></div><form onSubmit={submit} className="admin4-form-layout"><div className="admin4-form-fields"><div className="admin4-field-grid"><label>Product Name<input value={form.name} onChange={e=>update("name",e.target.value)} placeholder="Enter product name" required/></label><label>Category<select value={form.category} onChange={e=>update("category",e.target.value)}>{productCategories.filter(c=>c!=="All").map(c=><option key={c} value={c}>{c}</option>)}<option value="__new__">＋ Add new category…</option></select></label>{form.category==="__new__"&&(<label>New category name<input value={form.newCategory||""} onChange={e=>update("newCategory",e.target.value)} placeholder="e.g. Dumbbells" required/></label>)}<label>
  1 Month Price (₹)
  <input
    type="number"
    min="0"
    value={form.price}
    onChange={e=>update("price",e.target.value)}
    placeholder="Enter 1 month price"
    required
  />
</label>

<label>
  3 Months Price (₹)
  <input
    type="number"
    min="0"
    value={form.price3Month}
    onChange={e=>update("price3Month",e.target.value)}
    placeholder="Enter 3 month price"
    required
  />
</label>

<label>
  6 Months Price (₹)
  <input
    type="number"
    min="0"
    value={form.price6Month}
    onChange={e=>update("price6Month",e.target.value)}
    placeholder="Enter 6 month price"
    required
  />
</label><label>Max User Weight (kg)<input type="number" min="0" value={form.maxWeight} onChange={e=>update("maxWeight",e.target.value)} placeholder="e.g. 100"/></label>{form.category === "Treadmills" && (
  <label>
    Treadmill Category
    <select
      value={form.treadmillTier}
      onChange={e=>update("treadmillTier",e.target.value)}
    >
     <option value="premium">Standard Load — Up to 110 kg</option>
<option value="gold">High Load — Up to 135 kg</option>
<option value="elite">Max Load — Above 135 kg</option>
    </select>
  </label>
)}<label>Rating (out of 5)<input type="number" min="0" max="5" step="0.1" value={form.rating} onChange={e=>update("rating",e.target.value)} placeholder="4.7"/></label><label>Reviews<input type="number" min="0" value={form.reviews} onChange={e=>update("reviews",e.target.value)} placeholder="0"/></label><label className="wide">Short Info<input value={form.meta} onChange={e=>update("meta",e.target.value)} placeholder="Motorized | Premium"/></label><label className="wide">Image URL<input value={form.image} onChange={e=>update("image",e.target.value)} placeholder="https://..." required/></label><label className="wide">Add Main Photo from Device — Phone / Laptop<input type="file" accept="image/*" onChange={addMainImageFile}/><small>As soon as you select a photo, the Image URL above will be replaced with it and a preview will appear on the side. The URL option will keep working as before.</small></label>

      <label className="wide admin4-checkbox">
  <input
    type="checkbox"
    checked={form.popular === true}
    onChange={e=>update("popular",e.target.checked)}
  />
  <span>⭐ Show this equipment in Popular Equipment on Home Page</span>
</label>
<label className="wide admin4-checkbox">
  <input
    type="checkbox"
    checked={form.enabled !== false}
    onChange={e=>update("enabled",e.target.checked)}
  />
  <span>Show this equipment to users</span>
</label>
<div className="wide">
  <StockSwitches name={form.name||"new equipment"} status={form.stockStatus} date={form.availableFrom}
    onChange={(stockStatus,availableFrom)=>setForm(f=>({...f,stockStatus,availableFrom}))}/>
</div>
<label className="wide">Gallery Images (one image per line — these will appear as side thumbnails on the detail page, add as many as you want)
<textarea value={form.imagesText} onChange={e=>update("imagesText",e.target.value)} placeholder={"https://example.com/photo-1.jpg\nhttps://example.com/photo-2.jpg"}/></label><label className="wide">Add Photos from Device — Phone / Laptop
<input type="file" accept="image/*" multiple onChange={addGalleryFiles}/><small>As soon as you select a photo, it will be added to the Gallery box above. In the preview below, click the × to remove any photo — the removal will only take effect on the website after you click Save Changes.
</small></label>{(form.imagesText||"").split("\n").map(x=>x.trim()).filter(Boolean).length>0&&(<div className="wide" style={{display:"flex",gap:"10px",flexWrap:"wrap",alignItems:"flex-start"}}>{(form.imagesText||"").split("\n").map(x=>x.trim()).filter(Boolean).map((src,i)=>(<span key={i} style={{position:"relative",display:"inline-block"}}><img src={src} alt="" style={{width:"56px",height:"56px",objectFit:"cover",borderRadius:"8px",border:"1px solid #eee",display:"block"}}/><button type="button" aria-label="Remove photo" onClick={()=>{const lines=(form.imagesText||"").split("\n").map(x=>x.trim()).filter(Boolean);lines.splice(i,1);update("imagesText",lines.join("\n"));}} style={{position:"absolute",top:"-7px",right:"-7px",width:"20px",height:"20px",borderRadius:"50%",background:"#e11d2e",color:"#fff",border:"none",cursor:"pointer",fontSize:"13px",lineHeight:"20px",padding:0}}>×</button></span>))}</div>)}<label className="wide">Description<textarea value={form.description} onChange={e=>update("description",e.target.value)} placeholder="Enter product description"/></label><label className="wide">Description Points (one point per line — these will appear as bullet points in the Description tab)
<textarea value={form.detailsText} onChange={e=>update("detailsText",e.target.value)} placeholder={"Motor: 2.5 HP Continuous\nSpeed: Up to 16 Km/hr\nQuick access speed keys."}/></label><label className="wide">Specifications (one per line as Name: Value — these will appear as extra rows in the Specifications tab)
<textarea value={form.specsText} onChange={e=>update("specsText",e.target.value)} placeholder={"Motor: 2.5 HP\nIncline: Manual\nDisplay: LCD"}/></label></div><div className="admin4-form-actions"><button type="button" className="admin4-cancel" onClick={()=>{reset();setSection("products")}}>Cancel</button><button type="submit" className="admin4-primary">{editing?"Save Changes":"Add Equipment"}</button></div></div><aside className="admin4-preview"><span className="admin4-label">IMAGE PREVIEW</span>{form.image?<img src={form.image} alt="Preview"/>:<div className="admin4-placeholder"><span>＋</span><b>No image selected</b><small>Paste an image URL to preview</small></div>}<div className="admin4-preview-copy"><strong>{form.name||"Product Name"}</strong><span>{form.category==="__new__"?(form.newCategory||"New category"):form.category} · {form.price?money(Number(form.price)):"₹0"} / month</span>{form.category==="Treadmills"&&form.maxWeight&&<small>Max user weight: {form.maxWeight} kg</small>}</div></aside></form></section>}

      {section==="orders"&&<section className="admin4-card"><div className="admin4-card-head"><div><span className="admin4-label">RENTALS</span><h2>Orders & Rentals</h2></div>{rentals.some(r=>r.status!=="Cancelled"&&parsePreBook(r.name).pre)&&<span className="pb-count">{rentals.filter(r=>r.status!=="Cancelled"&&parsePreBook(r.name).pre).length} Pre-Book</span>}{cancelledRentals.length>0&&<span className="admin-cancel-count">{cancelledRentals.length} cancelled</span>}</div>{cancelledRentals.length>0&&<div className="admin-cancel-alert"><strong>Rental cancellation received</strong><span>{cancelledRentals.length} customer rental{cancelledRentals.length>1?"s have":" has"} been cancelled.</span>{latestAdminAlert?.order&&<small>Latest: Order #{latestAdminAlert.order}</small>}</div>}{rentals.length>0&&<div className="admin-bulk-bar"><label><input type="checkbox" checked={selectedRentals.length>0&&selectedRentals.length===rentals.length} onChange={()=>{setSelectedRentals(selectedRentals.length===rentals.length?[]:rentals.map(rentalKey));}}/> Select All</label><span>{selectedRentals.length} selected</span><button type="button" className="admin-delete-record" disabled={selectedRentals.length===0} onClick={deleteSelectedRentals}>Delete Selected ({selectedRentals.length})</button></div>}{rentals.length===0?
<div className="admin4-empty"><b>No rental records yet</b><span>Customer orders will appear here after checkout.</span></div>:<div className="admin4-table admin-orders-table">{rentals.map((r,i)=><div className={`admin4-table-row admin-order-row ${r.status==='Cancelled'?'admin-cancelled-row':''}${parsePreBook(r.name).pre?' admin-prebook-row':''}`} key={i}><input type="checkbox" className="admin-row-check" checked={selectedRentals.includes(rentalKey(r))} onChange={()=>toggleRental(r)} aria-label="Select order"/><div className="admin4-table-product">
<img src={r.image} alt=""/><div><strong><PreName name={r.name}/></strong><small>Order #{r.order||'—'}</small><small className="admin-order-date">{(()=>{const d=r.orderDate||(r.id&&!isNaN(Number(r.id))?Number(r.id):r.createdAt);return d?new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"—";})()}</small></div></div><div className="admin-customer-info"><strong>{r.customerName||"Customer"}</strong><small>{r.customerPhone||"Phone not available"}</small>{(()=>{const em=r.contactEmail||r.customerEmail;return em?<small><a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(em)}&su=${encodeURIComponent(`Your InHouseGym order #${r.order||""}`)}&body=${encodeURIComponent(`Hi ${r.customerName||""},\n\n`)}`} target="_blank" rel="noopener noreferrer" title="Email this customer in Gmail" style={{color:"#e31b23",fontWeight:600}}>✉ {em}</a></small>:<small>Email not available</small>;})()}<small>{r.customerAddress||"Address not available"}</small><small>{r.customerCity||""} {r.customerPin||""}</small></div>
<span>{r.duration} month</span><span className={r.status==='Cancelled'?"admin4-cancelled":"admin4-active"}>{r.status||"Active"}</span><span>{money(r.rentalPrice||r.price)}</span><button className="admin-delete-record" onClick={()=>removeRental(i)}>Delete</button></div>)}</div>}</section>}

      {section==="users"&&<section className="admin4-card"><div className="admin4-card-head"><div><span className="admin4-label">CUSTOMERS</span><h2>Registered Users</h2></div></div>{users.length===0?<div className="admin4-empty"><b>No registered users yet</b><span>Users will appear here when they create an account.</span></div>:<div className="admin4-user-list">{users.map((u,i)=><div className="admin4-user-row" key={i}><div className="admin4-avatar">{(u.name||'U')[0].toUpperCase()}</div><div><strong>{u.name||"Member"}</strong><small>{u.email}</small></div><div className="admin-user-docs">{u.customerAadhaarFile?<button type="button" className="admin-doc-btn" onClick={()=>openDocument(u.customerAadhaarFile)}
>View Aadhaar</button>:null}{u.customerPanFile?<button type="button" className="admin-doc-btn" onClick={()=>openDocument(u.customerPanFile)}
>View PAN</button>:null}</div><span>Customer</span><button className="admin-delete-record" onClick={()=>removeUser(i)}>Delete</button></div>)}</div>}</section>}
      {section==="reviews"&&<section className="admin4-card"><div className="admin4-card-head"><div><span className="admin4-label">REVIEWS</span><h2>Customer Reviews</h2></div><span className="review-admin-count">{serverReviews.filter(r=>r.status!=="approved").length} pending</span></div>{serverReviews.length===0?<div className="admin4-empty"><b>No reviews yet</b><span>Reviews written by customers on the website will appear here for approval.</span></div>:<div className="review-admin-list">{serverReviews.map(r=><div className="review-admin-item" key={r._id}><div className="review-admin-main"><div className="review-admin-top"><strong>{r.name}</strong><span className="review-admin-stars">{"★".repeat(r.rating||5)}{"☆".repeat(5-(r.rating||5))}</span><span className={`review-admin-chip ${r.status==="approved"?"ok":""}`}>{r.status==="approved"?"Approved":"Pending"}</span></div><p>{r.text}</p><small>{r.product?`Equipment: ${r.product} · `:""}{r.createdAt?new Date(r.createdAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):""}</small></div><div className="review-admin-actions">{r.status!=="approved"&&<button type="button" className="review-approve-btn" onClick={()=>reviewStatus(r._id,"approved")}>Approve</button>}<button type="button" className="review-delete-btn" onClick={()=>reviewDelete(r._id)}>Delete</button></div></div>)}</div>}</section>}
      {section==="coupons"&&<section className="admin4-card"><div className="admin4-card-head"><div><span className="admin4-label">COUPONS</span><h2>Coupon Codes</h2></div><span className="review-admin-count">{serverCoupons.filter(c=>c.active!==false).length} active</span></div>
      <div className="coupon-home-toggle"><div><b>Show coupons on Home page</b><span>When ON, coupon cards appear on the home page before Popular Equipment. When OFF, the cards stay hidden. Customers can still apply coupons at checkout.</span></div><button type="button" className={`coupon-pill ${offer?.showCouponsOnHome!==false?"on":""}`} onClick={()=>setOffer({...offer,showCouponsOnHome:offer?.showCouponsOnHome===false?true:false})}>{offer?.showCouponsOnHome!==false?"ON \u2014 Showing":"OFF \u2014 Hidden"}</button></div>
      <div className="coupon-admin-form">
        <label>Coupon Code<input value={cForm.code} onChange={e=>setCForm({...cForm,code:e.target.value.toUpperCase()})} placeholder="e.g. DIWALI20"/></label>
        <label>Discount Type<select value={cForm.type} onChange={e=>setCForm({...cForm,type:e.target.value})}><option value="percent">Percent (%)</option><option value="flat">Flat (₹)</option></select></label>
        <label>Discount Value<input type="number" value={cForm.value} onChange={e=>setCForm({...cForm,value:e.target.value})} placeholder={cForm.type==="flat"?"500":"10"}/></label>
        <label>Expiry Date<input type="date" value={cForm.expiry} onChange={e=>setCForm({...cForm,expiry:e.target.value})}/></label>
        <label>Min. Order (₹, optional)<input type="number" value={cForm.minOrder} onChange={e=>setCForm({...cForm,minOrder:e.target.value})} placeholder="0"/></label><label>Category<select value={cForm.category} onChange={e=>setCForm({...cForm,category:e.target.value})}><option value="All Equipment">All Equipment</option>{productCategories.filter(c=>c!=="All").map(c=><option key={c} value={c}>{c}</option>)}</select></label>
        <label className="coupon-active-check"><input type="checkbox" checked={cForm.active} onChange={e=>setCForm({...cForm,active:e.target.checked})}/> Active</label>
        <button type="button" className="coupon-save-btn" onClick={couponSave}>{cEditId?"Save Changes":"Add Coupon"}</button>
        {cEditId&&<button type="button" className="coupon-cancel-btn" onClick={()=>{setCEditId("");setCForm({code:"",type:"percent",value:"",expiry:"",minOrder:"",active:true,category:"All Equipment"});setCMsg("");}}>Cancel Edit</button>}
      </div>
      {cMsg&&<p className="coupon-admin-msg">{cMsg}</p>}
      {serverCoupons.length===0?<div className="admin4-empty"><b>No coupons yet</b><span>Coupons you add here will appear as colorful cards on the home page (before Popular Equipment) and will work at checkout.</span></div>:
      <table className="coupon-table"><thead><tr><th>CODE</th><th>DISCOUNT</th><th>CATEGORY</th><th>EXPIRY</th><th>MIN ORDER</th><th>USED</th><th>STATUS</th><th></th></tr></thead><tbody>
      {serverCoupons.map(c=><tr key={c._id}><td><b>{c.code}</b></td><td>{c.type==="flat"?`\u20B9${c.value} OFF`:`${c.value}% OFF`}</td><td>{c.category&&c.category!=="All Equipment"?c.category:"All"}</td><td>{c.expiry?new Date(c.expiry+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"No expiry"}</td><td>{c.minOrder>0?`\u20B9${c.minOrder}`:"\u2014"}</td><td>{c.usedCount||0} times</td><td><button type="button" className={`coupon-pill ${c.active!==false?"on":""}`} onClick={()=>couponToggle(c)}>{c.active!==false?"Active":"Off"}</button></td><td className="coupon-actions"><button type="button" onClick={()=>couponEdit(c)}>Edit</button><button type="button" className="del" onClick={()=>couponDelete(c)}>Delete</button></td></tr>)}
      </tbody></table>}
      </section>}
      {section==="offers" &&
<section className="admin4-form-card">

  <div className="admin4-form-top">
    <div>
      <span className="admin4-label">MARKETING</span>
      <h2>Festive Offer</h2>
      <p>Apply a discount across your store.</p>
    </div>
  </div>

  <div className="admin4-field-grid">

    <label>
      Offer Title
      <input
        value={offer.title}
        onChange={e=>setOffer({...offer,title:e.target.value})}
        placeholder="Diwali Sale"
      />
    </label>
    <label>
  Category
  <select
    value={offer.category}
    onChange={e=>setOffer({...offer,category:e.target.value})}
  >
    <option>All Equipment</option>
    {productCategories.filter(c=>c!=="All").map(c=><option key={c}>{c}</option>)}
  </select>
</label>

    <label>
      Discount (%)
      <input
        type="number"
        value={offer.discount}
        onChange={e=>setOffer({...offer,discount:Number(e.target.value)})}
      />
    </label>

    <label>
      Offer ends on (optional)
      <input
        type="datetime-local"
        value={toDateTimeLocal(offer.end)}
        onChange={e=>setOffer({...offer,end:e.target.value?new Date(e.target.value).toISOString():""})}
      />
    </label>

    <label className="wide admin4-checkbox">
      <input
        type="checkbox"
        checked={offer.enabled}
        onChange={e=>setOffer({...offer,enabled:e.target.checked})}
      />
      <span>Enable Offer</span>
    </label>

  </div>

  <div className="admin4-preview-offer">
    <h3>{offer.title || "Offer Preview"}</h3>
    <p>
  {offer.discount}% OFF on {offer.category}{offer.end?` · Ends ${formatOfferEnd(offer.end)}`:""}
</p>
  </div>

  <div style={{marginTop:"24px"}}>
    <span className="admin4-label">INDIVIDUAL EQUIPMENT OFFERS</span>
    <h3 style={{margin:"6px 0 4px"}}>Equipment-wise Discount (%)</h3>
    <p style={{margin:"0 0 12px",color:"#666",fontSize:"14px"}}>
      Jis equipment ke aage % bharogi, usi par utna hi individual offer lagega — upar wale category offer se alag. Khaali ya 0 rakha to us equipment par category wala offer hi lagega. Ye bhi Enable Offer ON hone par hi chalega, aur changes apne aap save ho jate hain.
    </p>
    <div style={{display:"grid",gap:"10px"}}>
      {products.map(p=>(
        <label key={p.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px",border:"1px solid #eee",borderRadius:"10px",padding:"10px 14px"}}>
          <span style={{fontSize:"14px"}}><b>{p.name}</b> <small style={{color:"#888"}}>· {p.category}</small></span>
          <span style={{display:"flex",alignItems:"center",gap:"6px"}}>
            <input
              type="number"
              min="0"
              max="100"
              style={{width:"90px"}}
              value={offer.productOffers?.[p.id] ?? ""}
              onChange={e=>setOffer({...offer,productOffers:{...(offer.productOffers||{}),[p.id]:Number(e.target.value)}})}
              placeholder="0"
            />
            <small>% OFF</small>
          </span>
        </label>
      ))}
    </div>
  </div>

</section>}
      {section==="return-policy"&&<section className="admin4-card">
        <div className="admin4-form-top">
          <div>
            <span className="admin4-label">POLICY</span>
            <h2>Return Policy Notice</h2>
            <p>Shown on the home page under the Why InHouseGym section.</p>
          </div>
        </div>
        <div className="admin4-field-grid">
          <label>
            Title
            <input value={returnPolicy.title} onChange={e=>setReturnPolicy({...returnPolicy,title:e.target.value})} placeholder="Easy Returns" />
          </label>
          <label>
            Handling Charges (₹)
            <input type="number" min="0" value={returnPolicy.amount} onChange={e=>{const n=Number(e.target.value)||0;setReturnPolicy(p=>({...p,amount:n,message:(p.message||"").replace(/₹[\d,]+/,"₹"+n)}));}} placeholder="500" />
          </label>
          <label className="wide">
            Message
            <input value={returnPolicy.message} onChange={e=>setReturnPolicy({...returnPolicy,message:e.target.value})} placeholder="Equipment return karne par sirf ₹500 handling charges apply honge. No hidden fees." />
          </label>
          <label>
            Effective from (optional)
            <input type="date" value={returnPolicy.effectiveFrom||""} onChange={e=>setReturnPolicy({...returnPolicy,effectiveFrom:e.target.value})} />
          </label>
          <label className="wide admin4-checkbox">
            <input type="checkbox" checked={returnPolicy.enabled!==false} onChange={e=>setReturnPolicy({...returnPolicy,enabled:e.target.checked})} />
            <span>Show on home page</span>
          </label>
        </div>
        <p style={{fontSize:"11px",color:"#777",marginTop:"12px"}}>Changes save automatically. If the backend does not have the new server.js yet, edits will show only on this device until the backend is updated.</p>
      </section>}
      
    </section>
    
  </main>;
}
function ForgotPassword({onClose,onBackToLogin}) {

  const [step,setStep] = useState(1);

  const [email,setEmail] = useState("");
  const [otp,setOtp] = useState("");

  const [newPassword,setNewPassword] = useState("");
  const [confirmPassword,setConfirmPassword] = useState("");

  const [showNewPassword,setShowNewPassword] = useState(false);
  const [showConfirmPassword,setShowConfirmPassword] = useState(false);

  const [error,setError] = useState("");
  const [message,setMessage] = useState("");
  const [loading,setLoading] = useState(false);


  const handleSendOTP = async (e) => {

    e.preventDefault();

    setError("");
    setMessage("");

    const cleanEmail =
      email.trim().toLowerCase();

    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    const backendUsers = await getBackendJSON(`${API_URL}/api/users`, true);
    const localUsersForReset = getStorage("fitrent_users", []);
    const users = Array.isArray(backendUsers)
      ? [...backendUsers, ...localUsersForReset.filter(lu=>!backendUsers.some(bu=>(bu.email||"").toLowerCase()===(lu.email||"").toLowerCase()))]
      : localUsersForReset;

    const user =
      users.find(
        u =>
          (u.email || "").toLowerCase()
          === cleanEmail
      );

    if (!user) {
      setError(
        "No account found with this email address."
      );
      return;
    }

    setLoading(true);

    try {

      await sendPasswordResetOTP(
        cleanEmail,
        user.name
      );

      setStep(2);

      setMessage(
        "OTP sent successfully. Please check your email."
      );
    } catch (error) {

      console.error(error);

      setError(
        "Unable to send OTP. Please try again."
      );

    } finally {

      setLoading(false);

    }
  };


  const handleVerifyOTP = (e) => {

    e.preventDefault();

    setError("");

    const data =
      getStorage(
        "fitrent_password_reset",
        null
      );

    if (!data) {

      setError(
        "OTP expired. Please request a new OTP."
      );

      return;
    }

    if (Date.now() > data.expiresAt) {

      localStorage.removeItem(
        "fitrent_password_reset"
      );

      setError(
        "OTP expired. Please request a new OTP."
      );

      return;
    }

    if (otp.trim() !== data.otp) {

      setError("Incorrect OTP.");

      return;
    }

    setStep(3);
  };


  const handleResetPassword = async (e) => {

    e.preventDefault();

    setError("");

    if (newPassword.length < 6) {

      setError(
        "Password must be at least 6 characters."
      );

      return;
    }

    if (newPassword !== confirmPassword) {

      setError(
        "Passwords do not match."
      );

      return;
    }

    const data =
      getStorage(
        "fitrent_password_reset",
        null
      );

    if (!data) {

      setError(
        "Reset session expired. Please start again."
      );

      return;
    }

    const users =
      getStorage(
        "fitrent_users",
        []
      );

    const updatedUsers =
      users.map(user =>
        user.email.toLowerCase()
        === data.email
          ? {
              ...user,
              password:newPassword
            }
          : user
      );

    localStorage.setItem(
      "fitrent_users",
      JSON.stringify(updatedUsers)
    );

    // Also update the password on the backend, so login works from any device with the new password.
    await callApi("POST", `${API_URL}/api/auth/reset-password`, { email: data.email, newPassword }, false);

    localStorage.removeItem(
      "fitrent_password_reset"
    );

    setStep(4);
  };


  return (
    <div className="modal-backdrop">

      <div className="auth-card">

        <button
          className="modal-close"
          onClick={onClose}
        >
          <Icon name="close"/>
        </button>

        <Logo/>


        {step === 1 && (

          <>
            <span className="section-kicker">
              PASSWORD RESET
            </span>

            <h2>
              Forgot your password?
            </h2>

            <p>
              Enter your registered email
              address and we'll send you
              a verification code.
            </p>


            <form onSubmit={handleSendOTP}>

              <label>
                Email Address

                <input
                  type="email"
                  value={email}
                  onChange={
                    e => setEmail(e.target.value)
                  }
                  placeholder="you@example.com"
                  required
                />
              </label>


              {error && (
                <div className="auth-error">
                  {error}
                </div>
              )}


              <button
                className="dark-btn full"
                type="submit"
                disabled={loading}
              >
                {loading
                  ? "Sending..."
                  : "Send OTP"
                }

                <Icon
                  name="arrow"
                  size={16}
                />
              </button>

            </form>
          </>
        )}


        {step === 2 && (

          <>
            <span className="section-kicker">
              VERIFY OTP
            </span>

            <h2>
              Enter your OTP
            </h2>

            <p>
              We sent a 6-digit OTP to
              <br/>
              <b>{email}</b>
            </p>


            <form onSubmit={handleVerifyOTP}>

              <label>
                OTP

                <input
                  type="text"
                  value={otp}
                  onChange={
                    e => setOtp(e.target.value)
                  }
                  maxLength="6"
                  placeholder="Enter 6-digit OTP"
                  required
                />
              </label>


              {error && (
                <div className="auth-error">
                  {error}
                </div>
              )}


              {message && (
                <div className="auth-success">
                  {message}
                  <div className="otp-note">
                    Note: If you don't see the OTP in your inbox, please check your <strong>Spam/Junk folder.</strong>
                  </div>
                </div>
              )}


              <button
                className="dark-btn full"
                type="submit"
              >
                Verify OTP

                <Icon
                  name="arrow"
                  size={16}
                />
              </button>

            </form>
          </>
        )}


        {step === 3 && (

          <>
            <span className="section-kicker">
              NEW PASSWORD
            </span>

            <h2>
              Create new password
            </h2>


            <form
              onSubmit={handleResetPassword}
            >

              <label>
                New Password

                <div className="password-field">

                  <input
                    type={
                      showNewPassword
                        ? "text"
                        : "password"
                    }
                    value={newPassword}
                    onChange={
                      e =>
                        setNewPassword(
                          e.target.value
                        )
                    }
                    placeholder="Enter new password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowNewPassword(
                        !showNewPassword
                      )
                    }
                  >
                    👁
                  </button>

                </div>

              </label>


              <label>
                Confirm Password

                <div className="password-field">

                  <input
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={
                      e =>
                        setConfirmPassword(
                          e.target.value
                        )
                    }
                    placeholder="Confirm new password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                  >
                    👁
                  </button>

                </div>

              </label>


              {error && (
                <div className="auth-error">
                  {error}
                </div>
              )}


              <button
                className="dark-btn full"
                type="submit"
              >
                Reset Password

                <Icon
                  name="arrow"
                  size={16}
                />
              </button>

            </form>
          </>
        )}


        {step === 4 && (

          <>
            <span className="section-kicker">
              SUCCESS
            </span>

            <h2>
              Password reset successfully
            </h2>

            <p>
              Your password has been updated.
              You can now login with your
              new password.
            </p>


            <button
              className="dark-btn full"
              onClick={onBackToLogin}
            >
              Back to Login

              <Icon
                name="arrow"
                size={16}
              />
            </button>

          </>
        )}

      </div>

    </div>
  );
}


function AdminAuth({onClose,onLogin}) {
  const [email,setEmail]=useState(""),[pass,setPass]=useState(""),[error,setError]=useState("");
  const submit=e=>{e.preventDefault(); if(email.trim().toLowerCase()===ADMIN_EMAIL&&pass===ADMIN_PASSWORD){onLogin({name:"Admin",email:ADMIN_EMAIL,role:"admin"});}else setError("Invalid admin email or password.")};
  return <div className="modal-backdrop" onMouseDown={e=>e.target===e.currentTarget&&onClose()}><div className="auth-card admin-login-card"><button className="modal-close" onClick={onClose}><Icon name="close"/></button><Logo/><span className="section-kicker">ADMIN ACCESS</span><h2>Admin Login</h2><p className="admin-login-note">Use the admin account to manage equipment on this demo website.</p><form onSubmit={submit} autoComplete="off"><label>Admin Email<input type="email" name="admin-login-email" value={email} onChange={e=>setEmail(e.target.value)} onFocus={e=>e.currentTarget.removeAttribute("readonly")} autoComplete="off" readOnly required/></label><label>Password<input type="password" name="admin-login-password" value={pass} onChange={e=>setPass(e.target.value)} onFocus={e=>e.currentTarget.removeAttribute("readonly")} placeholder="Enter admin password" autoComplete="new-password" readOnly required/></label>{error&&<div className="admin-error">{error}</div>}<button className="dark-btn full" type="submit">Open Admin Dashboard <Icon name="arrow" size={16}/></button></form><div className="demo-note">Demo admin: admin@inhousegym.com · Password: admin123</div></div></div>;
}

function App(){
  const [page,setPage]=useState(()=> window.location.pathname==="/admin" ? "admin" : window.location.pathname==="/admin-login" ? "admin-login" : "home"),[shopCategory,setShopCategory]=useState("All Equipment"),[user,setUser]=useState(()=>{const saved=getStorage("fitrent_user",null); const accounts=getStorage("fitrent_users",[]); return saved && accounts.some(a=>(a.email||"").toLowerCase()===(saved.email||"").toLowerCase()) ? saved : null;}),[admin,setAdmin]=useState(()=>getStorage(ADMIN_STORAGE_KEY,null)),[cart,setCart]=useState(()=>getStorage("fitrent_cart",[])),[checkoutItems,setCheckoutItems]=useState([]),[auth,setAuth]=useState(null),[authPurpose,setAuthPurpose]=useState(null),[pendingRent,setPendingRent]=useState(null),[showCart,setShowCart]=useState(false),[checkout,setCheckout]=useState(false),[selected,setSelected]=useState(null),[catalog,setCatalog]=useState(() => {
  const stored = getStorage(PRODUCT_STORAGE_KEY, null);
  const storedProducts = Array.isArray(stored) ? stored : [];
  const deletedIds = new Set(getStorage(DELETED_PRODUCT_STORAGE_KEY, []));
  const storedIds = new Set(storedProducts.map(p => p.id));

  // Keep saved admin changes, add newly shipped default products,
  // but never bring back equipment that the admin deleted.
  const merged = [
    ...storedProducts,
    ...products.filter(p => !storedIds.has(p.id) && !deletedIds.has(p.id))
  ];

  return merged.map(p => ({
    ...p,
    popular: p.popular ?? false,
    enabled: p.enabled ?? true
  }));
});
const deleteProduct = (id) => {
  // Remember the deletion so a default product cannot return after refresh.
  const deletedIds = getStorage(DELETED_PRODUCT_STORAGE_KEY, []);
  if (!deletedIds.includes(id)) {
    localStorage.setItem(
      DELETED_PRODUCT_STORAGE_KEY,
      JSON.stringify([...deletedIds, id])
    );
  }

  setCatalog(prev => {
    const updated = prev.filter(p => p.id !== id);

    // Save immediately so the deletion survives refresh.
    try{ localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(updated)); }catch(e){}

    // Update any other open tab/window.
    window.dispatchEvent(
      new CustomEvent("fitrent-products-updated", {
        detail: updated
      })
    );

    return updated;
  });

  // If deleted equipment was already in cart, remove it there too.
  setCart(prev => prev.filter(item => item.id !== id));

  // If its detail page was open, close it.
  setSelected(prev => prev && prev.id === id ? null : prev);
};
  const [offer, setOffer] = useState(() =>
  getStorage(OFFER_STORAGE_KEY,{
    enabled:false,
    title:"",
    discount:0,
    category:"All Equipment",
    productOffers:{},
    start:"",
    end:""
  })
);
  const [returnPolicy, setReturnPolicy] = useState(() =>
  getStorage(RETURN_POLICY_STORAGE_KEY,{
    enabled:true,
    title:"Easy Returns",
    amount:500,
    message:"Equipment return karne par sirf ₹500 handling charges apply honge. No hidden fees.",
    effectiveFrom:""
  })
);

useEffect(()=>{
  try{ localStorage.setItem(OFFER_STORAGE_KEY, JSON.stringify(offer)); }catch(e){}
},[offer]);
useEffect(()=>{
  try{ localStorage.setItem(RETURN_POLICY_STORAGE_KEY, JSON.stringify(returnPolicy)); }catch(e){}
},[returnPolicy]);
  useEffect(() => {
  const disabledIds = new Set(
    catalog.filter(p => p.enabled === false).map(p => p.id)
  );
  // Jo abhi rent ke liye available nahi, wo cart se hat jaye
  const unavailableIds = new Set(
    catalog.filter(p => p.enabled === false || !getStock(p).canRent).map(p => p.id)
  );

  setCart(prev => {
    const updated = prev.filter(item => !unavailableIds.has(item.id));
    return updated.length === prev.length ? prev : updated;
  });

  setSelected(prev =>
    prev && disabledIds.has(prev.id) ? null : prev
  );
}, [catalog]);

const cartSyncReady=useRef(false);
useEffect(()=>{
  try{ localStorage.setItem("fitrent_cart",JSON.stringify(cart));
  if(user?.email) localStorage.setItem("fitrent_cart_email",user.email); }catch(e){}
  if(!user?.email || !cartSyncReady.current) return;
  fetch(`${API_URL}/api/cart`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:user.email,items:cart})}).catch(()=>{});
},[cart,user?.email]);
useEffect(()=>{
  if(!user?.email){cartSyncReady.current=false;return;}
  cartSyncReady.current=false;
  (async()=>{
    try{
      const res=await fetch(`${API_URL}/api/cart?email=${encodeURIComponent(user.email)}`);
      const serverCart=await res.json();
      if(Array.isArray(serverCart)){
        const cartOwner=localStorage.getItem("fitrent_cart_email");
        const localCart=(!cartOwner || cartOwner===user.email) ? getStorage("fitrent_cart",[]) : [];
        const merged=[...serverCart];
        localCart.forEach(item=>{if(!merged.some(m=>m.key===item.key)) merged.push(item);});
        setCart(merged);
        localStorage.setItem("fitrent_cart",JSON.stringify(merged));
        localStorage.setItem("fitrent_cart_email",user.email);
        await fetch(`${API_URL}/api/cart`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:user.email,items:merged})}).catch(()=>{});
      }
    }catch{}
    cartSyncReady.current=true;
  })();
},[user?.email]);

  // Even if storage is full, the page must not go blank — the local copy is only a cache,
  // the real save happens on the backend, so silently continue on error.
  useEffect(()=>{try{localStorage.setItem(PRODUCT_STORAGE_KEY,JSON.stringify(catalog))}catch(e){console.warn("Local catalog copy save nahi ho payi (storage full?), backend save chalta rahega.",e)}},[catalog]);
  // ---------- Backend sync: latest data from the server on load, send to the server on admin save ---------
  const backendReady = useRef(false);
  const catalogTouched = useRef(false);
  const firstCatalogRun = useRef(true);
  useEffect(() => {
    if (firstCatalogRun.current) { firstCatalogRun.current = false; return; }
    catalogTouched.current = true;
  }, [catalog]);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${API_URL}/api/products`);
        const data = await res.json();
        if (!cancelled && !catalogTouched.current && Array.isArray(data) && data.length) {
          const deletedIds = new Set(getStorage(DELETED_PRODUCT_STORAGE_KEY, []));
          const serverCatalog = data
            .filter(p => !deletedIds.has(p.id))
            .map(p => ({ ...p, popular: p.popular ?? false, enabled: p.enabled ?? true }));
          if (serverCatalog.length) {
            setCatalog(serverCatalog);
            localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(serverCatalog));
          }
        }
      } catch (e) { /* backend offline — local data chalega */ }
      try {
        const res2 = await fetch(`${API_URL}/api/offer`);
        const offerData = await res2.json();
        if (!cancelled && offerData) {
          setOffer(offerData);
          localStorage.setItem(OFFER_STORAGE_KEY, JSON.stringify(offerData));
        }
      } catch (e) { /* ignore */ }
      try {
        const res3 = await fetch(`${API_URL}/api/return-policy`);
        const policyData = await res3.json();
        if (!cancelled && policyData) {
          setReturnPolicy(policyData);
          localStorage.setItem(RETURN_POLICY_STORAGE_KEY, JSON.stringify(policyData));
        }
      } catch (e) { /* ignore */ }
      if (!cancelled) backendReady.current = true;
    })();
    return () => { cancelled = true; };
  }, []);
  useEffect(() => {
    if (!backendReady.current || !admin) return;
    fetch(`${API_URL}/api/products`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-admin-key": ADMIN_KEY },
      body: JSON.stringify(catalog)
    }).catch(() => {});
  }, [catalog]);
  useEffect(() => {
    if (!backendReady.current || !admin) return;
    fetch(`${API_URL}/api/offer`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-admin-key": ADMIN_KEY },
      body: JSON.stringify(offer)
    }).catch(() => {});
  }, [offer]);
  useEffect(() => {
    if (!backendReady.current || !admin) return;
    fetch(`${API_URL}/api/return-policy`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-admin-key": ADMIN_KEY },
      body: JSON.stringify(returnPolicy)
    }).catch(() => {});
  }, [returnPolicy]);
  // Browser Back: create one history entry on every page / product-detail change,
  // so pressing Back goes to the site's previous page instead of leaving the site
  // (works on laptop and mobile).
  const catalogRef=useRef(null);
  const productReturnRef=useRef(null);
  const restoreScrollRef=useRef(null);
  const selectedRef=useRef(null);
  const isFirstNav=useRef(true);
  const navFromPop=useRef(false);
  useEffect(()=>{catalogRef.current=catalog;},[catalog]);
  useEffect(()=>{selectedRef.current=selected;},[selected]);
  useEffect(()=>{
    const firstPage=(page==="admin"||page==="admin-login")?"home":page;
    try{window.history.replaceState({page:firstPage,productId:null},"");}catch(e){}
    if(page==="admin"||page==="admin-login"){try{window.history.pushState({page,productId:null},"");}catch(e){}}
  },[]);
  useEffect(()=>{
    if(isFirstNav.current){isFirstNav.current=false;return;}
    if(navFromPop.current){navFromPop.current=false;return;}
    try{window.history.pushState({page,productId:selected?selected.id||null:null},"");}catch(e){}
  },[page,selected]);
  useEffect(()=>{
    const onPopState=()=>{
      navFromPop.current=true;
      const st=window.history.state;
      if(st&&st.page){
        setPage(st.page);
        if(st.productId){
          const p=(catalogRef.current||[]).find(x=>String(x.id)===String(st.productId));
          setSelected(p||null);
        }else{
          if(selectedRef.current && productReturnRef.current){
            setShopCategory(productReturnRef.current.category || "All Equipment");
            restoreScrollRef.current=productReturnRef.current.scrollY || 0;
          }
          setSelected(null);
        }
      }else{
        if(selectedRef.current && productReturnRef.current){
          setShopCategory(productReturnRef.current.category || "All Equipment");
          restoreScrollRef.current=productReturnRef.current.scrollY || 0;
        }
        setSelected(null);setPage("home");
      }
    };
    window.addEventListener("popstate",onPopState);
    return()=>window.removeEventListener("popstate",onPopState);
  },[]);
  useEffect(() => {
    if (selected) {
      window.scrollTo(0, 0);
      return;
    }
    if (restoreScrollRef.current !== null) {
      const y = restoreScrollRef.current;
      restoreScrollRef.current = null;
      requestAnimationFrame(() => window.scrollTo(0, y));
      return;
    }
    window.scrollTo(0, 0);
  }, [page, selected]);

  useEffect(() => {
  const handleProductsUpdated = (event) => {
    if (Array.isArray(event.detail)) {
      setCatalog(event.detail);
    }
  };

  const handleStorageChange = (event) => {
    if (event.key === PRODUCT_STORAGE_KEY) {
      try {
        const updated = JSON.parse(event.newValue || "[]");

        setCatalog(
          updated.map(p => ({
            ...p,
            popular: p.popular ?? false,
            enabled: p.enabled ?? true
          }))
        );
      } catch {
        // Ignore invalid localStorage data
      }
    }
  };

  window.addEventListener(
    "fitrent-products-updated",
    handleProductsUpdated
  );

  window.addEventListener(
    "storage",
    handleStorageChange
  );

  return () => {
    window.removeEventListener(
      "fitrent-products-updated",
      handleProductsUpdated
    );

    window.removeEventListener(
      "storage",
      handleStorageChange
    );
  };
}, []);
  useEffect(()=>{try{if(user)localStorage.setItem("fitrent_user",JSON.stringify(user));else localStorage.removeItem("fitrent_user")}catch(e){}},[user]);
  useEffect(()=>{try{if(admin)localStorage.setItem(ADMIN_STORAGE_KEY,JSON.stringify(admin));else localStorage.removeItem(ADMIN_STORAGE_KEY)}catch(e){}},[admin]);
  const add=(p,duration=3,quantity=1)=>{
  setCart(prev=>{
    const key=p.id+"-"+duration;
    const found=prev.find(x=>x.key===key);
    return found
      ? prev.map(x=>x.key===key?{...x,qty:x.qty+quantity}:x)
      : [...prev,{...p,key,qty:quantity,duration,rentalMonths:duration}];
  });
  setShowCart(true);
};

  // Rent Now requires a signed-in customer before opening checkout.
  const rentNow=(p,duration=3,quantity=1)=>{
    const key=p.id+"-"+duration;
    const item={...p,key,qty:quantity,duration,rentalMonths:duration,rentalPrice:Number(p.rentalPrice || (duration===1 ? p.price : duration===3 ? p.price3Month || p.price*3 : p.price6Month || p.price*6))};
    setCheckoutItems([item]);
    // Keep the selected equipment detail mounted behind checkout.
    // If the customer presses Back or closes checkout, the same equipment stays open.
    setShowCart(false);
    setCheckout(true);
  };

  const login=u=>{
    setUser(u);
    setAuth(null);
    if(pendingRent){
      setCheckoutItems([pendingRent]);
      setPendingRent(null);
      setAuthPurpose(null);
      setCheckout(true);
      return;
    }
    if(authPurpose==="checkout" && cart.length){
      setCheckoutItems(cart);
      setAuthPurpose(null);
      setCheckout(true);
      return;
    }
    setAuthPurpose(null);
    setPage("rentals");
  };
  const adminLogin=a=>{setAdmin(a);setAuth(null);setPage("admin");window.history.replaceState({},"","/admin")};
  const [orderDone,setOrderDone]=useState(null);
  const [orderInfo,setOrderInfo]=useState(null);
  const [orderSyncFailed,setOrderSyncFailed]=useState(false);
  const finish=async(customerDetails={})=>{
    const previousRentals=getStorage("fitrent_rentals",[]);
    const order={
    id:Date.now(),
    orderDate:new Date().toISOString(),
    order:nextLocalOrderNo(previousRentals),
    status:"Active",
    customerName:customerDetails.name||"",
    customerPhone:customerDetails.phone||"",
    customerAddress:customerDetails.address||"",
    customerCity:customerDetails.city||"",
    customerPin:customerDetails.pin||"",
    customerAadhaar:customerDetails.aadhaar?`XXXX XXXX ${customerDetails.aadhaar.slice(-4)}`:"",
    customerPan:customerDetails.pan?`${customerDetails.pan.slice(0,5)}****${customerDetails.pan.slice(-1)}`:"",
    customerAadhaarFile:customerDetails.aadhaarFile||"",
    customerAadhaarFileName:customerDetails.aadhaarFileName||"",
    customerPanFile:customerDetails.panFile||"",
    customerPanFileName:customerDetails.panFileName||"",
    customerEmail:user?.email||"",
    contactEmail:customerDetails.email||user?.email||"",
    rentTotal:customerDetails.rentTotal||0,
    gstAmount:customerDetails.gstAmount||0,
    totalAmount:customerDetails.totalAmount||0,
    couponCode:customerDetails.couponCode||"",
    couponDiscount:customerDetails.couponDiscount||0
  };
  // Guest checkout: create the account automatically so the customer can login and track the rental
  let guestAccount=null;
  if(!user?.email && order.contactEmail){
    try{ guestAccount=await createGuestAccount({name:order.customerName,email:order.contactEmail,phone:order.customerPhone}); }catch(e){}
    if(guestAccount && (guestAccount.status==="created"||guestAccount.status==="exists")) order.customerEmail=guestAccount.email;
  }
  const previous=getStorage("fitrent_rentals",[]);
  const newRentals=checkoutItems.map(item=>({...item,...order}));
  if(user?.email && (order.customerAadhaarFile || order.customerPanFile)){
    const currentUsers=getStorage("fitrent_users",[]);
    const updatedUsers=currentUsers.map(u=>u.email===user.email?{
      ...u,
      customerAadhaarFile:order.customerAadhaarFile,
      customerAadhaarFileName:order.customerAadhaarFileName,
      customerPanFile:order.customerPanFile,
      customerPanFileName:order.customerPanFileName,
      customerAadhaar:order.customerAadhaar,
      customerPan:order.customerPan
    }:u);
    localStorage.setItem("fitrent_users",JSON.stringify(updatedUsers));
  }
  if(order.couponCode){ fetch(`${API_URL}/api/coupons/redeem`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:order.couponCode})}).catch(()=>{}); }
  // Also save to the backend, so the admin sees this order on another device too.
  // The backend gives one sequential 5-digit number (10001, 10002, ...) — use that same number
  // in the local copy and on the success screen, so the same number shows everywhere.
  let finalOrderNo=order.order;
  let backendSaved=false;
  try{
    let saved=await syncRentalsToBackend(newRentals);
    // Render cold start: the first request can fail while waking the server — try once more.
    if(!saved||!saved.ok){ await new Promise(r=>setTimeout(r,2000)); saved=await syncRentalsToBackend(newRentals); }
    backendSaved=!!(saved&&saved.ok);
    const savedNo=saved&&saved.data&&saved.data[0]&&saved.data[0].order;
    if(/^\d{5}$/.test(String(savedNo||""))) finalOrderNo=String(savedNo);
  }catch(e){}
  setOrderSyncFailed(!backendSaved);
  if(guestAccount && guestAccount.status==="created"){ setUser({name:guestAccount.name,email:guestAccount.email}); }
  if(finalOrderNo!==order.order){ newRentals.forEach(r=>{r.order=finalOrderNo;}); order.order=finalOrderNo; }
  // Send emails to customer + admin (uses the final order number)
  let emailSent=false;
  {
    // ONE email per order (not per item), with the full payment breakdown
    const monthsOf=i=>i.duration||i.rentalMonths||3;
    const rentSum=newRentals.reduce((t,i)=>t+Number(i.rentalPrice||i.price)*(i.qty||1),0);
    const rentAmt=Number(order.rentTotal)||rentSum;
    const discAmt=Number(order.couponDiscount)||0;
    const gstAmt=Number(order.gstAmount)||Math.round(Math.max(0,rentAmt-discAmt)*18/100);
    const totalAmt=Number(order.totalAmount)||(Math.max(0,rentAmt-discAmt)+gstAmt);
    const allSame=newRentals.every(i=>monthsOf(i)===monthsOf(newRentals[0]));
    emailSent=await sendOrderEmails({
      order:finalOrderNo,
      customer_name:order.customerName,
      customer_email:order.contactEmail,
      login_new:guestAccount&&guestAccount.status==="created"?"yes":"",
      login_block:buildLoginBlock(guestAccount),
      login_title:guestAccount&&guestAccount.status==="created"?"Your login details":"",
      login_id:guestAccount&&guestAccount.status==="created"?guestAccount.email:"",
      login_password:guestAccount&&guestAccount.status==="created"?guestAccount.password:"",
      login_note:guestAccount&&guestAccount.status==="created"?"We created an account for you. Use these details to login and track your rental under My Rentals.":"",
      login_details:guestAccount&&guestAccount.status==="created"?`Your login details - Login ID: ${guestAccount.email} | Password: ${guestAccount.password}   (use these to login and track your rental under My Rentals)`:"",
      phone:order.customerPhone,
      product:newRentals.map(i=>`${i.name} \u00d7 ${i.qty||1}`).join(", "),
      duration:allSame?`${monthsOf(newRentals[0])} Month${monthsOf(newRentals[0])===1?"":"s"}`:newRentals.map(i=>`${i.name}: ${monthsOf(i)} mo`).join(", "),
      rent_amount:money(rentAmt),
      coupon_label:order.couponCode?`Coupon discount (${order.couponCode})`:"Coupon discount",
      discount_amount:discAmt>0?`\u2212 ${money(discAmt)}`:"None",
      gst_amount:`+ ${money(gstAmt)}`,
      total_amount:money(totalAmt),
      amount:money(totalAmt),
      address:`${order.customerAddress}${order.customerCity?", "+order.customerCity:""}${order.customerPin?" - "+order.customerPin:""}`
    });
  }
 
  try{ localStorage.setItem("fitrent_rentals",JSON.stringify([...newRentals,...previous])); }catch(e){}
  if(user?.email && (order.customerAadhaarFile || order.customerPanFile)){
    const me = getStorage("fitrent_users",[]).find(u=>u.email===user.email);
    if(me) callApi("POST", `${API_URL}/api/users/migrate`, [me], true);
  }
  setCheckoutItems([]);
  setCart([]);
  setCheckout(false);
  setShowCart(false);
  setSelected(null);
  setOrderInfo({
    emailSent,
    account:guestAccount,
    name:order.customerName,
    email:order.contactEmail,
    address:order.customerAddress,
    city:order.customerCity,
    pin:order.customerPin,
    phone:order.customerPhone,
    coupon:order.couponCode,
    rent:Number(order.rentTotal)||newRentals.reduce((t,i)=>t+Number(i.rentalPrice||i.price)*(i.qty||1),0),
    discount:Number(order.couponDiscount)||0,
    gst:Number(order.gstAmount)||0,
    total:Number(order.totalAmount)||Math.round(newRentals.reduce((t,i)=>t+Number(i.rentalPrice||i.price)*(i.qty||1),0)*1.18),
    items:newRentals.map(i=>({name:i.name,qty:i.qty||1,months:i.duration||i.rentalMonths||3,price:Number(i.rentalPrice||i.price||0)*(i.qty||1)}))
  });
  setOrderDone(finalOrderNo);
};
  const openProduct=(product)=>{
    productReturnRef.current={page,category:shopCategory,scrollY:window.scrollY};
    restoreScrollRef.current=null;
    setSelected(product);
  };
  const backToProductList=()=>{
    // Return through the in-app history so the original category and scroll position are restored.
    if(window.history.state && window.history.state.productId){
      window.history.back();
      return;
    }
    const origin=productReturnRef.current;
    setSelected(null);
    if(origin){
      setPage(origin.page);
      setShopCategory(origin.category || "All Equipment");
      restoreScrollRef.current=origin.scrollY || 0;
    }else{
      setPage("shop");
    }
  };
  const goCategory=(category)=>{setSelected(null);setShopCategory(category);setPage("shop")};
  const goHowSection=(id)=>{setPage("how");setTimeout(()=>{document.getElementById(id)?.scrollIntoView({behavior:"smooth",block:"start"})},100)};
  const navigate=(target)=>{setSelected(null);setPage(target)};
  const content =
page==="home"
? <Home
    setPage={setPage}
    onView={openProduct}
    onAdd={add}
    onCategory={goCategory}
    products={catalog.filter(p => p.enabled !== false)}
    offer={offer}
    returnPolicy={returnPolicy}
    initialCategory={shopCategory}
    onCategoryChange={setShopCategory}
  />
: page==="shop"
? <Shop
    onHome={()=>navigate("home")}
    initialCategory={shopCategory}
    onView={openProduct}
    onCategoryChange={setShopCategory}
    onAdd={add}
    products={catalog.filter(p => p.enabled !== false)}
    offer={offer}
  />:page==="shop"?<Shop onHome={()=>setPage("home")} initialCategory={shopCategory} onView={openProduct} onCategoryChange={setShopCategory} onAdd={add} products={catalog}/>:page==="how"?<How/>:page==="about"?<About/>:page==="contact"?<Contact/>:page==="admin-login"?<AdminLoginPage onLogin={adminLogin} onBack={()=>setPage("home")}/>:page==="admin"&&admin?<AdminDashboard products={catalog} onSaveProducts={setCatalog} onDeleteProduct={deleteProduct} offer={offer}
  setOffer={setOffer} returnPolicy={returnPolicy} setReturnPolicy={setReturnPolicy} onLogout={()=>{setAdmin(null);setPage("home")}}/>:<Rentals user={user} setPage={setPage} onLogout={()=>{setUser(null);setPage("home")}}/>;
  if(page==="admin"){
    if(admin) return <AdminDashboard products={catalog} onSaveProducts={setCatalog}  onDeleteProduct={deleteProduct} offer={offer}
  setOffer={setOffer} returnPolicy={returnPolicy} setReturnPolicy={setReturnPolicy} onLogout={()=>{setAdmin(null);setPage("home");window.history.replaceState({},"","/")}}/>;
    return <AdminLoginPage onLogin={adminLogin} onBack={()=>{setPage("home");window.history.replaceState({},"","/")}}/>;
  }
  return <><Header page={page} setPage={setPage} onNavigate={navigate} setShopCategory={setShopCategory}  products={catalog.filter(p => p.enabled !== false)} cartCount={cart.reduce((s,x)=>s+x.qty,0)} user={user} setShowAuth={(mode)=>{setAuthPurpose(null);setAuth(mode)}} setShowCart={setShowCart} onLogout={()=>{setUser(null);navigate("home")}}/>{(page!=="admin"&&page!=="admin-login")&&<WhatsAppChat/>}
{selected ?
  <ProductDetail
    p={selected}
    onBack={backToProductList}
    onAdd={add}
    onRentNow={rentNow}
    offer={offer}
  />
: content}{showCart&&<Cart items={cart} setItems={setCart} onCheckout={()=>{setCheckoutItems(cart);setShowCart(false);setCheckout(true)}}
 onClose={()=>setShowCart(false)}/>} {auth === "admin" ? (
  <AdminAuth
    onClose={() => setAuth(null)}
    onLogin={adminLogin}
  />
) : auth === "forgot" ? (
  <ForgotPassword
    onClose={() => setAuth(null)}
    onBackToLogin={() => setAuth("login")}
  />
) : auth ? (
  <Auth
    mode={auth}
    setMode={setAuth}
    onClose={() => setAuth(null)}
    onLogin={login}
  />
) : null} {checkout&&<Checkout user={user} items={checkoutItems} onClose={()=>{setCheckout(false);setCheckoutItems([])}} onSuccess={finish}/>}{orderDone&&<OrderSuccess orderNo={orderDone} info={orderInfo} syncFailed={orderSyncFailed} onRentals={()=>{setOrderDone(null);setOrderSyncFailed(false);setPage("rentals");}} onHome={()=>{setOrderDone(null);setOrderSyncFailed(false);setPage("home");}}/>}



{page !== "shop" && !selected && (
  <footer className="site-footer">
    <div className="footer-overlay"/>

    <div className="footer-content">
      <div className="footer-main">

        <div className="footer-brand">
          <Logo/>
          <p className="footer-tagline">Rent. Train. Achieve.</p>
          <p>
            Your one-stop platform for premium gym equipment rentals.
            Get the best fitness gear at your doorstep, anytime, anywhere.
          </p>

          <div className="footer-benefits">
            <span><b>✓</b> Secure<br/>Payments</span>
            <span><b>▣</b> Fast<br/>Delivery</span>
            <span><b>◉</b> 24/7<br/>Support</span>
          </div>

          
<div className="socials">
  {/* YouTube */}
  <a href="https://www.youtube.com/@inhousegym5544"
     target="_blank" rel="noopener noreferrer">
    ▶
  </a>

  {/* Instagram */}
  <a href="https://www.instagram.com/inhouse.gym/"
     target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 24 24" width="21" height="21"
         fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
    </svg>
  </a>

  {/* Facebook */}
  <a href="https://www.facebook.com/share/14uRXmAYE24/"
     target="_blank" rel="noopener noreferrer">
    f
  </a>
</div>

        </div>

        <div className="footer-col">
          <h4>QUICK LINKS</h4>
          <button onClick={()=>setPage("home")}>Home</button>
          <button onClick={()=>{
            setShopCategory("All Equipment");
            setPage("shop");
          }}>Shop</button>
          <button onClick={()=>setPage("how")}>How It Works</button>
          <button onClick={()=>setPage("about")}>About Us</button>
          <button onClick={()=>setPage("contact")}>Contact</button>
        </div>

        <div className="footer-col">
          <h4>CATEGORIES</h4>
          <button onClick={()=>goCategory("Treadmills")}>Treadmills</button>
          <button onClick={()=>goCategory("Cross Trainers")}>Cross Trainers</button>
          <button onClick={()=>goCategory("Exercise Bikes")}>Exercise Bikes</button>
        </div>

        <div className="footer-col">
          <h4>SUPPORT</h4>
          <button>Help Center</button>
          <button>Shipping Policy</button>
          <button>Return Policy</button>
          <button>Terms & Conditions</button>
          <button>Privacy Policy</button>
        </div>

        <div className="footer-col">
          <h4>RENTAL INFO</h4>
          <button onClick={()=>goHowSection("how-renting")}>How Renting Works</button>
          <button onClick={()=>goHowSection("rental-duration")}>Rental Duration</button>
          <button onClick={()=>goHowSection("equipment-care")}>Equipment Care</button>
          <button onClick={()=>goHowSection("faqs")}>FAQs</button>
          
        </div>

        <div className="footer-update">
          <h4>STAY UPDATED</h4>

          <p>
            Get the latest offers, new arrivals and fitness tips straight
            to your inbox.
          </p>

          <div className="newsletter">
            <input placeholder="Enter your email address"/>
            <button>→</button>
          </div>

          <div className="contact-line">
            ⌕ &nbsp; +91 9871482091
          </div>

          <div className="contact-line">
            ✉ &nbsp; inhousegym@gmail.com
          </div>

          <div className="contact-line">
            ⌖ &nbsp; Gargs Importers and Traders LLP,Style Plaza, Jharsa Road, Sector-15, Part-1, Gurgaon (Haryana) -122001,India
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© 2026 InHouseGym. All rights reserved.</span>
        <span>Rent. Train. Achieve.</span>
      </div>

    </div>
  </footer>
)}
</>;
};

document.body.classList.add("ihg-green");
createRoot(document.getElementById("root")).render(<App/>);