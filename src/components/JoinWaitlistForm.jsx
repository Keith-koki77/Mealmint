import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Send, MapPin, Utensils, Store, Mail } from 'lucide-react';

const JoinWaitlistForm = () => {
  const [userType, setUserType] = useState('diner'); // 'diner' or 'restaurant'
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  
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

    const submissionData = {
      user_type: userType,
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
      setMessage({ text: `Error: ${error.message}`, type: 'error' });
    } else {
      setMessage({ text: "Success! You've been added to the Mealmint waitlist.", type: 'success' });
      setFormData({ email: '', location: '', fav_restaurant: '', restaurant_name: '' });
    }
    setLoading(false);
  };

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-2xl mx-auto px-6">
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
          
          {/* Form Toggle */}
          <div className="flex p-2 bg-gray-100 m-6 rounded-2xl">
            <button
              onClick={() => { setUserType('diner'); setMessage({text:'', type:''}); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${userType === 'diner' ? 'bg-white text-primary shadow-sm' : 'text-gray-400'}`}
            >
              <Utensils size={18} /> I'm a Diner
            </button>
            <button
              onClick={() => { setUserType('restaurant'); setMessage({text:'', type:''}); }}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all ${userType === 'restaurant' ? 'bg-white text-secondary shadow-sm' : 'text-gray-400'}`}
            >
              <Store size={18} /> I'm a Restaurant
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 pt-2 space-y-5">
            <h3 className="text-2xl font-black text-tertiary text-center mb-8 uppercase tracking-tight">
              Join the {userType} waitlist
            </h3>

            {/* Common Field: Email */}
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                name="email"
                required
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-50 focus:border-primary focus:outline-none transition-all"
              />
            </div>

            {/* Common Field: Location */}
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                name="location"
                required
                placeholder="City / Neighborhood"
                value={formData.location}
                onChange={handleChange}
                className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-50 focus:border-primary focus:outline-none transition-all"
              />
            </div>

            {/* Conditional Field: Diner's Favorite */}
            {userType === 'diner' && (
              <div className="relative animate-in fade-in slide-in-from-top-2">
                <Utensils className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  name="fav_restaurant"
                  required
                  placeholder="Your Favorite Local Restaurant"
                  value={formData.fav_restaurant}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-50 focus:border-primary focus:outline-none transition-all"
                />
              </div>
            )}

            {/* Conditional Field: Restaurant Name */}
            {userType === 'restaurant' && (
              <div className="relative animate-in fade-in slide-in-from-top-2">
                <Store className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  name="restaurant_name"
                  required
                  placeholder="Restaurant Name"
                  value={formData.restaurant_name}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-gray-50 focus:border-secondary focus:outline-none transition-all"
                />
              </div>
            )}

            <button
              disabled={loading}
              className={`w-full py-5 rounded-xl font-black text-white uppercase tracking-widest transition-all transform active:scale-95 shadow-lg ${userType === 'diner' ? 'bg-primary hover:bg-green-600 shadow-primary/20' : 'bg-secondary hover:bg-red-600 shadow-secondary/20'}`}
            >
              {loading ? 'Processing...' : 'Secure My Spot'}
            </button>

            {message.text && (
              <div className={`p-4 rounded-xl text-center font-bold text-sm ${message.type === 'error' ? 'bg-red-50 text-secondary' : 'bg-green-50 text-primary'}`}>
                {message.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default JoinWaitlistForm;