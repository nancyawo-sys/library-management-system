import { useState } from "react";

const SPACES = [
  { id: "1", name: "Room A (4 seats)" },
  { id: "2", name: "Room B (8 seats)" },
  { id: "3", name: "Quiet Study Pod (1 seat)" },
];

export default function SpaceBookingPage() {
  const [form, setForm] = useState({ spaceId: "", date: "", startTime: "", endTime: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.endTime <= form.startTime) {
      setMessage("End time must be after start time.");
      return;
    }
    setMessage("Booking request ready. It will be sent to the API next week.");
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto flex max-w-sm flex-col gap-3 p-6">
      <h1 className="text-2xl font-bold">Book a study space</h1>
      <select name="spaceId" value={form.spaceId} onChange={handleChange} required className="rounded border p-2">
        <option value="">Select a study space</option>
        {SPACES.map((s) => (
          <option key={s.id} value={s.id}>{s.name}</option>
        ))}
      </select>
      <input type="date" name="date" value={form.date} onChange={handleChange} required className="rounded border p-2" />
      <input type="time" name="startTime" value={form.startTime} onChange={handleChange} required className="rounded border p-2" />
      <input type="time" name="endTime" value={form.endTime} onChange={handleChange} required className="rounded border p-2" />
      <button type="submit" className="rounded bg-emerald-700 p-2 text-white">Request booking</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}