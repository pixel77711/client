
import { useState } from 'react'

function SpaceBookingPage() {
  const [form, setForm] = useState({
    spaceId: '',
    date: '',
    startTime: '',
    endTime: ''
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    console.log('Booking details:', form)
    alert('Booking request captured!')
  }

  return (
    <div className="booking-page">
      <h1>Book a Study Space</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="spaceId">Select a study space</label>

        <select
          id="spaceId"
          name="spaceId"
          value={form.spaceId}
          onChange={handleChange}
          required
        >
          <option value="">Choose a space</option>
          <option value="1">Room A (4 seats)</option>
          <option value="2">Room B (8 seats)</option>
          <option value="3">Room C (12 seats)</option>
        </select>

        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <label htmlFor="startTime">Start time</label>
        <input
          id="startTime"
          type="time"
          name="startTime"
          value={form.startTime}
          onChange={handleChange}
          required
        />

        <label htmlFor="endTime">End time</label>
        <input
          id="endTime"
          type="time"
          name="endTime"
          value={form.endTime}
          onChange={handleChange}
          required
        />

        <button type="submit">
          Request Booking
        </button>
      </form>
    </div>
  )
}

export default SpaceBookingPage
