import React, { useEffect, useMemo, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { createRoot } from "react-dom/client";
import { createPortal } from "react-dom";
import "./styles.css";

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

async function sendOrderEmails(o) {
  if (/PASTE/i.test(ADMIN_PUBLIC_KEY) || /PASTE/i.test(CUSTOMER_PUBLIC_KEY)) {
    console.error("EmailJS: paste the real Public Keys into ADMIN_PUBLIC_KEY and CUSTOMER_PUBLIC_KEY in main.jsx (EmailJS > Account > General).");
  }
  // o = { order, customer_name, customer_email, phone, product, duration, amount, address, ... }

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
      ...o
    },
    ADMIN_PUBLIC_KEY
  )
    .then(() => console.log("Admin email sent"))
    .catch(err => console.error("Admin email failed", err));

  // 2) Customer receives order confirmation. Returns true only if EmailJS accepted it.
  if (!o.customer_email) return false;
  try {
    const customerTemplateId = (o.login_new && !/REPLACE_ME/.test(CUSTOMER_NEW_ACCOUNT_TEMPLATE_ID)) ? CUSTOMER_NEW_ACCOUNT_TEMPLATE_ID : CUSTOMER_TEMPLATE_ID;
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

function ProductCard({p,onView,onAdd,offer,viewOnly}) {
  const open=()=>onView(p);
  const rentalBase=Number(p.price3Month || p.price*3);
  const discountPct=getProductDiscount(p, offer);
  const offerApplies=discountPct>0;
  const rentalPrice=offerApplies
    ? Math.round(rentalBase*(100-discountPct)/100)
    : rentalBase;
  return <article className="product-card clickable-product" role="button" tabIndex={0}
    onClick={open} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}}}>
    <button className="product-img" onClick={e=>{e.stopPropagation();open()}}><img src={p.image} alt={p.name}/></button>
    <div className="product-info">
      <h3>{p.name}</h3>
      <p>{p.meta}</p>
      {p.category==="Treadmills" && <div className="weight-chip">Max user weight: {p.maxWeight} kg</div>}
      <div className="price-row">
        {offerApplies ? (
          <div className="offer-price">
            <div className="offer-price-main">
              <del>{money(rentalBase)}</del>
              <strong>{money(rentalPrice)}</strong>
              <small>/ 3 months</small>
            </div>
            <span className="offer-badge">{discountPct}% OFF</span>
          </div>
        ) : (
          <strong>{money(rentalPrice)} <small>/ 3 months</small></strong>
        )}
        <span className="rating">★ {p.rating}</span>
      </div>
      {viewOnly ? (
        <button className="dark-btn small" onClick={e=>{e.stopPropagation();open()}}>View Details</button>
      ) : (
        <button className="dark-btn small" onClick={e=>{e.stopPropagation();onAdd({...p,rentalPrice},3,1)}}>Add to Cart</button>
      )}
    </div>
  </article>;
}

function WhatsAppChat(){
  const [open,setOpen]=useState(false);
  const [message,setMessage]=useState("");
  // Replace this with the website owner's WhatsApp number (country code + number, no + or spaces).
  const adminNumber="9899194863";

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

function Home({setPage,onView,onAdd,onCategory,products,offer,returnPolicy}) {
  const categories=[...new Set(products.map(p=>p.category).filter(Boolean))].map(c=>[c,c]);

  // HERO SLIDESHOW — 3 images, page/gate slide effect
  const heroSlides=[
    {src:'/assets/slide-treadmill.jpg',alt:'Treadmill on rent',pos:'center',cat:'Treadmills'},
    {src:'/assets/slide-cross.jpg',alt:'Cross Trainer on rent',pos:'center',cat:'Cross Trainers'},
    {src:'/assets/slide-bike.jpg',alt:'Exercise Bike on rent',pos:'center',cat:'Exercise Bikes'}
  ];
  const [heroIdx,setHeroIdx]=useState(0);
  const [heroPrevIdx,setHeroPrevIdx]=useState(null);
  const goHero=(n)=>{
    const next=(n+heroSlides.length)%heroSlides.length;
    if(next===heroIdx) return;
    setHeroPrevIdx(heroIdx);
    setHeroIdx(next);
  };
  useEffect(()=>{
    const id=setInterval(()=>goHero(heroIdx+1),3000);
    return()=>clearInterval(id);
  },[heroIdx]);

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

  const popular=products.filter(p=>p.popular===true).slice(0,5);
  const goalCardMeta={
    "Treadmills":{title:'Cardio & Endurance',image:'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=1000&q=85'},
    "Cross Trainers":{title:'Full Body Training',image:'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=85'},
    "Exercise Bikes":{title:'Everyday Fitness',image:'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1000&q=85'}
  };
  const goalCards=categories.map(([label,key])=>({title:(goalCardMeta[key]||{}).title||label,label,image:(goalCardMeta[key]||{}).image||'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85',cat:key}));

  return <main className="home-v2">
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

    <section className="home-v2-hero">
      <div className="home-v2-hero-slides" aria-hidden="true">
        {heroSlides.map((s,i)=>(
          <div key={s.src} className={`home-v2-hero-slide${i===heroIdx?' is-active':i===heroPrevIdx?' is-prev':''}`} style={{backgroundImage:`url('${s.src}')`,backgroundPosition:s.pos,cursor:'pointer'}} title={`Shop ${s.cat}`} onClick={()=>onCategory(s.cat)}/>

        ))}
      </div>
      <div className="home-v2-hero-dots" aria-label="Home banner slides">
        {heroSlides.map((s,i)=><button key={s.src} type="button" aria-label={`Slide ${i+1}: ${s.alt}`} aria-current={i===heroIdx} className={i===heroIdx?'is-active':''} onClick={()=>goHero(i)}/>)}
      </div>
      <div className="home-v2-scroll"><span/>Scroll to explore</div>
    </section>


    <section className="hero-strip">
      <div className="hero-strip-card">
  <span className="hero-strip-tag">WHY INHOUSEGYM</span>
  <p className="hero-strip-card-text">Premium gym equipment delivered to your doorstep. Rent the gear you need, workout your way, and return it when you're done.</p>
</div>
      {returnPolicy?.enabled !== false && (
        <div className="return-policy-card story-reveal">
          <span className="return-policy-icon">↩</span>
          <div>
            <b>{returnPolicy?.title || "Easy Returns"}</b>
            <span>{returnPolicy?.message || "Only ₹500 handling charges apply when you return the equipment. No hidden fees."}</span>
            {returnPolicy?.effectiveFrom && (
              <small>Effective from {new Date(returnPolicy.effectiveFrom).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</small>
            )}
          </div>
        </div>
      )}

      <div className="hero-strip-actions">
        {categories.map(([label,key])=><button key={key} onClick={()=>onCategory(key)}>{label}<Icon name="arrow" size={15}/></button>)}
      </div>
      <div className="hero-strip-stats">
        <span><b>COD</b><small>Pay at Your Door</small></span>
        <span><b>Delivery</b><small>within 48 hours</small></span>
        <span><b>Free</b><small>Home Delivery</small></span>
      </div>
    </section>
    <CouponsSection showOnHome={offer?.showCouponsOnHome!==false}/>
    <section className="home-v2-popular story-reveal">
      <div className="home-v2-section-head">
        <div><span className="home-v2-kicker">OUR COLLECTION</span><h2>Popular Equipment</h2></div>
        <button className="home-v2-viewall" onClick={()=>onCategory('All Equipment')}>View all <Icon name="arrow" size={15}/></button>
      </div>
      <div className="home-v2-products">
        {popular.map(p=><ProductCard key={p.id} p={p} onView={onView} onAdd={onAdd} offer={offer} viewOnly/>)}
      </div>
    </section>

    <section className="home-v2-story story-reveal">
      <div className="home-v2-story-copy">
        <span className="home-v2-kicker">RENT. WORKOUT. REPEAT.</span>
        <h2>A better way to<br/><span>train at home.</span></h2>
        <p>Why buy expensive equipment you'll use for a few months? With InHouseGym, you can bring professional-grade equipment home without the long-term commitment.</p>
        <div className="home-v2-steps">
          <div><b>01</b><span><strong>Choose</strong><small>Pick the equipment that fits your routine.</small></span></div>
          <div><b>02</b><span><strong>Book</strong><small>Select your rental duration and checkout.</small></span></div>
          <div><b>03</b><span><strong>Train</strong><small>We deliver clean, ready-to-use equipment.</small></span></div>
          <div><b>04</b><span><strong>Return</strong><small>Finish your rental and return with ease.</small></span></div>
        </div>
        <button className="home-v2-primary" onClick={()=>setPage('how')}>Learn how it works <Icon name="arrow" size={16}/></button>
      </div>
    </section>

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

    <section className="home-v2-goals story-reveal">
      <div className="home-v2-section-head centered"><div><span className="home-v2-kicker">FITNESS FOR EVERY GOAL</span><h2>Find your way to move.</h2><p>From everyday cardio to serious training, choose equipment that matches your space and your goals.</p></div></div>
      <div className="home-v2-goal-grid">
        {goalCards.map((g,i)=><button className="home-v2-goal-card" key={g.cat} onClick={()=>onCategory(g.cat)}>
          <img src={g.image} alt={g.title}/><span className="home-v2-goal-shade"/><span className="home-v2-goal-number">0{i+1}</span><span className="home-v2-goal-copy"><small>{g.label}</small><strong>{g.title}</strong><em>Explore <Icon name="arrow" size={14}/></em></span>
        </button>)}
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

function Shop({onView,onAdd,onCategoryChange,initialCategory="All Equipment",products,offer}) {
  const [cat,setCat]=useState(initialCategory), [weight,setWeight]=useState("all");
  useEffect(()=>{setCat(initialCategory);setWeight("all")},[initialCategory]);
  const cats=[...new Set(products.map(p=>p.category).filter(Boolean))];
const weightGroups=[
  {
    id:"premium",
    label:"Standard Load",
    capacity:"Up to 110 kg",
    desc:"Ideal for light to regular workouts",
    test:p=>p.treadmillTier==="premium"
  },
  {
    id:"gold",
    label:"High Load",
    capacity:"Up to 135 kg",
    desc:"Built for higher-capacity workouts",
    test:p=>p.treadmillTier==="gold"
  },
  {
    id:"elite",
    label:"Max Load",
    capacity:"Above 135 kg",
    desc:"Heavy-duty support for higher loads",
    test:p=>p.treadmillTier==="elite"
  }
];
  const matchesWeight=p=>cat!=="Treadmills" || weight==="all" || weightGroups.find(g=>g.id===weight)?.test(p);
  const list=products.filter(p=>(cat==="All Equipment"||p.category===cat)&&matchesWeight(p));
  const activeWeight=weightGroups.find(g=>g.id===weight);
  return <main className="page shop-page">
    <div className="shop-top"><div><span className="crumb">Home / Shop</span><h1>{cat==="All Equipment"?"All Equipment":cat}</h1></div></div>
    {cat==="All Equipment" && <div className="shop-category-tabs">
      {cats.map((c,i)=><button key={c} className={cat===c?"selected":""} onClick={()=>{setCat(c);setWeight("all");onCategoryChange?.(c)}}><span>0{i+1}</span>{c}<Icon name="arrow" size={15}/></button>)}
    </div>}
    <div className="shop-layout single-shop-layout">
      <section><div className="results-row"><span>{list.length} equipment</span></div><div className="product-grid three">{list.map(p=><ProductCard key={p.id} p={p} onView={onView} onAdd={onAdd} offer={offer} viewOnly/>)}</div></section>
    </div>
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

  const rentalItem = {
    ...p,
    selectedDuration: duration,
    rentalMonths: duration,
    rentalPrice: pricePerRental
  };

  const handleAdd = () => {
    onAdd(rentalItem, duration, qty);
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

          <div className="stab-badge">
            <span className="stab-badge-icon">⚡</span>
            <span>STABILIZER FREE<small>Included with every rental</small></span>
          </div>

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

function DeliveryDetailsForm({orderNo,info,initial,onSaved,onDone}) {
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
      order:orderNo||"",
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
  return createPortal(
    <div className="ddf-overlay" onMouseDown={e=>e.target===e.currentTarget&&onClose()}>
      <style>{DELIVERY_CSS}</style>
      <div className="ddf-modal" role="dialog" aria-modal="true" aria-label="Delivery details">
        <div className="ddf-head">
          <button type="button" className="ddf-x" onClick={onClose} aria-label="Close"><DIcon name="close" size={18}/></button>
          <div className="ddf-kicker">DELIVERY DETAILS</div>
          <h2>{initial?"Update your delivery details":"Where and when should we deliver?"}</h2>
          <p>{subtitle?subtitle+". ":""}{initial?"Your last saved details are filled in. Change anything and send the latest version.":"Share your location and timing so our team can plan a smooth delivery."}</p>
          {orderNo?<span className="ddf-pill">Order #{orderNo}</span>:null}
        </div>
        <DeliveryDetailsForm orderNo={orderNo} info={info} initial={initial} onSaved={onSaved} onDone={onClose}/>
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
  const colors=["#e31b23","#f59e0b","#16a34a","#2563eb","#ec4899","#7c3aed"];
  const items=(info&&info.items)||[];
  const firstName=((info&&info.name)||"").trim().split(/\s+/)[0];
  const email=(info&&info.email)||"";
  const isGmail=/@(gmail|googlemail)\.com$/i.test(email);
  // Payment breakdown (falls back to calculating it if a value is missing)
  const rentAmt=Number(info&&info.rent)||items.reduce((t,it)=>t+(Number(it.price)||0),0);
  const discAmt=Number(info&&info.discount)||0;
  const gstAmt=Number(info&&info.gst)>0?Number(info.gst):Math.round(Math.max(0,rentAmt-discAmt)*18/100);
  const totalAmt=Number(info&&info.total)||(Math.max(0,rentAmt-discAmt)+gstAmt);
  const row={display:"flex",justifyContent:"space-between",gap:"14px",padding:"10px 0",borderBottom:"1px solid #eef0f2",fontSize:"13px",textAlign:"left"};
  const box={textAlign:"left",borderRadius:"12px",padding:"14px 16px",marginBottom:"14px"};
  return <div className="modal-backdrop"><div className="order-success-card" style={{maxHeight:"92vh",overflowY:"auto"}}>
    <div className="confetti-wrap">{Array.from({length:18}).map((_,i)=><span key={i} className="confetti-piece" style={{left:`${(i*53)%100}%`,animationDelay:`${(i%9)*0.18}s`,background:colors[i%colors.length]}}/>)}</div>
    <div className="order-success-pop">{"\uD83C\uDF89"}</div>
    <h2>Order Confirmed!</h2>
    {orderNo&&<p className="order-success-no" style={{display:"inline-block",background:"#fff5f5",border:"1px dashed #e31b23",color:"#e31b23",fontWeight:700,padding:"6px 16px",borderRadius:"999px"}}>Order #{orderNo}</p>}
    <p style={{margin:"12px 0 16px",fontSize:"14px",lineHeight:1.6,color:"#4b5563"}}>
      {firstName?`Thank you for choosing InHouseGym, ${firstName}.`:"Thank you for choosing InHouseGym."} {syncFailed?"Your order has been received.":"Your order is confirmed."}
    </p>

    {syncFailed
      ? <div style={{...box,background:"#fffbeb",border:"1px solid #fde68a"}}>
          <div style={{fontWeight:700,color:"#92400e",fontSize:"14px"}}>{"\uD83D\uDCCB"} Order received</div>
          <div style={{fontSize:"13px",color:"#374151",lineHeight:1.6,marginTop:"4px"}}>Our team will contact you shortly to confirm your order and schedule your doorstep delivery.</div>
        </div>
      : <div style={{...box,background:"#eff6ff",border:"1px solid #bfdbfe"}}>
          <div style={{fontWeight:700,color:"#1d4ed8",fontSize:"14px"}}>{"\u2709\uFE0F"} Confirmation email sent</div>
          <div style={{fontSize:"13px",color:"#374151",lineHeight:1.6,marginTop:"4px"}}>
            {email?<>We have sent your order confirmation to <b>{email}</b>. </>:"We have sent the confirmation email with your order details. "}
            Please check your Inbox. If you do not see it, look in your Spam or Promotions folder.
          </div>
          {isGmail&&<a href="https://mail.google.com" target="_blank" rel="noopener noreferrer" style={{display:"inline-block",marginTop:"10px",background:"#2563eb",color:"#fff",textDecoration:"none",fontSize:"12px",fontWeight:700,padding:"8px 14px",borderRadius:"8px"}}>Open Gmail</a>}
        </div>}

    {items.length>0&&<div style={{textAlign:"left",background:"#fafafa",border:"1px solid #eee",borderRadius:"12px",padding:"6px 16px",marginBottom:"14px"}}>
      <div style={{fontSize:"11px",letterSpacing:"1px",color:"#888",padding:"10px 0 2px",fontWeight:700}}>ORDER SUMMARY</div>
      {items.map((it,i)=><div key={i} style={row}><span style={{color:"#111",fontWeight:600}}>{it.name} {"\u00D7"} {it.qty}</span><span style={{color:"#666",textAlign:"right"}}>{it.months} month{it.months===1?"":"s"}{Number(it.price)>0?` \u00B7 ${money(Number(it.price))}`:""}</span></div>)}
      <div style={row}><span style={{color:"#666"}}>Payment</span><span style={{color:"#111"}}>Cash on Delivery</span></div>
      {info&&info.address&&<div style={row}><span style={{color:"#666"}}>Delivery address</span><span style={{color:"#111",textAlign:"right",maxWidth:"60%"}}>{info.address}</span></div>}
      <div style={row}><span style={{color:"#666"}}>Rent Amount</span><span style={{color:"#111"}}>{money(rentAmt)}</span></div>
      {discAmt>0&&<div style={row}><span style={{color:"#666"}}>Coupon Discount{info&&info.coupon?` (${info.coupon})`:""}</span><span style={{color:"#16a34a",fontWeight:600}}>{"\u2212"} {money(discAmt)}</span></div>}
      <div style={row}><span style={{color:"#666"}}>GST (18%)</span><span style={{color:"#111"}}>+ {money(gstAmt)}</span></div>
      <div style={{...row,borderBottom:"none",alignItems:"baseline"}}><span style={{color:"#111",fontWeight:700}}>Total Amount (incl. GST)</span><span style={{color:"#16a34a",fontWeight:800,fontSize:"18px"}}>{money(totalAmt)}</span></div>
    </div>}

    {info&&info.account&&info.account.status==="created"&&<div style={{...box,background:"#fffbeb",border:"1px solid #fde68a"}}>
      <div style={{fontWeight:700,color:"#92400e",fontSize:"14px"}}>{"\uD83D\uDD11"} Your login details</div>
      <div style={{fontSize:"13px",color:"#374151",lineHeight:1.6,margin:"4px 0 10px"}}>We created an account for you. Use these details to login and track your rental under <b>My Rentals</b>.</div>
      <div style={{...row,background:"#fff",border:"1px dashed #e2c870",borderRadius:"10px",padding:"8px 12px",marginBottom:"6px"}}><span style={{color:"#8a7430",fontWeight:600}}>Login ID</span><b style={{color:"#111",wordBreak:"break-all",textAlign:"right"}}>{info.account.email}</b></div>
      <div style={{...row,background:"#fff",border:"1px dashed #e2c870",borderRadius:"10px",padding:"8px 12px",marginBottom:"6px"}}><span style={{color:"#8a7430",fontWeight:600}}>Password</span><b style={{color:"#111",textAlign:"right"}}>{info.account.password}</b></div>
      <div style={{fontSize:"11.5px",color:"#8a7430"}}>Please note these down and keep them safe.</div>
    </div>}
    {info&&info.account&&info.account.status==="exists"&&<div style={{...box,background:"#fffbeb",border:"1px solid #fde68a"}}>
      <div style={{fontWeight:700,color:"#92400e",fontSize:"14px"}}>{"\uD83D\uDD11"} You already have an account</div>
      <div style={{fontSize:"13px",color:"#374151",lineHeight:1.6,marginTop:"4px"}}>This order is added to your account <b>{info.account.email}</b>. Please login with your existing password to track it under <b>My Rentals</b>.</div>
    </div>}

    <DeliveryCta orderNo={orderNo} info={info}/>

    <div style={{...box,background:"#f0fdf4",border:"1px solid #bbf7d0"}}>
      <div style={{fontWeight:700,color:"#15803d",fontSize:"14px",marginBottom:"6px"}}>What happens next</div>
      <div style={{fontSize:"13px",color:"#374151",lineHeight:1.8}}>
        1. Our team will contact you to schedule your doorstep delivery.<br/>
        2. Your equipment is delivered within 48 hours.<br/>
        3. Pay by cash when the equipment arrives.
      </div>
    </div>

    <p style={{fontSize:"13px",color:"#6b7280",margin:"0 0 16px"}}>Need any help? Call us at <a href="tel:+919871482091" style={{color:"#e31b23",fontWeight:700,textDecoration:"none"}}>+91 98714 82091</a></p>

    <div className="order-success-actions">
      <button type="button" className="dark-btn" onClick={onRentals}>View My Rentals</button>
      <button type="button" className="outline-btn" onClick={onHome}>Continue Shopping</button>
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
      <h2>{r.name}</h2>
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
        <div><span className={`status ${r.status==='Cancelled'?'cancelled':''}`}>{r.status||"Active"}</span><h3>{r.name}</h3><p>{money(Math.round(Number(r.rentalPrice||r.price||0)*(r.qty||1)*118/100))} · {r.duration||r.rentalMonths||3} month rental · Qty {r.qty||1} · Incl. GST</p><small>Order #{r.order||"—"}</small></div>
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
<label className="wide">Gallery Images (one image per line — these will appear as side thumbnails on the detail page, add as many as you want)
<textarea value={form.imagesText} onChange={e=>update("imagesText",e.target.value)} placeholder={"https://example.com/photo-1.jpg\nhttps://example.com/photo-2.jpg"}/></label><label className="wide">Add Photos from Device — Phone / Laptop
<input type="file" accept="image/*" multiple onChange={addGalleryFiles}/><small>As soon as you select a photo, it will be added to the Gallery box above. In the preview below, click the × to remove any photo — the removal will only take effect on the website after you click Save Changes.
</small></label>{(form.imagesText||"").split("\n").map(x=>x.trim()).filter(Boolean).length>0&&(<div className="wide" style={{display:"flex",gap:"10px",flexWrap:"wrap",alignItems:"flex-start"}}>{(form.imagesText||"").split("\n").map(x=>x.trim()).filter(Boolean).map((src,i)=>(<span key={i} style={{position:"relative",display:"inline-block"}}><img src={src} alt="" style={{width:"56px",height:"56px",objectFit:"cover",borderRadius:"8px",border:"1px solid #eee",display:"block"}}/><button type="button" aria-label="Remove photo" onClick={()=>{const lines=(form.imagesText||"").split("\n").map(x=>x.trim()).filter(Boolean);lines.splice(i,1);update("imagesText",lines.join("\n"));}} style={{position:"absolute",top:"-7px",right:"-7px",width:"20px",height:"20px",borderRadius:"50%",background:"#e11d2e",color:"#fff",border:"none",cursor:"pointer",fontSize:"13px",lineHeight:"20px",padding:0}}>×</button></span>))}</div>)}<label className="wide">Description<textarea value={form.description} onChange={e=>update("description",e.target.value)} placeholder="Enter product description"/></label><label className="wide">Description Points (one point per line — these will appear as bullet points in the Description tab)
<textarea value={form.detailsText} onChange={e=>update("detailsText",e.target.value)} placeholder={"Motor: 2.5 HP Continuous\nSpeed: Up to 16 Km/hr\nQuick access speed keys."}/></label><label className="wide">Specifications (one per line as Name: Value — these will appear as extra rows in the Specifications tab)
<textarea value={form.specsText} onChange={e=>update("specsText",e.target.value)} placeholder={"Motor: 2.5 HP\nIncline: Manual\nDisplay: LCD"}/></label></div><div className="admin4-form-actions"><button type="button" className="admin4-cancel" onClick={()=>{reset();setSection("products")}}>Cancel</button><button type="submit" className="admin4-primary">{editing?"Save Changes":"Add Equipment"}</button></div></div><aside className="admin4-preview"><span className="admin4-label">IMAGE PREVIEW</span>{form.image?<img src={form.image} alt="Preview"/>:<div className="admin4-placeholder"><span>＋</span><b>No image selected</b><small>Paste an image URL to preview</small></div>}<div className="admin4-preview-copy"><strong>{form.name||"Product Name"}</strong><span>{form.category==="__new__"?(form.newCategory||"New category"):form.category} · {form.price?money(Number(form.price)):"₹0"} / month</span>{form.category==="Treadmills"&&form.maxWeight&&<small>Max user weight: {form.maxWeight} kg</small>}</div></aside></form></section>}

      {section==="orders"&&<section className="admin4-card"><div className="admin4-card-head"><div><span className="admin4-label">RENTALS</span><h2>Orders & Rentals</h2></div>{cancelledRentals.length>0&&<span className="admin-cancel-count">{cancelledRentals.length} cancelled</span>}</div>{cancelledRentals.length>0&&<div className="admin-cancel-alert"><strong>Rental cancellation received</strong><span>{cancelledRentals.length} customer rental{cancelledRentals.length>1?"s have":" has"} been cancelled.</span>{latestAdminAlert?.order&&<small>Latest: Order #{latestAdminAlert.order}</small>}</div>}{rentals.length>0&&<div className="admin-bulk-bar"><label><input type="checkbox" checked={selectedRentals.length>0&&selectedRentals.length===rentals.length} onChange={()=>{setSelectedRentals(selectedRentals.length===rentals.length?[]:rentals.map(rentalKey));}}/> Select All</label><span>{selectedRentals.length} selected</span><button type="button" className="admin-delete-record" disabled={selectedRentals.length===0} onClick={deleteSelectedRentals}>Delete Selected ({selectedRentals.length})</button></div>}{rentals.length===0?
<div className="admin4-empty"><b>No rental records yet</b><span>Customer orders will appear here after checkout.</span></div>:<div className="admin4-table admin-orders-table">{rentals.map((r,i)=><div className={`admin4-table-row admin-order-row ${r.status==='Cancelled'?'admin-cancelled-row':''}`} key={i}><input type="checkbox" className="admin-row-check" checked={selectedRentals.includes(rentalKey(r))} onChange={()=>toggleRental(r)} aria-label="Select order"/><div className="admin4-table-product">
<img src={r.image} alt=""/><div><strong>{r.name}</strong><small>Order #{r.order||'—'}</small><small className="admin-order-date">{(()=>{const d=r.orderDate||(r.id&&!isNaN(Number(r.id))?Number(r.id):r.createdAt);return d?new Date(d).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"—";})()}</small></div></div><div className="admin-customer-info"><strong>{r.customerName||"Customer"}</strong><small>{r.customerPhone||"Phone not available"}</small>{(()=>{const em=r.contactEmail||r.customerEmail;return em?<small><a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(em)}&su=${encodeURIComponent(`Your InHouseGym order #${r.order||""}`)}&body=${encodeURIComponent(`Hi ${r.customerName||""},\n\n`)}`} target="_blank" rel="noopener noreferrer" title="Email this customer in Gmail" style={{color:"#e31b23",fontWeight:600}}>✉ {em}</a></small>:<small>Email not available</small>;})()}<small>{r.customerAddress||"Address not available"}</small><small>{r.customerCity||""} {r.customerPin||""}</small></div>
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

  setCart(prev => {
    const updated = prev.filter(item => !disabledIds.has(item.id));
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
  />
: page==="shop"
? <Shop
    initialCategory={shopCategory}
    onView={openProduct}
    onCategoryChange={setShopCategory}
    onAdd={add}
    products={catalog.filter(p => p.enabled !== false)}
    offer={offer}
  />:page==="shop"?<Shop initialCategory={shopCategory} onView={openProduct} onCategoryChange={setShopCategory} onAdd={add} products={catalog}/>:page==="how"?<How/>:page==="about"?<About/>:page==="contact"?<Contact/>:page==="admin-login"?<AdminLoginPage onLogin={adminLogin} onBack={()=>setPage("home")}/>:page==="admin"&&admin?<AdminDashboard products={catalog} onSaveProducts={setCatalog} onDeleteProduct={deleteProduct} offer={offer}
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



{page !== "shop" && (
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

createRoot(document.getElementById("root")).render(<App/>);
