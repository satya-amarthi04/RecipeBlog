import { useState } from 'react'
import { NextSeo } from 'next-seo'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <>
      <NextSeo title="Contact Us" description="Get in touch with the RecipeHub team." />
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">Contact Us</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="font-semibold text-lg mb-4">Get In Touch</h3>
              <div className="space-y-4 text-gray-700">
                <div>
                  <p className="font-semibold mb-1">Email</p>
                  <p>hello@recipehub.com</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Phone</p>
                  <p>+1 (555) 123-4567</p>
                </div>
                <div>
                  <p className="font-semibold mb-1">Follow Us</p>
                  <div className="flex gap-4">
                    <a href="#" className="text-blue-600 hover:text-blue-800">Twitter</a>
                    <a href="#" className="text-blue-600 hover:text-blue-800">Instagram</a>
                    <a href="#" className="text-blue-600 hover:text-blue-800">Facebook</a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-4">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
                    placeholder="Your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="4"
                    className="w-full px-4 py-2 border rounded focus:outline-none focus:border-blue-500"
                    placeholder="Your message"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition font-semibold"
                >
                  Send Message
                </button>
                {submitted && (
                  <p className="text-green-600 text-center font-semibold">Thank you! We'll get back to you soon.</p>
                )}
              </form>
            </div>
          </div>

          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl font-semibold mb-4">FAQ</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">How do I submit a recipe?</h4>
                <p className="text-gray-700">Contact us with your recipe details and we'll review it for publication.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Can I use recipes commercially?</h4>
                <p className="text-gray-700">Our recipes are for personal use. Please contact us for commercial licensing.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">How often do you add new recipes?</h4>
                <p className="text-gray-700">We add new recipes weekly. Subscribe to our newsletter to stay updated!</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
