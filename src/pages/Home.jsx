import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Zap, Activity, Quote, Dumbbell } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <motion.div 
          className="container hero-content"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.h1 variants={itemVariants} className="hero-title">
            HUMAN WEAPONS <br/><span className="text-accent text-glow">SYSTEM</span>
          </motion.h1>
          <motion.h2 variants={itemVariants} className="hero-subtitle">
            Lift Like Someone Twice Your Size.<br/>
            Move Like Someone Half Your Size.
          </motion.h2>
          <motion.div variants={itemVariants} className="hero-cta-wrapper">
            <Link to="/training" className="btn-primary hero-cta">Apply For Coaching</Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Target Audience / Pain Points Section */}
      <section className="pain-points-section">
        <div className="container">
          <motion.div 
            className="pain-header"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2>Built for Men <span className="text-accent">Who Lead</span></h2>
            <p className="lead-text">You protect your family. You get shit done - because people rely on you. But if you're honest... your body's been the trade-off.</p>
          </motion.div>

          <div className="pain-grid">
            <motion.div 
              className="pain-card glass-panel"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-accent">01. The Reality</h3>
              <p>You're waking up tired. The shirts fit tighter. And the guy staring back at you in the mirror? He's not who you used to be. You're losing your edge.</p>
            </motion.div>
            <motion.div 
              className="pain-card glass-panel"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3 className="text-accent">02. The Fake Fixes</h3>
              <p>You've tried fixing it - lifting when you can, eating "clean," maybe hiring a local trainer - but nothing sticks. Why? Because average plans are for average men.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Visual Transformations / Social Proof */}
      <section className="transformations-section">
        <div className="container">
          <motion.div 
            className="section-header text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">THE STANDARD HAS BEEN SET</h2>
            <p className="lead-text">Real results from high-performing men who refused to settle.</p>
          </motion.div>

          <div className="transform-grid">
            {[
              { name: "MARCUS T.", text: "Dropped 25lbs of fat, doubled his deadlift, and reclaimed his energy for his business and his kids.", metric: "-25 LBS FAT" },
              { name: "DAVID R.", text: "Went from chronic back pain & exhaustion to moving like an athlete. Complete body recomposition.", metric: "+12 LBS MUSCLE" },
              { name: "JAMES L.", text: "Stopped guessing. Executed the system. Shredded 18lbs in 8 weeks without giving up client dinners.", metric: "8 WEEKS" }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="transform-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <div className="transform-metric">{item.metric}</div>
                <div className="transform-content">
                  <Quote className="quote-icon" />
                  <p>"{item.text}"</p>
                  <h4>— {item.name}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Program Details / Bento Grid Section */}
      <section className="program-section">
        <div className="container">
          <motion.h2 
            className="section-title text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            WHAT'S INSIDE THE SYSTEM
          </motion.h2>
          
          <div className="bento-grid">
            <motion.div 
              className="bento-item glass-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, borderColor: "var(--color-accent-primary)" }}
            >
              <Zap className="bento-icon" />
              <h3>8-Week Training Protocol</h3>
              <p>Build real strength, explosive power, and mobility with a proven training system designed for busy men. Minimal fluff, maximum efficiency - 3-5 sessions/week that fit around your business, travel, and family life.</p>
            </motion.div>

            <motion.div 
              className="bento-item glass-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02, borderColor: "var(--color-accent-primary)" }}
            >
              <Target className="bento-icon" />
              <h3>Mindset & Accountability</h3>
              <p>No more starting strong and falling off. Tools to harden your mindset, anchor your habits, and eliminate fallback mode.</p>
            </motion.div>

            <motion.div 
              className="bento-item glass-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.02, borderColor: "var(--color-accent-primary)" }}
            >
              <Activity className="bento-icon" />
              <h3>Nutrition & Grocery</h3>
              <p>Fuel like a high-performance machine. You'll get exact meal plans, macros, and grocery lists - built to shred fat and sustain energy.</p>
            </motion.div>

            <motion.div 
              className="bento-item glass-panel"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              whileHover={{ scale: 1.02, borderColor: "var(--color-accent-primary)" }}
            >
              <ShieldCheck className="bento-icon" />
              <h3>Supplement Protocol</h3>
              <p>Cut through the noise and follow a no-BS stack that actually works. Built to support recovery, hormone balance, and peak physical performance.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Meet The Coach Section */}
      <section className="founder-section">
        <div className="container">
          <div className="founder-grid">
            <motion.div 
              className="founder-image-wrapper"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="image-accent-border"></div>
              <img 
                src="https://res.cloudinary.com/djgwe16of/image/upload/v1773339399/500950752_17908219032151317_4564246306768409281_n_e9fjut.jpg" 
                alt="Head Coach" 
                className="founder-image"
              />
            </motion.div>
            
            <motion.div 
              className="founder-content"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="section-title">MEET YOUR COACH</h2>
              <div className="founder-badges gap-4 mb-4">
                <span className="badge">Elite Trainer</span>
                <span className="badge">Performance Specialist</span>
              </div>
              <p>
                I built the Human Weapons System because I saw too many highly successful men throwing away their health for their business. I’m tired of seeing leaders accept average standards for their physique.
              </p>
              <p>
                This isn't just about looking good. It's about building a machine that performs under pressure, demands respect, and operates at 100% capacity. You demand the best in the boardroom—it's time to demand the best from your body.
              </p>
              
              <ul className="founder-bullets">
                <li><Dumbbell className="bullet-icon"/> Custom protocols built for your reality.</li>
                <li><Dumbbell className="bullet-icon"/> Zero BS. Total accountability.</li>
                <li><Dumbbell className="bullet-icon"/> Uncompromising standards.</li>
              </ul>
              
              <div className="mt-8">
                <Link to="/training" className="btn-primary w-100 text-center" style={{marginTop: "2rem"}}>
                  SECURE YOUR SPOT
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
