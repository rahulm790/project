import { Mail, MapPin, Phone, Send, Github, Linkedin,  Globe,  Instagram } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'rahulmathpal976@gmail.com',
      href: 'mailto:rahulmathpal976@gmail.com',
      color: 'from-cyan-400 to-blue-500',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 7983317187',
      href: 'tel:+917983317187',
      color: 'from-blue-500 to-purple-600',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'India',
      href: '#',
      color: 'from-purple-600 to-pink-500',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      url: 'https://github.com/rahulm790',
      color: 'hover:text-cyan-400',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/rahul-m-393500251/',
      color: 'hover:text-blue-400',
    },
   
    {
      icon: Instagram,
      label: 'Instagram',
      url: 'https://www.instagram.com/_rahul__790/',
      color: 'hover:text-pink-400',
    },
   
    {
      icon: Globe,
      label: 'Linktree',
      url: 'https://linktr.ee/Rahulmathpal',
      color: 'hover:text-green-400',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Have a project in mind or just want to chat? Feel free to reach out. I'm always open
            to discussing new opportunities and ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-400 transition-colors duration-300 text-white"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-400 transition-colors duration-300 text-white"
                  placeholder="your.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-gray-300 mb-2 font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-400 transition-colors duration-300 text-white resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg text-lg font-semibold hover:from-cyan-400 hover:to-blue-500 transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/50 flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send size={20} />
              </button>
            </form>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-start space-x-4 p-4 bg-slate-800 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-[1.02] group"
                >
                  <div className={`p-3 rounded-lg bg-gradient-to-br ${info.color} flex-shrink-0`}>
                    <info.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-1">{info.label}</p>
                    <p className="text-white font-medium group-hover:text-cyan-400 transition-colors duration-300">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            <div className="bg-slate-800 rounded-xl p-8">
              <h4 className="text-xl font-bold text-white mb-6">Connect With Me</h4>
              <div className="grid grid-cols-3 gap-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center justify-center p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-all duration-300 hover:scale-110 group ${social.color}`}
                    title={social.label}
                  >
                    <social.icon size={28} className="mb-2" />
                    <span className="text-xs text-gray-400 group-hover:text-current transition-colors duration-300">
                      {social.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-xl">
              <h4 className="text-lg font-semibold text-white mb-2">Let's Build Something Amazing</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                I'm currently available for freelance projects and full-time opportunities.
                Whether you have a project in mind or just want to connect, I'd love to hear from you!
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center">
          <p className="text-gray-400 mb-4">
            Made with passion and lots of coffee
          </p>
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Software Developer Portfolio. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
