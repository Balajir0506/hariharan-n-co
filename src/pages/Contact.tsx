import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';

type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

import { SEO } from "../components/SEO";
import { defaultSchema } from "../lib/seo-schema";

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const templateParams = {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        phone: data.phone || 'N/A',
        subject: data.service || 'N/A',
        message: data.message,
      };

      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setIsSubmitted(true);
      reset();
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error('Failed to send message:', error);
      setSubmitError('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-slate-50 min-h-screen pb-24">
      <SEO title="Contact Hariharan N & Co | Chartered Accountants" description="Get in touch with Hariharan N & Co in Chennai for expert Chartered Accountancy, Tax, Audit, and Business Advisory services." url="https://hnca.in/contact" schema={defaultSchema} />
      {/* Page Header */}
      <section className="bg-navy-900 text-white py-24 relative overflow-hidden mb-16">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-gold-500/20 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[#FFFFFF] text-[40px] md:text-[52px] lg:text-[64px] font-bold mb-6 font-serif"
            
          >
            Contact Us
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-[120px] h-1 bg-gold-500 mx-auto mb-6 rounded-full"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[22px] max-w-[850px] mx-auto text-center"
            style={{ color: 'rgba(255,255,255,0.85)' }}
          >
            We are here to provide you with more information, answer any questions you may have, and create an effective solution for your instructional needs.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 mb-16">
          
          {/* Contact Information */}
          <div className="lg:w-1/3">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 h-full border-t-4 border-gold-500"
            >
              <h3 className="text-2xl font-bold font-serif text-navy-900 mb-8">Get in Touch</h3>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 mr-4">
                    <MapPin className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-1">Head Office</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Old No.10, New No.18, Ground Floor,<br />
                      West Tank Street,<br />
                      Thiruvanmiyur, Chennai – 600041.
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 mr-4">
                    <Phone className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-1">Phone</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      +91 8838338283
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 mr-4">
                    <Mail className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-1">Email</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      ca.hariharann@outlook.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 mr-4">
                    <Clock className="w-6 h-6 text-gold-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900 mb-1">Working Hours</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">
                      Monday - Friday: 9:30 AM - 5:30 PM<br />
                      Saturday: 9:30 AM - 1:30 PM
                    </p>
                  </div>  

                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl p-8 lg:p-12 shadow-xl border border-slate-100"
            >
              <h3 className="text-2xl font-bold font-serif text-navy-900 mb-2">Send us a Message</h3>
              <p className="text-slate-500 mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>
              
              {isSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-green-50 border border-green-200 text-green-800 rounded-lg p-6 flex flex-col items-center text-center"
                >
                  <CheckCircle2 className="w-12 h-12 text-green-500 mb-4" />
                  <h4 className="text-xl font-bold mb-2">Message Sent Successfully!</h4>
                  <p>Your message has been sent successfully.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  {submitError && (
                    <div className="bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 flex items-center">
                      <XCircle className="w-5 h-5 text-red-500 mr-3" />
                      <p>{submitError}</p>
                    </div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                      <input 
                        {...register("firstName", { required: "First name is required" })}
                        type="text" 
                        id="firstName" 
                        className={`w-full px-4 py-3.5 rounded-lg border ${errors.firstName ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all duration-300 outline-none hover:border-slate-300 bg-slate-50 placeholder-slate-400`}
                        placeholder="John"
                      />
                      {errors.firstName && <p className="mt-1 text-xs text-red-500">{errors.firstName.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                      <input 
                        {...register("lastName", { required: "Last name is required" })}
                        type="text" 
                        id="lastName" 
                        className={`w-full px-4 py-3.5 rounded-lg border ${errors.lastName ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all duration-300 outline-none hover:border-slate-300 bg-slate-50 placeholder-slate-400`}
                        placeholder="Doe"
                      />
                      {errors.lastName && <p className="mt-1 text-xs text-red-500">{errors.lastName.message}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                      <input 
                        {...register("email", { 
                          required: "Email is required",
                          pattern: { value: /^\S+@\S+$/i, message: "Invalid email format" }
                        })}
                        type="email" 
                        id="email" 
                        className={`w-full px-4 py-3.5 rounded-lg border ${errors.email ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all duration-300 outline-none hover:border-slate-300 bg-slate-50 placeholder-slate-400`}
                        placeholder="john@example.com"
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                      <input 
                        {...register("phone")}
                        type="tel" 
                        id="phone" 
                        className="w-full px-4 py-3.5 rounded-lg border border-slate-200 focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all duration-300 outline-none hover:border-slate-300 bg-slate-50 placeholder-slate-400"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-2">Interested Service</label>
                    <select 
                      {...register("service", { required: "Please select a service" })}
                      id="service" 
                      className={`w-full px-4 py-3.5 rounded-lg border ${errors.service ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all duration-300 outline-none hover:border-slate-300 bg-slate-50 placeholder-slate-400`}
                    >
                      <option value="">Select a service</option>
                      <option value="audit">Audit & Assurance</option>
                      <option value="tax">Taxation</option>
                      <option value="advisory">Corporate Advisory</option>
                      <option value="accounting">Accounting & Outsourcing</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.service && <p className="mt-1 text-xs text-red-500">{errors.service.message}</p>}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                    <textarea 
                      {...register("message", { required: "Please enter a message" })}
                      id="message" 
                      rows={4}
                      className={`w-full px-4 py-3.5 rounded-lg border ${errors.message ? 'border-red-500' : 'border-slate-200'} focus:ring-2 focus:ring-gold-500 focus:border-gold-500 transition-all duration-300 outline-none hover:border-slate-300 bg-slate-50 placeholder-slate-400 resize-none`}
                      placeholder="How can we help you?"
                    ></textarea>
                    {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-navy-900 text-white font-semibold py-3.5 px-8 rounded-lg hover:bg-gold-500 hover:text-navy-900 transition-all duration-300 flex items-center justify-center shadow-lg group disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        Sending...
                        <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>

        {/* Map and Contact Card Section */}
        <div className="flex flex-col md:flex-row items-stretch gap-8 w-full">
          {/* Map Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-[70%] h-96 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-100 order-1"
          >
            <iframe 
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Hariharan%20N%20%26%20Co,%20Old%20No.10,%20New%20No.18,%20Ground%20Floor,%20West%20Tank%20Street,%20Thiruvanmiyur,%20Chennai%20-%20600041,%20Tamil%20Nadu,%20India&amp;t=&amp;z=15&amp;ie=UTF8&amp;iwloc=B&amp;output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </motion.div>
          {/* Contact Card Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full md:w-[30%] bg-white rounded-[16px] shadow-md p-3 border border-slate-100 flex items-center justify-center order-2"
          >
            <img 
              src="/imgcard.png" 
              alt="Contact Card" loading="lazy"
              className="w-full h-full object-contain max-h-96"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
