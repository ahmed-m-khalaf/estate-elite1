import React from 'react';

const Contact = () => {
  return (
    <main className="max-w-7xl mx-auto px-5 py-16">
      <section className="py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-white flex items-center justify-center gap-2">
            <i className="fas fa-envelope"></i> Get In Touch
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="space-y-6">
            <div className="flex gap-6 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900 rounded-full text-blue-600 dark:text-blue-400 text-xl">
                <i className="fas fa-envelope"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-1">Email</h3>
                <a href="mailto:ahmdalmhmwd939@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                  ahmdalmhmwd939@gmail.com
                </a>
              </div>
            </div>

            <div className="flex gap-6 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900 rounded-full text-blue-600 dark:text-blue-400 text-xl">
                <i className="fab fa-instagram"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-1">Instagram</h3>
                <a href="https://www.instagram.com/ahmedmkhalaf1/" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                  @ahmedmkhalaf1
                </a>
              </div>
            </div>

            <div className="flex gap-6 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900 rounded-full text-blue-600 dark:text-blue-400 text-xl">
                <i className="fab fa-linkedin"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 dark:text-white mb-1">LinkedIn</h3>
                <a href="https://www.linkedin.com/in/ahmed-m-khalaf-9157aa319" target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Ahmed M. Khalaf
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block font-semibold mb-2 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <i className="fas fa-user"></i> Name
                </label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="Your Name" 
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800"
                  required 
                />
              </div>

              <div>
                <label htmlFor="email" className="block font-semibold mb-2 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <i className="fas fa-envelope"></i> Email
                </label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="your.email@example.com" 
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800"
                  required 
                />
              </div>

              <div>
                <label htmlFor="message" className="block font-semibold mb-2 text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <i className="fas fa-comment"></i> Message
                </label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows="5" 
                  placeholder="Your message here..." 
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:border-blue-600 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800"
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <i className="fas fa-paper-plane"></i> Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
