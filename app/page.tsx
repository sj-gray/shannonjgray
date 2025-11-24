'use client';
import { useState } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

  try {
    const response = await fetch('/api/send-postcard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    if (response.ok) {
      setStatus('Postcard sent successfully!');
      setFormData({ name: '', email: '', topic: '', message: '' });
    } else {
      setStatus('Failed to send postcard. Please try again later.');
    } 
  } catch (error) {
    setStatus('An error occurred. Please try again later.');  
  }
  };
return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Colored title box */}
      <div className="max-w-screen-lg mx-auto bg-[#7BB2E3] text-[#212509] rounded-3xl py-15 mb-8">
        <h1 className="text-4xl font-bold flex items-center justify-center">Shannon J. Gray</h1>
      </div>
      
      {/* Rest of your page content */}
      <div className="text-center mb-15">
      <p className="text-lg text-[#">Welcome! <br></br>
      I’m Shannon Gray; most of my friends call me Gray.
      I am a creative researcher who likes photography, sewing, cooking, 
      and finding opportunities to learn while expressing myself. <br></br>
      This home page is a place for me to store my inspirations and creations.
      I hope to put together a collection of beautiful things for people to 
      stumble across. 
      I would love to know what stands out to you :)  
      </p>
      </div>
   
  </main>
  )
}