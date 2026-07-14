import { useState } from 'react'

export default function QuoteForm() {
  const [sent, setSent] = useState(false)

  if (sent) {
    return (
      <div className="form-card">
        <div className="form-success" role="status" aria-live="polite">
          <div className="form-success__check" aria-hidden="true">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path
                d="M20 6 9 17l-5-5"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3>Request received</h3>
          <p>
            Thanks — we&rsquo;ll review your logo and reply with a proof and pricing
            within one business day.
          </p>
          <button className="btn btn-outline" onClick={() => setSent(false)}>
            Send another
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      className="form-card"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <div className="field">
        <label htmlFor="q-name">Name</label>
        <input id="q-name" name="name" type="text" placeholder="Jordan Lee" required />
      </div>

      <div className="field">
        <label htmlFor="q-email">Email</label>
        <input
          id="q-email"
          name="email"
          type="email"
          placeholder="you@company.com"
          required
        />
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="q-type">Project type</label>
          <select id="q-type" name="type" defaultValue="Apparel">
            <option>Apparel</option>
            <option>Caps</option>
            <option>Patches</option>
            <option>Bulk</option>
            <option>Digitizing only</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="q-qty">Quantity</label>
          <select id="q-qty" name="quantity" defaultValue="1–10">
            <option>1–10</option>
            <option>11–50</option>
            <option>51–200</option>
            <option>201–1,000</option>
            <option>1,000+</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="q-msg">Message</label>
        <textarea
          id="q-msg"
          name="message"
          placeholder="Tell us about your logo, garments, and timeline."
        />
      </div>

      <button type="submit" className="btn btn-grad btn-block">
        Send your logo
      </button>
    </form>
  )
}
