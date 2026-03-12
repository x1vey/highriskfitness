import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, Zap, Target } from 'lucide-react';
import './Training.css';

const Training = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [selectedTier, setSelectedTier] = useState('12-week');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setFormSubmitted(true);
  };

  return (
    <div className="training-page">
      <div className="training-hero">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Fathers - Leaders - Protectors
          </motion.h1>
          <motion.p 
            className="training-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Apply for the Human Weapons System
          </motion.p>
        </div>
      </div>

      <section className="tiers-section">
        <div className="container">
           <motion.div 
            className="section-header text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title">ELITE COACHING PLANS</h2>
            <p className="lead-text" style={{maxWidth: "600px", margin: "0 auto var(--space-8) auto"}}>Choose the commitment level that matches your ambition. No half measures.</p>
          </motion.div>

          <div className="tiers-grid">
            <motion.div 
              className={`tier-card glass-panel ${selectedTier === 'digital' ? 'tier-active' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setSelectedTier('digital')}
            >
              <div className="tier-header">
                <h3>The App Protocol</h3>
                <div className="tier-price">$97<span>/mo</span></div>
                <p>Self-guided access to the Human Weapons System.</p>
              </div>
              <ul className="tier-features">
                 <li><CheckCircle2 className="tier-icon"/> Full access to training programs</li>
                 <li><CheckCircle2 className="tier-icon"/> Macro tracking & nutrition database</li>
                 <li><CheckCircle2 className="tier-icon"/> Video exercise library</li>
                 <li><CheckCircle2 className="tier-icon"/> Global leaderboard access</li>
              </ul>
              <button 
                className={selectedTier === 'digital' ? 'btn-primary w-100' : 'btn-secondary w-100'}
                onClick={(e) => { e.stopPropagation(); setSelectedTier('digital'); document.getElementById('apply-form')?.scrollIntoView({behavior: 'smooth'}); }}
              >
                Select Plan
              </button>
            </motion.div>

            <motion.div 
              className={`tier-card glass-panel tier-featured ${selectedTier === '12-week' ? 'tier-active' : ''}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              onClick={() => setSelectedTier('12-week')}
            >
              <div className="featured-badge">MOST POPULAR</div>
              <div className="tier-header">
                <h3>VIP 1-ON-1 COACHING</h3>
                <div className="tier-price">Custom</div>
                <p>Direct access. Unfair advantage. Guaranteed results.</p>
              </div>
              <ul className="tier-features">
                 <li><Target className="tier-icon feature-glow"/> Custom Training & Nutrition Protocol</li>
                 <li><Target className="tier-icon feature-glow"/> Weekly 1-on-1 check-ins & adjustments</li>
                 <li><Target className="tier-icon feature-glow"/> Direct access 24/7 for support</li>
                 <li><Target className="tier-icon feature-glow"/> Custom hormone & supplement strategy</li>
                 <li><Target className="tier-icon feature-glow"/> Lifestyle & circadian rhythm optimization</li>
              </ul>
              <button 
                className={selectedTier === '12-week' ? 'btn-primary w-100' : 'btn-secondary w-100'}
                onClick={(e) => { e.stopPropagation(); setSelectedTier('12-week'); document.getElementById('apply-form')?.scrollIntoView({behavior: 'smooth'}); }}
              >
                Apply for VIP
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="form-section" id="apply-form">
        <div className="container form-container">
          {formSubmitted ? (
            <motion.div 
              className="success-message glass-panel"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <CheckCircle2 className="success-icon" />
              <h2>Application Received</h2>
              <p>We will review your details and be in touch within 24 hours.</p>
            </motion.div>
          ) : (
            <motion.form 
              className="apply-form glass-panel"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
            >
              <div className="form-header">
                <h2 style={{textTransform: "uppercase"}}>Initiate Protocol</h2>
                <p>Selected Tier: <strong className="text-accent">{selectedTier === 'digital' ? 'The App Protocol ($97/mo)' : 'VIP 1-on-1 Coaching'}</strong></p>
              </div>

              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" required placeholder="John Doe" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" required placeholder="john@example.com" />
              </div>

              <div className="form-group">
                <label htmlFor="goals">What is your primary fitness goal?</label>
                <select id="goals" required defaultValue="">
                  <option value="" disabled>Select an option</option>
                  <option value="lose_fat">Lose Fat & Get Shredded</option>
                  <option value="build_muscle">Build Muscle & Strength</option>
                  <option value="recomp">Body Recomposition</option>
                  <option value="performance">Increase Overall Performance & Energy</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="commitment">Are you ready to invest time and money into yourself?</label>
                <select id="commitment" required defaultValue="">
                  <option value="" disabled>Select an option</option>
                  <option value="yes">Yes, I'm 100% committed</option>
                  <option value="no">No, just looking for free tips</option>
                </select>
              </div>

              <div className="form-consent">
                <p>
                  By submitting this form, you consent to receive "Human Weapon" weekly newsletter and related training resources from High Risk Fitness. Learn more in our <a href="#">Privacy Policy</a> and <a href="#">Terms of Service</a>.
                </p>
              </div>

              <button type="submit" className="btn-primary w-100 form-submit">SUBMIT APPLICATION</button>
            </motion.form>
          )}
        </div>
      </section>
    </div>
  );
};

export default Training;
