import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, Phone, Mail, CheckCircle2, ChevronRight, MessageSquare, Sparkles } from 'lucide-react';

const servicesOptions = [
  'Hair Styling & Blowout',
  'Balayage & Hair Coloring',
  'Bridal Makeup & Styling',
  'Advanced Skin Treatment',
  'Lush Hot Stone Spa Therapy',
  'Luxury Gel Manicure',
  'Facial Packages & Peels',
  'Personal Beauty Consultation'
];

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!/^[0-9+\s-]{10,15}$/.test(formData.phone)) {
      tempErrors.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.service) tempErrors.service = 'Please select a service';
    if (!formData.date) tempErrors.date = 'Preferred date is required';
    if (!formData.time) tempErrors.time = 'Preferred time slot is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 1500);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      service: '',
      date: '',
      time: '',
      message: ''
    });
    setIsSubmitted(false);
  };

  return (
    <div className="w-full max-w-3xl mx-auto bg-white/70 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-xl border border-rose-gold/15 relative overflow-hidden">
      {/* Background soft glow effects */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-rose-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-rose-gold/5 rounded-full blur-3xl pointer-events-none" />

      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="booking-form"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            onSubmit={handleSubmit}
            className="space-y-6"
            noValidate
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="relative">
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-deep/80 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-rose-gold pointer-events-none">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-white/80 rounded-xl border font-sans text-sm text-charcoal-deep placeholder-charcoal-deep/40 focus:outline-none focus:ring-1 focus:ring-rose-gold transition-colors ${
                      errors.name ? 'border-red-400' : 'border-rose-gold/20 focus:border-rose-gold'
                    }`}
                    placeholder="Sophia Loren"
                  />
                </div>
                {errors.name && (
                  <span className="text-xs text-red-500 font-sans mt-1 block">{errors.name}</span>
                )}
              </div>

              {/* Phone Number */}
              <div className="relative">
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-deep/80 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-rose-gold pointer-events-none">
                    <Phone size={16} />
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-white/80 rounded-xl border font-sans text-sm text-charcoal-deep placeholder-charcoal-deep/40 focus:outline-none focus:ring-1 focus:ring-rose-gold transition-colors ${
                      errors.phone ? 'border-red-400' : 'border-rose-gold/20 focus:border-rose-gold'
                    }`}
                    placeholder="+91 98765 43210"
                  />
                </div>
                {errors.phone && (
                  <span className="text-xs text-red-500 font-sans mt-1 block">{errors.phone}</span>
                )}
              </div>

              {/* Email Address */}
              <div className="relative">
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-deep/80 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-rose-gold pointer-events-none">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-white/80 rounded-xl border font-sans text-sm text-charcoal-deep placeholder-charcoal-deep/40 focus:outline-none focus:ring-1 focus:ring-rose-gold transition-colors ${
                      errors.email ? 'border-red-400' : 'border-rose-gold/20 focus:border-rose-gold'
                    }`}
                    placeholder="sophia@example.com"
                  />
                </div>
                {errors.email && (
                  <span className="text-xs text-red-500 font-sans mt-1 block">{errors.email}</span>
                )}
              </div>

              {/* Select Service */}
              <div className="relative">
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-deep/80 mb-2">
                  Select Service
                </label>
                <div className="relative">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-white/80 rounded-xl border font-sans text-sm text-charcoal-deep focus:outline-none focus:ring-1 focus:ring-rose-gold transition-colors appearance-none cursor-pointer ${
                      errors.service ? 'border-red-400' : 'border-rose-gold/20 focus:border-rose-gold'
                    }`}
                  >
                    <option value="" disabled>Select a treatment...</option>
                    {servicesOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-rose-gold">
                    <Sparkles size={16} />
                  </div>
                </div>
                {errors.service && (
                  <span className="text-xs text-red-500 font-sans mt-1 block">{errors.service}</span>
                )}
              </div>

              {/* Date */}
              <div className="relative">
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-deep/80 mb-2">
                  Preferred Date
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-rose-gold pointer-events-none">
                    <Calendar size={16} />
                  </span>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-white/80 rounded-xl border font-sans text-sm text-charcoal-deep focus:outline-none focus:ring-1 focus:ring-rose-gold transition-colors cursor-pointer ${
                      errors.date ? 'border-red-400' : 'border-rose-gold/20 focus:border-rose-gold'
                    }`}
                  />
                </div>
                {errors.date && (
                  <span className="text-xs text-red-500 font-sans mt-1 block">{errors.date}</span>
                )}
              </div>

              {/* Time */}
              <div className="relative">
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-deep/80 mb-2">
                  Preferred Time Slot
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-rose-gold pointer-events-none">
                    <Clock size={16} />
                  </span>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-white/80 rounded-xl border font-sans text-sm text-charcoal-deep focus:outline-none focus:ring-1 focus:ring-rose-gold transition-colors cursor-pointer appearance-none ${
                      errors.time ? 'border-red-400' : 'border-rose-gold/20 focus:border-rose-gold'
                    }`}
                  >
                    <option value="" disabled>Select a time...</option>
                    <option value="10:00 AM - 12:00 PM">10:00 AM - 12:00 PM</option>
                    <option value="12:00 PM - 02:00 PM">12:00 PM - 02:00 PM</option>
                    <option value="02:00 PM - 04:00 PM">02:00 PM - 04:00 PM</option>
                    <option value="04:00 PM - 06:00 PM">04:00 PM - 06:00 PM</option>
                    <option value="06:00 PM - 08:00 PM">06:00 PM - 08:00 PM</option>
                  </select>
                </div>
                {errors.time && (
                  <span className="text-xs text-red-500 font-sans mt-1 block">{errors.time}</span>
                )}
              </div>
            </div>

            {/* Message / Special Instructions */}
            <div className="relative">
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-deep/80 mb-2">
                Special Requests or Notes (Optional)
              </label>
              <div className="relative">
                <span className="absolute top-3 left-3.5 text-rose-gold pointer-events-none">
                  <MessageSquare size={16} />
                </span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="3"
                  className="w-full pl-10 pr-4 py-3 bg-white/80 rounded-xl border border-rose-gold/20 focus:border-rose-gold focus:ring-1 focus:ring-rose-gold font-sans text-sm text-charcoal-deep placeholder-charcoal-deep/40 focus:outline-none resize-none transition-colors"
                  placeholder="Share details (e.g. hair length, skin type, event details...)"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-10 py-3.5 bg-rose-gold hover:bg-rose-gold-dark text-white rounded-full font-sans text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-xl hover:shadow-rose-gold/20 hover:translate-y-[-2px] disabled:opacity-50 disabled:translate-y-0 flex items-center justify-center gap-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing Reservation...
                  </>
                ) : (
                  <>
                    Confirm Booking
                    <ChevronRight size={14} />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        ) : (
          <motion.div
            key="success-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="py-8 text-center flex flex-col items-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
              className="w-20 h-20 bg-rose-gold/10 text-rose-gold rounded-full flex items-center justify-center mb-6 shadow-inner"
            >
              <CheckCircle2 size={44} strokeWidth={1.5} />
            </motion.div>

            <h3 className="font-serif text-3xl font-semibold text-charcoal-deep mb-3">
              Appointment Requested
            </h3>
            <p className="font-sans text-sm text-charcoal-deep/70 max-w-md mx-auto mb-8 leading-relaxed">
              Thank you, <span className="font-semibold text-rose-gold">{formData.name}</span>. Our concierge team is verifying therapist availability for <span className="font-semibold">{formData.date}</span> at <span className="font-semibold">{formData.time}</span>. We will call you within 15 minutes to confirm.
            </p>

            {/* Summary Details */}
            <div className="w-full max-w-sm bg-rose-gold/5 rounded-2xl p-5 border border-rose-gold/10 text-left space-y-3 mb-8">
              <div className="flex justify-between text-xs">
                <span className="text-charcoal-deep/50 uppercase tracking-widest">Service</span>
                <span className="font-semibold text-charcoal-deep text-right">{formData.service}</span>
              </div>
              <div className="flex justify-between text-xs border-t border-rose-gold/10 pt-3">
                <span className="text-charcoal-deep/50 uppercase tracking-widest">Date & Time</span>
                <span className="font-semibold text-charcoal-deep">{formData.date} | {formData.time.split(' - ')[0]}</span>
              </div>
              <div className="flex justify-between text-xs border-t border-rose-gold/10 pt-3">
                <span className="text-charcoal-deep/50 uppercase tracking-widest">Phone</span>
                <span className="font-semibold text-charcoal-deep">{formData.phone}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-8 py-2.5 rounded-full border border-rose-gold/30 hover:bg-rose-gold/5 text-rose-gold font-sans text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer"
            >
              Book Another Session
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
