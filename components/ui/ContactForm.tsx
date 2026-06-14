"use client";

export default function ContactForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Thank you for your message! I will get back to you soon.");
    e.currentTarget.reset();
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <input type="text" name="name" placeholder="Your Name" required />
      </div>
      <div className="form-group">
        <input type="email" name="email" placeholder="Your Email" required />
      </div>
      <div className="form-group">
        <input type="text" name="subject" placeholder="Subject" required />
      </div>
      <div className="form-group">
        <textarea name="message" rows={5} placeholder="Your Message" required />
      </div>
      <button type="submit" className="button-hire">
        Send Message
      </button>
    </form>
  );
}
