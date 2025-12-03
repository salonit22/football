import React, { useState, useEffect } from 'react';
import { Camera, MapPin, Phone, Mail, Facebook, Instagram, Youtube, Twitter, Trophy, Calendar, Users, ChevronRight, Star, Shield, Activity, Award, Crown, Ticket } from 'lucide-react';

const FootBall = () => {
  const [activeTab, setActiveTab] = useState('home');

  // Load Tailwind CSS to fix "ReferenceError: tailwind is not defined"
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://cdn.tailwindcss.com";
    script.async = true;
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  // Smooth scroll handler
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setActiveTab(id);
  };

  const players = [
    { id: 1, name: "Jack 'The Hammer' O'Neil", pos: "Striker", num: "09", stats: { pac: 88, sho: 92, pas: 75 }, img: "https://images.unsplash.com/photo-1570498839593-e565b39455fc?q=80&w=1000&auto=format&fit=crop" },
    { id: 2, name: "Marcus 'Wall' Thorne", pos: "Goalkeeper", num: "01", stats: { div: 89, han: 85, kick: 78 }, img: "https://images.unsplash.com/photo-1510566337590-2fc1f21d0faa?q=80&w=1000&auto=format&fit=crop" },
    { id: 3, name: "Sarah 'Viper' Chen", pos: "Winger", num: "07", stats: { pac: 94, dri: 88, pas: 82 }, img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1000&auto=format&fit=crop" },
    { id: 4, name: "Leo 'Tank' Barbosa", pos: "Defender", num: "04", stats: { def: 90, phy: 93, pac: 70 }, img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1000&auto=format&fit=crop" },
  ];

  const matchHistory = [
    { id: 1, opponent: "Iron City", score: "2 - 1", result: "W", date: "Oct 12", venue: "Home", scorers: ["O'Neil 12'", "The Bull 89'"], possession: "55%" },
    { id: 2, opponent: "River Plate", score: "1 - 1", result: "D", date: "Oct 05", venue: "Away", scorers: ["Chen 45'"], possession: "48%" },
    { id: 3, opponent: "North Stars", score: "0 - 2", result: "L", date: "Sep 28", venue: "Away", scorers: [], possession: "41%" },
  ];

  const tournaments = [
    { id: 1, name: "Golden Boot Cup", date: "Nov 15 - Nov 20", format: "Knockout 11v11", prize: "$5,000", status: "Open", spots: "3 Left" },
    { id: 2, name: "Winter League", date: "Dec 01 - Feb 28", format: "League Table", prize: "Trophy + Gear", status: "Filling Fast", spots: "8 Left" },
    { id: 3, name: "Retro 5s Blitz", date: "Jan 10", format: "5v5 One Day", prize: "$1,000", status: "Closed", spots: "Full" },
  ];

  return (
    <div className="app-container">
      {/* GLOBAL STYLES (Normal CSS as requested) */}
      <style>{`
        :root {
          /* CHANGED: Reverted to Yellow Theme */
          --mustard: #e6b800;
          --mustard-dark: #c29b00;
          
          --navy: #0f1c2e;
          --navy-light: #1a2d45;
          --off-white: #f0f0e6;
          --paper: #f4f1ea;
          --grain-color: rgba(0, 0, 0, 0.15);
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'Courier New', Courier, monospace; /* Retro typewriter feel */
          background-color: var(--off-white);
          color: var(--navy);
          overflow-x: hidden;
        }

        /* RETRO GRAIN OVERLAY */
        .grain-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 9999;
          opacity: 0.4;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E");
          mix-blend-mode: overlay;
        }

        /* TEXTURE UTILS */
        .sand-texture {
          background-color: var(--mustard);
          background-image: radial-gradient(var(--mustard-dark) 1px, transparent 1px);
          background-size: 8px 8px;
        }

        .paper-texture {
          background-color: var(--paper);
          box-shadow: inset 0 0 40px rgba(0,0,0,0.05);
          border: 1px solid rgba(0,0,0,0.1);
        }

        h1, h2, h3, h4 {
          font-family: 'Impact', 'Arial Black', sans-serif; /* Bold, blocky headlines */
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        /* HEADER */
        header {
          background-color: var(--mustard);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 4px solid var(--navy);
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 4px 6px rgba(0,0,0,0.2);
        }

        .logo {
          font-size: 2rem;
          color: var(--navy);
          text-shadow: 2px 2px 0px rgba(255,255,255,0.4);
          display: flex;
          align-items: center;
          gap: 10px;
        }

        nav ul {
          display: flex;
          list-style: none;
          gap: 2rem;
        }

        nav a {
          text-decoration: none;
          color: var(--navy);
          font-weight: bold;
          font-size: 1.1rem;
          position: relative;
          cursor: pointer;
          transition: color 0.2s;
        }

        nav a:hover {
          color: var(--off-white);
        }

        /* HERO SECTION */
        .hero {
          position: relative;
          height: 80vh;
          width: 100%;
          background-image: url('https://images.unsplash.com/photo-1551958219-acbc608c6377?q=80&w=2070&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: rgba(15, 28, 46, 0.6); /* Navy tint */
          mix-blend-mode: hard-light;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          text-align: center;
          color: var(--mustard);
          border: 8px solid var(--mustard);
          padding: 3rem;
          background: rgba(15, 28, 46, 0.8);
          transform: rotate(-2deg); /* Retro chaotic tilt */
          box-shadow: 10px 10px 0px var(--navy);
        }

        .hero-title {
          font-size: 5rem;
          line-height: 1;
          margin-bottom: 0.5rem;
          color: var(--mustard);
          text-shadow: 4px 4px 0px #000;
        }

        .hero-tagline {
          font-size: 1.5rem;
          color: var(--off-white);
          font-family: 'Courier New', monospace;
          letter-spacing: 2px;
          background: var(--navy);
          display: inline-block;
          padding: 0.5rem 1rem;
        }
        
        /* HERO ALERT BANNER */
        .hero-alert {
          position: absolute;
          bottom: -20px;
          left: 50%;
          transform: translateX(-50%) rotate(2deg);
          background: #ff3333;
          color: white;
          padding: 10px 30px;
          font-weight: bold;
          font-family: 'Impact', sans-serif;
          font-size: 1.2rem;
          letter-spacing: 1px;
          border: 2px solid white;
          box-shadow: 0 5px 15px rgba(0,0,0,0.5);
          animation: pulse 2s infinite;
          white-space: nowrap;
          z-index: 5;
        }
        
        @keyframes pulse {
          0% { transform: translateX(-50%) rotate(2deg) scale(1); }
          50% { transform: translateX(-50%) rotate(2deg) scale(1.05); }
          100% { transform: translateX(-50%) rotate(2deg) scale(1); }
        }

        /* QUICK ACCESS CARDS */
        .quick-access {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
          padding: 4rem 10%;
          background-color: var(--navy);
          background-image: repeating-linear-gradient(45deg, var(--navy) 25%, transparent 25%, transparent 75%, var(--navy) 75%, var(--navy)), repeating-linear-gradient(45deg, var(--navy) 25%, var(--navy-light) 25%, var(--navy-light) 75%, var(--navy) 75%, var(--navy));
          background-position: 0 0, 10px 10px;
          background-size: 20px 20px;
        }

        .qa-card {
          background-color: var(--mustard);
          padding: 2rem;
          text-align: center;
          border: 3px solid var(--navy);
          box-shadow: 8px 8px 0px rgba(0,0,0,0.5);
          transition: transform 0.2s, box-shadow 0.2s;
          cursor: pointer;
          position: relative;
        }

        .qa-card:hover {
          transform: translate(-4px, -4px);
          box-shadow: 12px 12px 0px rgba(0,0,0,0.5);
        }

        .qa-card::before {
          content: '';
          position: absolute;
          top: 10px;
          left: 50%;
          transform: translateX(-50%);
          width: 15px;
          height: 15px;
          background: var(--navy);
          border-radius: 50%; /* Pin effect */
          box-shadow: inset 2px 2px 4px rgba(255,255,255,0.3);
        }

        .qa-icon {
          width: 48px;
          height: 48px;
          margin-bottom: 1rem;
          color: var(--navy);
        }

        /* ABOUT SECTION */
        .about-section {
          padding: 6rem 2rem;
          background-color: var(--mustard);
          background-image: radial-gradient(var(--mustard-dark) 1px, transparent 1px);
          background-size: 8px 8px;
          overflow: hidden;
        }

        .about-container {
          max-width: 1000px;
          margin: 0 auto;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .about-content-box {
          background: var(--paper);
          padding: 3rem;
          border: 1px solid rgba(0,0,0,0.1);
          box-shadow: 12px 12px 0px var(--navy);
          transform: rotate(-1deg);
          position: relative;
        }

        .about-content-box::after {
          content: '';
          position: absolute;
          top: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 120px;
          height: 35px;
          background: rgba(20, 30, 50, 0.1);
          border-left: 2px solid rgba(0,0,0,0.1);
          border-right: 2px solid rgba(0,0,0,0.1);
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .about-text {
          font-family: 'Courier New', monospace;
          line-height: 1.8;
          font-size: 1.05rem;
          color: var(--navy);
          text-align: justify;
        }

        .vintage-photo-frame {
          background: #fff;
          padding: 15px 15px 50px 15px;
          box-shadow: 5px 5px 15px rgba(0,0,0,0.3);
          transform: rotate(3deg);
          position: relative;
          transition: transform 0.3s;
          border: 1px solid #ddd;
        }

        .vintage-photo-frame:hover {
          transform: rotate(0deg) scale(1.02);
          z-index: 5;
        }

        .vintage-photo {
          width: 100%;
          height: auto;
          filter: sepia(0.5) contrast(1.2) grayscale(0.2);
          border: 1px solid #eee;
        }

        .photo-caption {
          position: absolute;
          bottom: 15px;
          left: 0;
          width: 100%;
          text-align: center;
          font-family: 'Courier New', cursive;
          color: #444;
          font-weight: bold;
          font-size: 1rem;
          transform: rotate(-1deg);
        }

        .about-badge {
            position: absolute;
            top: -25px;
            right: -25px;
            width: 100px;
            height: 100px;
            background: var(--navy);
            color: var(--mustard);
            border-radius: 50%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            text-align: center;
            transform: rotate(15deg);
            border: 3px dashed var(--mustard);
            box-shadow: 5px 5px 15px rgba(0,0,0,0.3);
            z-index: 10;
        }

        /* TEAM SECTION */
        .team-section {
          padding: 6rem 2rem;
          background-color: #e0ded5;
          position: relative;
        }

        .section-title-box {
          text-align: center;
          margin-bottom: 4rem;
          position: relative;
        }
        
        .section-title-box h2 {
          font-size: 3rem;
          color: var(--navy);
          display: inline-block;
          border-bottom: 6px solid var(--mustard);
          padding-bottom: 10px;
          transform: rotate(-1deg);
        }

        .team-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 3rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .player-card {
          background: #f4f1ea;
          border: 1px solid #ccc;
          padding: 1rem;
          position: relative;
          box-shadow: 5px 5px 15px rgba(0,0,0,0.1);
          transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          cursor: pointer;
        }

        .player-card:hover {
          transform: scale(1.05) rotate(1deg);
          z-index: 10;
          box-shadow: 10px 10px 25px rgba(0,0,0,0.2);
        }

        /* TAPE EFFECT */
        .tape {
          position: absolute;
          top: -15px;
          left: 50%;
          transform: translateX(-50%) rotate(-2deg);
          width: 100px;
          height: 30px;
          background-color: rgba(255, 255, 255, 0.6);
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
          z-index: 5;
          border-left: 1px dashed rgba(0,0,0,0.1);
          border-right: 1px dashed rgba(0,0,0,0.1);
        }

        .player-img-container {
          width: 100%;
          height: 280px;
          overflow: hidden;
          border: 4px solid var(--navy);
          margin-bottom: 1rem;
          filter: sepia(0.3) contrast(1.1);
          position: relative;
        }

        .player-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s;
        }

        .player-card:hover .player-img {
          transform: scale(1.1);
        }

        .player-info {
          text-align: center;
        }

        .player-num {
          font-size: 3rem;
          color: rgba(230, 184, 0, 0.3); /* Mustard tint */
          font-weight: 900;
          position: absolute;
          top: 20px;
          right: 20px;
          line-height: 1;
          pointer-events: none;
        }

        .player-name {
          font-family: 'Impact', sans-serif;
          font-size: 1.5rem;
          color: var(--navy);
          text-transform: uppercase;
          margin-bottom: 0.2rem;
        }

        .player-role {
          font-family: 'Courier New', monospace;
          font-weight: bold;
          color: #666;
          background: var(--mustard);
          display: inline-block;
          padding: 2px 8px;
          font-size: 0.8rem;
          margin-bottom: 1rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 5px;
          border-top: 2px dashed var(--navy);
          padding-top: 1rem;
        }

        .stat-box {
          text-align: center;
        }

        .stat-val {
          font-weight: 900;
          font-size: 1.2rem;
          color: var(--navy);
        }

        .stat-label {
          font-size: 0.7rem;
          color: #888;
          text-transform: uppercase;
        }
        
        /* TOURNAMENTS SECTION */
        .tournaments-section {
          padding: 4rem 2rem;
          background-color: var(--mustard);
          border-top: 4px solid var(--navy);
        }
        
        .tournament-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }
        
        .tournament-card {
          background: var(--paper);
          border: 2px solid var(--navy);
          position: relative;
          display: flex;
          box-shadow: 8px 8px 0px rgba(0,0,0,0.3);
          transition: transform 0.2s;
        }
        
        .tournament-card:hover {
          transform: translateY(-5px);
        }
        
        .ticket-stub {
          width: 80px;
          border-right: 2px dashed var(--navy);
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--navy);
          color: var(--mustard);
        }
        
        .ticket-content {
          flex: 1;
          padding: 1.5rem;
        }
        
        .t-name { font-size: 1.4rem; font-weight: bold; font-family: 'Impact', sans-serif; color: var(--navy); text-transform: uppercase; }
        .t-date { font-family: 'Courier New', monospace; font-size: 0.9rem; margin-bottom: 1rem; color: #555; }
        .t-detail-row { display: flex; justify-content: space-between; font-size: 0.85rem; border-top: 1px dotted #ccc; padding-top: 5px; margin-top: 5px; }
        .t-status { position: absolute; top: -10px; right: -10px; background: #ff3333; color: white; padding: 2px 8px; font-size: 0.8rem; font-weight: bold; transform: rotate(3deg); box-shadow: 2px 2px 0 rgba(0,0,0,0.3); }


        /* FIXTURES & RESULTS SECTION */
        .fixtures-section {
          padding: 4rem 2rem;
          background-color: var(--navy);
          color: var(--off-white);
          /* Subtle grid pattern for tech/retro mix */
          background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
          background-size: 20px 20px;
        }

        .match-list {
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .match-card {
          display: flex;
          background: var(--paper);
          color: var(--navy);
          box-shadow: 10px 10px 0px rgba(0,0,0,0.5);
          border: 2px solid var(--off-white);
          transition: transform 0.2s;
          position: relative;
        }

        .match-card:hover {
          transform: translateX(5px);
        }

        .match-date-box {
          background: var(--mustard);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-right: 2px dashed var(--navy);
          min-width: 140px;
          text-align: center;
        }

        .match-month { font-size: 0.9rem; font-weight: bold; text-transform: uppercase; }
        .match-day { font-size: 2.5rem; font-weight: 900; line-height: 1; margin: 5px 0; }
        .match-venue { font-size: 0.7rem; background: var(--navy); color: #fff; padding: 2px 6px; border-radius: 4px; }

        .match-details {
          flex: 1;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .match-teams {
          font-size: 1.8rem;
          font-weight: bold;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
        }

        .match-score-final {
          font-family: 'Courier New', monospace;
          font-weight: 900;
          font-size: 2.2rem;
          background: var(--navy);
          color: var(--mustard);
          padding: 5px 15px;
          transform: rotate(-2deg);
          box-shadow: 3px 3px 0 rgba(0,0,0,0.3);
        }

        .match-scorers {
          font-family: 'Courier New', monospace;
          font-size: 0.85rem;
          color: #555;
          margin-top: 0.5rem;
          border-left: 3px solid var(--mustard);
          padding-left: 10px;
        }

        .match-stats-row {
          display: flex;
          justify-content: flex-end;
          gap: 2rem;
          margin-top: 1rem;
          border-top: 1px dotted #ccc;
          padding-top: 0.5rem;
          font-size: 0.8rem;
          text-transform: uppercase;
          font-weight: bold;
          color: #888;
        }

        .match-result-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          padding: 4px 12px;
          font-weight: bold;
          color: white;
          font-family: 'Courier New', monospace;
          font-size: 0.9rem;
          transform: rotate(2deg);
        }
        .res-w { background: #2ecc71; box-shadow: 2px 2px 0 #1e8449; }
        .res-d { background: #95a5a6; box-shadow: 2px 2px 0 #7f8c8d; }
        .res-l { background: #e74c3c; box-shadow: 2px 2px 0 #c0392b; }


        /* MATCH WIDGET */
        .match-widget {
          max-width: 800px;
          margin: -3rem auto 3rem;
          background: var(--navy);
          color: white;
          padding: 1.5rem;
          border-radius: 4px;
          position: relative;
          z-index: 10;
          box-shadow: 0 10px 20px rgba(0,0,0,0.3);
          border: 4px solid var(--mustard);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .match-header {
          font-size: 0.9rem;
          letter-spacing: 2px;
          color: var(--mustard);
          margin-bottom: 1rem;
          text-transform: uppercase;
        }

        .score-board {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          gap: 1rem;
        }

        .team-name {
          flex: 1;
          text-align: center;
          font-size: 1.5rem;
          font-weight: bold;
        }

        .score-display {
          background: #000;
          color: #ff3333; /* Retro LED red - Keeping this as is for electronic look */
          font-family: 'Courier New', monospace;
          font-size: 2.5rem;
          padding: 0.5rem 1.5rem;
          border: 2px solid #333;
          border-radius: 4px;
          letter-spacing: 5px;
          box-shadow: inset 0 0 10px rgba(255,0,0,0.5);
        }

        /* SPONSORS */
        .sponsors-section {
          padding: 4rem 2rem;
          text-align: center;
          background-color: var(--off-white);
        }

        .sponsor-grid {
          display: grid;
          gap: 2rem;
          max-width: 1000px;
          margin: 2rem auto 0;
        }

        .premium-tier {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .standard-tier {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 1.5rem;
          opacity: 0.8;
        }

        .sponsor-logo {
          background: #fff;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px dashed var(--navy); /* Dashed border for cutout look */
          font-weight: bold;
          color: #888;
          filter: grayscale(100%);
          transition: filter 0.3s;
        }

        .sponsor-logo:hover {
          filter: grayscale(0%);
        }

        /* JOIN US */
        .join-section {
          background-color: var(--mustard);
          padding: 4rem 2rem;
          position: relative;
        }

        .join-container {
          max-width: 600px;
          margin: 0 auto;
          background: var(--paper);
          padding: 3rem;
          border: 1px solid #ccc;
          box-shadow: 15px 15px 0px rgba(0,0,0,0.1);
          transform: rotate(1deg);
        }

        .steps {
          display: flex;
          justify-content: space-between;
          margin-bottom: 2rem;
          border-bottom: 2px solid var(--navy);
          padding-bottom: 1rem;
        }

        .step-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: bold;
          font-size: 0.9rem;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: bold;
          text-transform: uppercase;
        }

        .form-control {
          width: 100%;
          padding: 0.8rem;
          border: 2px solid var(--navy);
          background: #fff;
          font-family: inherit;
        }

        .cta-btn {
          width: 100%;
          padding: 1rem;
          background: var(--navy);
          color: var(--mustard);
          font-size: 1.2rem;
          font-weight: bold;
          border: none;
          text-transform: uppercase;
          cursor: pointer;
          transition: background 0.3s;
          box-shadow: 5px 5px 0px rgba(0,0,0,0.3);
        }

        .cta-btn:hover {
          background: var(--navy-light);
          transform: translate(2px, 2px);
          box-shadow: 3px 3px 0px rgba(0,0,0,0.3);
        }

        /* CONTACT */
        .contact-section {
          padding: 4rem 2rem;
          background: var(--navy);
          color: var(--off-white);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .contact-info h3 {
          color: var(--mustard);
          margin-bottom: 1.5rem;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
          font-size: 1.1rem;
        }

        .social-icons {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
        }

        .social-btn {
          width: 40px;
          height: 40px;
          background: var(--mustard);
          color: var(--navy);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .social-btn:hover {
          transform: scale(1.1);
        }

        .map-frame {
          width: 100%;
          height: 300px;
          background: #333;
          border: 4px solid var(--mustard);
        }

        /* MEDIA QUERIES */
        @media (max-width: 768px) {
          .hero-title { font-size: 3rem; }
          .contact-grid { grid-template-columns: 1fr; }
          .about-grid { grid-template-columns: 1fr; }
          nav ul { display: none; } /* Simplified for demo */
          .logo { font-size: 1.5rem; }
          .match-card { flex-direction: column; }
          .match-date-box { border-right: none; border-bottom: 2px dashed var(--navy); flex-direction: row; gap: 1rem; padding: 0.5rem; width: 100%; }
          .match-teams { font-size: 1.4rem; flex-direction: column; gap: 0.5rem; }
        }

      `}</style>

      <div className="grain-overlay"></div>

      {/* HEADER */}
      <header>
        <div className="logo">
          <div style={{ background: '#0f1c2e', color: '#e6b800', padding: '5px', borderRadius: '50%' }}>
            <Trophy size={32} />
          </div>
          BULLSON F.C.
        </div>
        <nav>
          <ul>
            <li onClick={() => scrollToSection('home')}><a>HOME</a></li>
            <li onClick={() => scrollToSection('about')}><a>ABOUT</a></li>
            <li onClick={() => scrollToSection('team')}><a>TEAM</a></li>
            <li onClick={() => scrollToSection('fixtures')}><a>FIXTURES</a></li>
            <li onClick={() => scrollToSection('tournaments')}><a>TOURNAMENTS</a></li>
            <li onClick={() => scrollToSection('join')}><a>JOIN</a></li>
          </ul>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">GRIT. GLORY.<br/>GOALS.</h1>
          <div className="hero-tagline">EST. 1984 - JOIN THE HERD</div>
          {/* TOURNAMENT ALERT */}
          <div className="hero-alert">
            <span style={{marginRight: '10px'}}>★</span> 
            SUMMER CUP REGISTRATION OPEN! 
            <span style={{marginLeft: '10px'}}>★</span>
          </div>
        </div>
      </section>

      {/* DYNAMIC SCORE WIDGET */}
      <div className="match-widget">
        <div className="match-header">Latest Match Result - Division 1</div>
        <div className="score-board">
          <div className="team-name" style={{ color: '#e6b800' }}>BULLSON FC</div>
          <div className="score-display">2 - 1</div>
          <div className="team-name">IRON CITY</div>
        </div>
        <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', opacity: 0.7 }}>
          FT | 89' Goal by "The Bull"
        </div>
      </div>

      {/* QUICK ACCESS */}
      <section className="quick-access">
        <div className="qa-card" onClick={() => scrollToSection('team')}>
          <Users className="qa-icon" />
          <h2>MEET THE TEAM</h2>
          <p>Our squad roster for the 2024/25 Season.</p>
        </div>
        <div className="qa-card" onClick={() => scrollToSection('fixtures')}>
          <Calendar className="qa-icon" />
          <h2>FIXTURES</h2>
          <p>Next Match: Saturday vs. North Stars.</p>
        </div>
        <div className="qa-card" onClick={() => scrollToSection('join')}>
          <ChevronRight className="qa-icon" />
          <h2>JOIN US</h2>
          <p>Tryouts open now. Do you have the grit?</p>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-grid">
            
            {/* Left Col: Text Box */}
            <div className="about-content-box">
              <div className="about-badge">
                <span style={{fontSize: '0.7rem'}}>ESTD.</span>
                <span style={{fontSize: '1.4rem', lineHeight: '1'}}>1984</span>
              </div>
              <h2 style={{color: 'var(--navy)', marginBottom: '1.5rem'}}>THE BULLSON STORY</h2>
              <div className="about-text">
                <p style={{marginBottom: '1rem'}}>
                  Forged in the industrial heat of the mid-80s, Bullson FC started as a factory workers' Sunday league team. They played on a pitch more dirt than grass, driven by a simple ethos: <strong style={{color: 'var(--mustard-dark)'}}>Work harder than the rest.</strong>
                </p>
                <p>
                  Four decades later, the dirt has turned to turf, but the grit remains. We aren't just a football club; we are a community powerhouse built on passion, loyalty, and the unyielding will to win. When you wear the Bullson crest, you don't just play—you charge.
                </p>
              </div>
              <div style={{marginTop: '2rem', display: 'flex', gap: '1rem'}}>
                <Award size={32} color="var(--mustard-dark)" />
                <div>
                  <h4 style={{fontSize: '0.9rem', marginBottom: '0'}}>CLUB HONORS</h4>
                  <span style={{fontSize: '0.8rem', fontFamily: 'Courier New'}}>Div 1 Champs ('98, '14)</span>
                </div>
              </div>
            </div>

            {/* Right Col: Image */}
            <div className="vintage-photo-frame">
              <div className="tape" style={{top: '-15px', right: '40%', left: 'auto', transform: 'rotate(5deg)'}}></div>
              <img 
                src="https://images.unsplash.com/photo-1518605348435-2996d546ce75?q=80&w=1000&auto=format&fit=crop" 
                alt="Vintage Team Photo" 
                className="vintage-photo" 
              />
              <div className="photo-caption">
                "The Originals" - First XI Squad, 1984
              </div>
            </div>

          </div>
        </div>
      </section>
      
      {/* TEAM SECTION */}
      <section id="team" className="team-section">
        <div className="section-title-box">
          <h2>SQUAD ROSTER '25</h2>
          <p style={{fontFamily: 'Courier New', marginTop: '10px'}}>FIRST TEAM SELECTION</p>
        </div>
        
        <div className="team-grid">
          {players.map((player) => (
            <div key={player.id} className="player-card">
              <div className="tape"></div>
              <div className="player-num">{player.num}</div>
              <div className="player-img-container">
                <img src={player.img} alt={player.name} className="player-img" />
              </div>
              <div className="player-info">
                <h3 className="player-name">{player.name}</h3>
                <div className="player-role">{player.pos}</div>
                
                <div className="stats-grid">
                  {Object.entries(player.stats).map(([key, val]) => (
                    <div key={key} className="stat-box">
                      <div className="stat-val">{val}</div>
                      <div className="stat-label">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FIXTURES & RESULTS SECTION */}
      <section id="fixtures" className="fixtures-section">
         <div className="section-title-box">
          <h2 style={{color: 'var(--off-white)', borderBottomColor: 'var(--off-white)'}}>MATCH CENTRE</h2>
          <p style={{fontFamily: 'Courier New', marginTop: '10px', color: 'var(--mustard)'}}>RESULTS & REPORTS</p>
        </div>

        <div className="match-list">
          {matchHistory.map((match) => (
            <div key={match.id} className="match-card">
              <div className={`match-result-badge res-${match.result.toLowerCase()}`}>
                {match.result === 'W' ? 'WIN' : match.result === 'D' ? 'DRAW' : 'LOSS'}
              </div>
              
              <div className="match-date-box">
                <span className="match-month">{match.date.split(' ')[0]}</span>
                <span className="match-day">{match.date.split(' ')[1]}</span>
                <span className="match-venue">{match.venue}</span>
              </div>
              
              <div className="match-details">
                <div className="match-teams">
                  <span style={{color: '#e6b800'}}>BULLSON FC</span>
                  <div className="match-score-final">{match.score}</div>
                  <span>{match.opponent}</span>
                </div>
                
                {match.scorers.length > 0 && (
                  <div className="match-scorers">
                    Goals: {match.scorers.join(', ')}
                  </div>
                )}
                
                <div className="match-stats-row">
                  <div>Possession: <span style={{color: '#000'}}>{match.possession}</span></div>
                  <div>Shots: <span style={{color: '#000'}}>12</span></div>
                  <div style={{display:'flex', alignItems:'center', gap:'5px'}}>Match Report <ChevronRight size={14}/></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW TOURNAMENTS SECTION */}
      <section id="tournaments" className="tournaments-section">
        <div className="section-title-box">
          <h2 style={{color: 'var(--navy)', borderBottomColor: 'var(--navy)'}}>UPCOMING TOURNAMENTS</h2>
          <p style={{fontFamily: 'Courier New', marginTop: '10px', color: 'var(--navy)', fontWeight: 'bold'}}>OFFICIAL COMPETITIONS</p>
        </div>
        
        <div className="tournament-list">
          {tournaments.map((t) => (
            <div key={t.id} className="tournament-card">
              <div className="t-status">{t.status}</div>
              <div className="ticket-stub">
                <Ticket size={32} style={{transform: 'rotate(-90deg)'}} />
              </div>
              <div className="ticket-content">
                <h3 className="t-name">{t.name}</h3>
                <div className="t-date">{t.date}</div>
                
                <div className="t-detail-row">
                  <span>Format:</span>
                  <span style={{fontWeight:'bold'}}>{t.format}</span>
                </div>
                <div className="t-detail-row">
                  <span>Prize Pool:</span>
                  <span style={{fontWeight:'bold', color: '#b8860b'}}>{t.prize}</span>
                </div>
                <div className="t-detail-row">
                  <span>Availability:</span>
                  <span style={{fontWeight:'bold', color: t.spots === 'Full' ? 'red' : 'green'}}>{t.spots}</span>
                </div>
                
                <button style={{
                  marginTop: '1rem',
                  width: '100%',
                  background: 'var(--navy)',
                  color: 'white',
                  border: 'none',
                  padding: '5px',
                  fontFamily: 'Courier New',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}>DETAILS</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SPONSORS */}
      <section className="sponsors-section">
        <h2>OUR PARTNERS</h2>
        <div className="sponsor-grid">
          <div className="premium-tier">
            <div className="sponsor-logo" style={{ height: '140px', fontSize: '1.5rem' }}>PREMIUM 1</div>
            <div className="sponsor-logo" style={{ height: '140px', fontSize: '1.5rem' }}>PREMIUM 2</div>
          </div>
          <div className="standard-tier">
            <div className="sponsor-logo">Local Biz</div>
            <div className="sponsor-logo">Tech Corp</div>
            <div className="sponsor-logo">Sport Gear</div>
            <div className="sponsor-logo">Drink Co.</div>
          </div>
        </div>
      </section>

      {/* JOIN US */}
      <section id="join" className="join-section sand-texture">
        <div className="join-container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#0f1c2e' }}>PLAYER REGISTRATION</h2>
          
          <div className="steps">
            <div className="step-item"><span style={{background: '#0f1c2e', color: '#fff', width:'20px', height:'20px', display:'grid', placeItems:'center', borderRadius:'50%', fontSize:'0.7rem'}}>1</span> INFO</div>
            <div className="step-item"><span style={{background: '#ccc', color: '#fff', width:'20px', height:'20px', display:'grid', placeItems:'center', borderRadius:'50%', fontSize:'0.7rem'}}>2</span> STATS</div>
            <div className="step-item"><span style={{background: '#ccc', color: '#fff', width:'20px', height:'20px', display:'grid', placeItems:'center', borderRadius:'50%', fontSize:'0.7rem'}}>3</span> PAY</div>
          </div>

          <form onSubmit={(e) => e.preventDefault()}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="form-control" placeholder="E.g. John 'The Rock' Doe" />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" className="form-control" placeholder="john@example.com" />
            </div>
            <div className="form-group">
              <label>Preferred Position</label>
              <select className="form-control">
                <option>Striker</option>
                <option>Midfield</option>
                <option>Defender</option>
                <option>Goalkeeper</option>
              </select>
            </div>
            <button className="cta-btn">SUBMIT APPLICATION</button>
          </form>
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <section id="contact" className="contact-section">
        <div className="contact-grid">
          <div className="contact-info">
            <h3>CONTACT THE CLUB</h3>
            <p style={{marginBottom: '2rem', lineHeight: '1.6'}}>
              Questions? Sponsorships? Just want to say hello? 
              Drop by the clubhouse or send a digital pigeon.
            </p>
            
            <div className="info-item">
              <MapPin size={20} color="#e6b800" />
              <span>123 Pitch Road, Bullson City, BC 88402</span>
            </div>
            <div className="info-item">
              <Phone size={20} color="#e6b800" />
              <span>(555) 019-2834</span>
            </div>
            <div className="info-item">
              <Mail size={20} color="#e6b800" />
              <span>manager@bullsonfc.com</span>
            </div>

            <div className="social-icons">
              <div className="social-btn"><Facebook size={20} /></div>
              <div className="social-btn"><Twitter size={20} /></div>
              <div className="social-btn"><Instagram size={20} /></div>
              <div className="social-btn"><Youtube size={20} /></div>
            </div>
          </div>

          <div className="contact-map">
            {/* Embedded Map Placeholder */}
            <div className="map-frame" style={{ display: 'grid', placeItems: 'center', color: '#888' }}>
              <div style={{textAlign: 'center'}}>
                <MapPin size={48} style={{marginBottom: '1rem', opacity: 0.5}} />
                <div>GOOGLE MAP EMBED</div>
              </div>
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', marginTop: '4rem', opacity: 0.5, fontSize: '0.8rem' }}>
          &copy; 2025 BULLSON FOOTBALL CLUB. ALL RIGHTS RESERVED.
        </div>
      </section>
    </div>
  );
};

export default FootBall;