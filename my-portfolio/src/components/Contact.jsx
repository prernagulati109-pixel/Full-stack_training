import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Let's Work Together
        </motion.h2>
        
        <motion.p 
          className="contact-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Ready to bring your next project to life? Get in touch and let's create something amazing together.
        </motion.p>

        <motion.div 
          className="contact-grid"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="contact-item">
            <Mail size={48} />
            <h3>{portfolioData.contact.email}</h3>
            <p>Email me</p>
          </div>
          
          <div className="contact-item">
            <Phone size={48} />
            <h3>{portfolioData.contact.phone}</h3>
            <p>Call me</p>
          </div>
          
          <div className="contact-item">
            <MapPin size={48} />
            <h3>Worldwide</h3>
            <p>Remote Work</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;