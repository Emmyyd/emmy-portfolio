"use client"
import React, { useRef, useState } from 'react'
import SectionHeading from './SectionHeading'

export default function Contact() {
  const formRef = useRef()
  const [result, setResult] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setResult('Sending...')

    const formData = new FormData(formRef.current)
    formData.append('access_key', '9f44559a-9402-47a0-8fd1-1e3242304e8a')

    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    })
    const data = await res.json()

    if (data.success) {
      setResult('Message sent successfully!')
      formRef.current.reset()
    } else {
      setResult('Something went wrong. Try again.')
    }
  }

  return (
    <section id="contact" className="w-full px-[12%] py-20 scroll-mt-24">
            <SectionHeading label="Get in touch" title="Contact Me" />

      <form
        ref={formRef}
        onSubmit={onSubmit}
        className="max-w-xl mx-auto flex flex-col gap-4"
      >
        <input
          name="name"
          required
          placeholder="Your Name"
          className="border border-gray-300 bg-white rounded-xl px-4 py-3 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition"
        />
        <input
          name="email"
          type="email"
          required
          placeholder="Your Email"
          className="border border-gray-300 bg-white rounded-xl px-4 py-3 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition"
        />
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Your Message"
          className="border border-gray-300 bg-white rounded-xl px-4 py-3 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition"
        />
        <button
          type="submit"
          className="bg-pink-500 text-white py-3 rounded-full font-medium shadow-md shadow-pink-500/20 hover:bg-pink-600 hover:shadow-lg hover:-translate-y-0.5 transition duration-300"
        >
          Send Message
        </button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-4">{result}</p>
    </section>
  )
}