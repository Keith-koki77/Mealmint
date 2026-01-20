import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { MapPin, User, Store, Mail, CreditCard, ShieldCheck, Loader2 } from 'lucide-react';

const JoinWaitlistForm = () => {
  // Maintaining schema values: 'diner' or 'restaurant'
  const [userType, setUserType] = useState('diner'); 
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  
  // Maintaining schema naming for formData keys
  const [formData, setFormData] = useState({
    email: '',
    location: '',
    fav_restaurant: '',
    restaurant_name: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    // Constructing object exactly as per your database schema
    const submissionData = {
      user_type: userType, // 'diner' or 'restaurant'
      email: formData.email,
      location: formData.location,
    };

    if (userType === 'diner') {
      submissionData.fav_restaurant = formData.fav_restaurant;
    } else {
      submissionData.restaurant_name = formData.restaurant_name;
    }

    const { error } = await supabase
      .from('waitlist')
      .insert([submissionData]);

    if (error) {
      setMessage({ text: `Connection Error: ${error.message}`, type: 'error' });
    } else {
      setMessage({ 
        text: userType === 'diner' 
          ? "Success! You're on the list to start earning automated Visa rewards." 
          : "Success! We'll contact you to register your PDQ and setup your rewards infrastructure.", 
        type: 'success' 
      });
      setFormData({ email: '', location: '', fav_restaurant: '', restaurant_name: '' });
    }
    setLoading(false);
  };

  return (
    <section id="join-form" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
      
      <div className="max-w-2xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-tertiary mb-4 uppercase tracking-tighter">
            SECURE YOUR <span className="text-primary italic">SPOT</span>
          </h2>
          <p className="text-gray-500 font-medium max-w-md mx-auto">
            Be the first to experience the loyalty layer for everyday card payments in Nairobi.
          </p>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl border border-gray-100 overflow-hidden">
          
          {/* Form Toggle: UI shows Customer/Merchant, State holds diner/restaurant */}
          <div className="flex p-2 bg-gray-50 m-8 rounded-2xl border border-gray-100">
            <button
              type="button"
              onClick={() => { setUserType('diner'); setMessage({text:'', type:''}); }}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-black uppercase text-xs tracking-widest transition-all ${userType === 'diner' ? 'bg-tertiary text-white shadow-lg' : 'text-gray-400 hover:text-tertiary'}`}
            >
              <User size={16} /> I'm a Customer
            </button>
            <button
              type="button"
              onClick={() => { setUserType('restaurant'); setMessage({text:'', type:''}); }}
              className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-black uppercase text-xs tracking-widest transition-all ${userType === 'restaurant' ? 'bg-tertiary text-white shadow-lg' : 'text-gray-400 hover:text-tertiary'}`}
            >
              <Store size={16} /> I'm a Merchant
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-10 pt-2 space-y-6">
            <div className="text-center mb-8">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] bg-primary/10 px-3 py-1 rounded-full">
                {userType === 'diner' ? 'Earn Automated Cashback' : 'Drive Merchant Growth'}
              </span>
            </div>

            {/* Email Field */}
            <div className="group">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">
                {userType === 'diner' ? 'Personal Email' : 'Business Email'}
              </label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-gray-50 focus:border-primary focus:outline-none transition-all bg-gray-50/50 font-bold text-tertiary"
                />
              </div>
            </div>

            {/* Location Field */}
            <div className="group">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">Primary Location</label>
              <div className="relative">
                <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={20} />
                <input
                  type="text"
                  name="location"
                  required
                  placeholder="e.g. Westlands, Nairobi"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-gray-50 focus:border-primary focus:outline-none transition-all bg-gray-50/50 font-bold text-tertiary"
                />
              </div>
            </div>

            {/* Schema Field: fav_restaurant */}
            {userType === 'diner' && (
              <div className="group animate-in fade-in slide-in-from-top-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">Where do you dine most?</label>
                <div className="relative">
                  <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-primary transition-colors" size={20} />
                  <input
                    type="text"
                    name="fav_restaurant"
                    required
                    placeholder="Enter your favorite local restaurant"
                    value={formData.fav_restaurant}
                    onChange={handleChange}
                    className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-gray-50 focus:border-primary focus:outline-none transition-all bg-gray-50/50 font-bold text-tertiary"
                  />
                </div>
              </div>
            )}

            {/* Schema Field: restaurant_name */}
            {userType === 'restaurant' && (
              <div className="group animate-in fade-in slide-in-from-top-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4 mb-2 block">Business Name</label>
                <div className="relative">
                  <Store className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-secondary transition-colors" size={20} />
                  <input
                    type="text"
                    name="restaurant_name"
                    required
                    placeholder="Enter your registered business name"
                    value={formData.restaurant_name}
                    onChange={handleChange}
                    className="w-full pl-14 pr-6 py-5 rounded-2xl border-2 border-gray-50 focus:border-secondary focus:outline-none transition-all bg-gray-50/50 font-bold text-tertiary"
                  />
                </div>
              </div>
            )}

            <button
              disabled={loading}
              className={`w-full py-6 rounded-2xl font-black text-white uppercase tracking-[0.2em] text-sm transition-all transform active:scale-95 shadow-2xl flex items-center justify-center gap-3 ${userType === 'diner' ? 'bg-primary hover:bg-green-600 shadow-primary/30' : 'bg-secondary hover:bg-red-600 shadow-secondary/30'}`}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Syncing with Network...
                </>
              ) : (
                <>
                  <ShieldCheck size={20} />
                  Secure Early Access
                </>
              )}
            </button>

            {message.text && (
              <div className={`p-5 rounded-2xl text-center font-bold text-sm animate-in zoom-in-95 ${message.type === 'error' ? 'bg-red-50 text-secondary border border-red-100' : 'bg-green-50 text-primary border border-green-100'}`}>
                {message.text}
              </div>
            )}
            
            <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest">
              Visa-Led Infrastructure • Nairobi, Kenya
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default JoinWaitlistForm;