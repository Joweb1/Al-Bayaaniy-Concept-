import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight, Instagram, Facebook, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulation of form submission
    alert('Thank you! Your message has been sent to Al Bayaaniy.');
    setFormState({ name: '', email: '', service: '', message: '' });
  };

  return (
    <footer id="contact" className="bg-neutral-950 min-h-screen flex flex-col justify-between pt-24 pb-10 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/3 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none translate-y-1/3 -translate-x-1/3"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 w-full flex-grow flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 mb-16">
          {/* Left Column: Heading & Info */}
          <div className="space-y-12 flex flex-col justify-center">
            <div>
              <span className="text-orange-500 font-script text-3xl block mb-4">Get in Touch</span>
              <h2 className="text-5xl md:text-7xl font-bold font-oswald text-white leading-[0.9] tracking-tight">
                LET'S CREATE <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-500">SOMETHING LEGENDARY</span>
              </h2>
            </div>
            
            <p className="text-gray-400 text-lg max-w-md leading-relaxed border-l-2 border-white/10 pl-6">
              Have a project in mind? We'd love to hear about it. Whether it's branding, printing, or a custom frame, we're ready to bring your vision to life.
            </p>

            <div className="space-y-6">
               <a href="mailto:contact@albayaaniy.com" className="group flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(249,115,22,0.4)]">
                    <Mail size={20} />
                  </div>
                  <div>
                     <span className="block text-xs uppercase tracking-widest text-gray-500 mb-1 group-hover:text-orange-400 transition-colors">Email Us</span>
                     <span className="text-xl font-medium text-white">contact@albayaaniy.com</span>
                  </div>
               </a>
               
               <a href="tel:+2348000000000" className="group flex items-center gap-6 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-orange-500/50 hover:bg-white/10 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors group-hover:scale-110 shadow-lg">
                    <Phone size={20} />
                  </div>
                  <div>
                     <span className="block text-xs uppercase tracking-widest text-gray-500 mb-1 group-hover:text-orange-400 transition-colors">Call Us</span>
                     <span className="text-xl font-medium text-white">+234 (0) 800 000 0000</span>
                  </div>
               </a>
            </div>

            <div className="flex gap-6 pt-4">
               {['Instagram', 'Facebook', 'Twitter', 'LinkedIn'].map((social) => (
                 <a key={social} href="#" className="text-sm font-bold uppercase tracking-wider text-gray-500 hover:text-white transition-colors relative group">
                    {social}
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-orange-500 transition-all duration-300 group-hover:w-full"></span>
                 </a>
               ))}
            </div>
          </div>

          {/* Right Column: The Form */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500"></div>
            
            <h3 className="text-2xl font-oswald font-bold text-white mb-8 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              Send a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid md:grid-cols-2 gap-6">
                <div className={`group relative transition-all duration-300 ${focusedField === 'name' ? 'scale-[1.02]' : ''}`}>
                  <label className={`block text-xs uppercase tracking-widest mb-2 transition-colors ${focusedField === 'name' ? 'text-orange-500' : 'text-gray-500'}`}>Your Name</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:bg-black/60 transition-all"
                    placeholder="Ridwan Bayaaniy"
                    required
                  />
                </div>
                <div className={`group relative transition-all duration-300 ${focusedField === 'email' ? 'scale-[1.02]' : ''}`}>
                  <label className={`block text-xs uppercase tracking-widest mb-2 transition-colors ${focusedField === 'email' ? 'text-orange-500' : 'text-gray-500'}`}>Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:bg-black/60 transition-all"
                    placeholder="hello@example.com"
                    required
                  />
                </div>
              </div>

              <div className={`group relative transition-all duration-300 ${focusedField === 'service' ? 'scale-[1.02]' : ''}`}>
                <label className={`block text-xs uppercase tracking-widest mb-2 transition-colors ${focusedField === 'service' ? 'text-orange-500' : 'text-gray-500'}`}>Service Interest</label>
                <div className="relative">
                  <select 
                    name="service"
                    value={formState.service}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('service')}
                    onBlur={() => setFocusedField(null)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:bg-black/60 transition-all appearance-none cursor-pointer"
                    required
                  >
                    <option value="" disabled className="text-gray-500">Select a service...</option>
                    <option value="Branding" className="bg-neutral-900">Branding & Identity</option>
                    <option value="Printing" className="bg-neutral-900">Printing Services</option>
                    <option value="Framing" className="bg-neutral-900">Custom Frames</option>
                    <option value="Other" className="bg-neutral-900">Other Inquiry</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                    <ArrowRight size={14} className="rotate-90" />
                  </div>
                </div>
              </div>

              <div className={`group relative transition-all duration-300 ${focusedField === 'message' ? 'scale-[1.02]' : ''}`}>
                <label className={`block text-xs uppercase tracking-widest mb-2 transition-colors ${focusedField === 'message' ? 'text-orange-500' : 'text-gray-500'}`}>Your Message</label>
                <textarea 
                  name="message"
                  value={formState.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={4}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:bg-black/60 transition-all resize-none placeholder-gray-600"
                  placeholder="Tell us about your project..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-white text-black font-oswald font-bold text-lg uppercase py-4 rounded-xl hover:bg-orange-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 group shadow-xl hover:shadow-orange-500/20"
              >
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Footer Links */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-600">
           <div className="flex items-center gap-2">
             <div className="w-6 h-6 rounded bg-white overflow-hidden">
                <img src="https://github.com/Joweb1/Jovibe-images/raw/refs/heads/main/ALBayaaniyLogo.jpg" alt="Logo" className="w-full h-full object-cover" />
             </div>
             <span>&copy; {new Date().getFullYear()} Al Bayaaniy Concept.</span>
           </div>
           
           <div className="flex gap-6">
             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;