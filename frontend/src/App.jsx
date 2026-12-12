import { useState, useEffect } from 'react'
import axios from 'axios'
import { supabase } from './supabaseClient'
import { Plane, Sparkles, RefreshCw, Save, Trash2, LogOut, MapPin, DollarSign, Users } from 'lucide-react'
import './App.css'

const API_BASE = 'https://ai-travel-planner-7ehi' + '.onrender.com'
const INTEREST_OPTIONS = ['Food', 'Sightseeing', 'Culture', 'Adventure', 'Nature', 'Shopping', 'Relaxation', 'Nightlife']

export default function App() {
  const [session, setSession] = useState(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [authMsg, setAuthMsg] = useState('')

  const [destination, setDestination] = useState('Goa')
  const [days, setDays] = useState(3)
  const [budget, setBudget] = useState('Moderate')
  const [travelStyle, setTravelStyle] = useState('Solo')
  const [groupSize, setGroupSize] = useState(1)
  const [interests, setInterests] = useState(['Food', 'Sightseeing'])

  const [itinerary, setItinerary] = useState(null)
  const [loading, setLoading] = useState(false)
  const [regenDayLoading, setRegenDayLoading] = useState(null)
  const [savedTrips, setSavedTrips] = useState([])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      if (session) fetchSavedTrips(session.user.id)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      if (session) fetchSavedTrips(session.user.id)
    })

    return () => subscription.unsubscribe()
  }, [])

  const handleAuth = async (e) => {
    e.preventDefault()
    setAuthMsg('')
    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password })
      setAuthMsg(error ? error.message : 'Account created! You can now sign in.')
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setAuthMsg(error.message)
    }
  }

  const fetchSavedTrips = async (userId) => {
    const { data } = await supabase
      .from('itineraries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    if (data) setSavedTrips(data)
  }

  const toggleInterest = (item) => {
    setInterests((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    )
  }

  const generateTrip = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await axios.post(`${API_BASE}/generate-itinerary`, {
        destination,
        days: Number(days),
        budget,
        travel_style: travelStyle,
        group_size: Number(groupSize),
        interests: interests.length ? interests : ['Sightseeing']
      })
      setItinerary(res.data)
    } catch (err) {
      alert('Failed to generate itinerary. Make sure your FastAPI backend is running!')
    }
    setLoading(false)
  }

  const regenerateSingleDay = async (dayNumber) => {
    const feedback = prompt(`Any specific request for Day ${dayNumber}?`, 'Give me fresh activities')
    if (feedback === null) return
    setRegenDayLoading(dayNumber)
    try {
      const res = await axios.post(`${API_BASE}/regenerate-day`, {
        destination,
        day_number: dayNumber,
        budget,
        travel_style: travelStyle,
        interests,
        feedback
      })
      setItinerary((prev) => ({
        ...prev,
        days: prev.days.map((d) => (d.day === dayNumber ? res.data : d))
      }))
    } catch (err) {
      alert('Error regenerating day.')
    }
    setRegenDayLoading(null)
  }

  const saveTripToSupabase = async () => {
    if (!session || !itinerary) return
    const { error } = await supabase.from('itineraries').insert([
      {
        user_id: session.user.id,
        destination: itinerary.destination || destination,
        days: Number(days),
        budget,
        travel_style: travelStyle,
        group_size: Number(groupSize),
        interests,
        plan_json: itinerary
      }
    ])
    if (error) {
      alert('Error saving trip: ' + error.message)
    } else {
      alert('Trip saved to your dashboard!')
      fetchSavedTrips(session.user.id)
    }
  }

  const deleteTrip = async (id, e) => {
    e.stopPropagation()
    await supabase.from('itineraries').delete().eq('id', id)
    fetchSavedTrips(session.user.id)
  }

  if (!session) {
    return (
      <div>
        <nav className="navbar">
          <h1><Plane size={22} /> AI Travel Planner</h1>
        </nav>
        <div className="card auth-box">
          <h2>{isSignUp ? 'Create an Account' : 'Sign In to Dashboard'}</h2>
          <form onSubmit={handleAuth}>
            <div className="form-group">
              <label>Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div className="form-group">
              <label>Password (min 6 characters)</label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <button type="submit" className="btn btn-primary">{isSignUp ? 'Sign Up' : 'Sign In'}</button>
          </form>
          {authMsg && <p style={{ marginTop: '1rem', color: '#2563eb', fontSize: '0.9rem' }}>{authMsg}</p>}
          <p style={{ marginTop: '1rem', fontSize: '0.9rem', textAlign: 'center' }}>
            {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <span style={{ color: '#2563eb', cursor: 'pointer', fontWeight: 600 }} onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp ? 'Sign In' : 'Sign Up'}
            </span>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <nav className="navbar">
        <h1><Plane size={22} /> AI Travel Itinerary Planner</h1>
        <div className="nav-actions">
          <span style={{ fontSize: '0.9rem', opacity: 0.85 }}>{session.user.email}</span>
          <button className="btn btn-outline" style={{ color: 'white', borderColor: '#475569' }} onClick={() => supabase.auth.signOut()}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <div className="container">
        <div>
          <div className="card">
            <h2>Smart Trip Builder</h2>
            <form onSubmit={generateTrip}>
              <div className="form-group">
                <label>Destination</label>
                <input type="text" required value={destination} onChange={(e) => setDestination(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Number of Days (1–10)</label>
                <input type="number" min="1" max="10" required value={days} onChange={(e) => setDays(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Budget Tier</label>
                <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                  <option value="Budget">Budget-Friendly</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Luxury">Premium / Luxury</option>
                </select>
              </div>
              <div className="form-group">
                <label>Travel Style</label>
                <select value={travelStyle} onChange={(e) => setTravelStyle(e.target.value)}>
                  <option value="Solo">Solo Traveler</option>
                  <option value="Couple">Couple / Romantic</option>
                  <option value="Group">Small Group / Friends</option>
                  <option value="Family">Family</option>
                </select>
              </div>
              <div className="form-group">
                <label>Group Size</label>
                <input type="number" min="1" max="20" value={groupSize} onChange={(e) => setGroupSize(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Interests</label>
                <div className="interests-grid">
                  {INTEREST_OPTIONS.map((item) => (
                    <span key={item} className={`chip ${interests.includes(item) ? 'active' : ''}`} onClick={() => toggleInterest(item)}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                <Sparkles size={18} /> {loading ? 'Generating AI Plan...' : 'Generate Itinerary'}
              </button>
            </form>
          </div>

          <div className="card">
            <h2>Saved Trips ({savedTrips.length})</h2>
            {savedTrips.length === 0 ? (
              <p style={{ fontSize: '0.9rem', color: '#64748b' }}>No saved trips yet.</p>
            ) : (
              savedTrips.map((trip) => (
                <div key={trip.id} className="saved-item" onClick={() => setItinerary(trip.plan_json)}>
                  <div>
                    <strong>{trip.destination}</strong>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{trip.days} Days • {trip.travel_style}</div>
                  </div>
                  <button className="btn btn-danger" onClick={(e) => deleteTrip(trip.id, e)}>
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div>
          {!itinerary ? (
            <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <MapPin size={42} color="#2563eb" style={{ marginBottom: '1rem' }} />
              <h2>Ready to Plan Your Next Adventure?</h2>
              <p style={{ color: '#64748b', marginTop: '0.5rem' }}>
                Fill in your destination, budget, and preferences on the left to generate a personalized day-by-day AI itinerary.
              </p>
            </div>
          ) : (
            <div>
              <div className="summary-banner">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                  <div>
                    <h2 style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>{itinerary.destination} Itinerary</h2>
                    <p style={{ opacity: 0.9, fontSize: '0.95rem' }}>{itinerary.summary}</p>
                  </div>
                  <button className="btn btn-success" onClick={saveTripToSupabase}>
                    <Save size={16} /> Save Trip
                  </button>
                </div>

                <div className="summary-meta">
                  <span><DollarSign size={15} style={{ verticalAlign: 'middle' }} /> Est. Total: <strong>{itinerary.estimated_total_cost}</strong></span>
                  <span><Users size={15} style={{ verticalAlign: 'middle' }} /> Stay: <strong>{itinerary.accommodation_suggestion?.name}</strong> ({itinerary.accommodation_suggestion?.estimated_cost_per_night})</span>
                </div>
              </div>

              {itinerary.days?.map((day) => (
                <div key={day.day} className="card day-card">
                  <div className="day-header">
                    <div>
                      <h3 style={{ color: '#0f172a' }}>Day {day.day}: {day.theme}</h3>
                      <span style={{ fontSize: '0.85rem', color: '#64748b' }}>Est. Day Cost: {day.estimated_day_cost}</span>
                    </div>
                    <button className="btn btn-outline" disabled={regenDayLoading === day.day} onClick={() => regenerateSingleDay(day.day)}>
                      <RefreshCw size={14} /> {regenDayLoading === day.day ? 'Updating...' : 'Regenerate Day'}
                    </button>
                  </div>

                  <div className="slot">
                    <div className="slot-title">Morning — {day.morning?.activity}</div>
                    <p style={{ fontSize: '0.9rem' }}>{day.morning?.description}</p>
                    <span className="transport-tag">Transport: {day.morning?.transport}</span>
                  </div>

                  <div className="slot">
                    <div className="slot-title">Afternoon — {day.afternoon?.activity}</div>
                    <p style={{ fontSize: '0.9rem' }}>{day.afternoon?.description}</p>
                    <span className="transport-tag">Transport: {day.afternoon?.transport}</span>
                  </div>

                  <div className="slot">
                    <div className="slot-title">Evening — {day.evening?.activity}</div>
                    <p style={{ fontSize: '0.9rem' }}>{day.evening?.description}</p>
                    <span className="transport-tag">Transport: {day.evening?.transport}</span>
                  </div>

                  <div className="dining-grid">
                    {day.dining?.map((meal, idx) => (
                      <div key={idx} className="slot" style={{ marginBottom: 0, background: '#fefce8' }}>
                        <div className="slot-title" style={{ color: '#854d0e' }}>{meal.meal}: {meal.place}</div>
                        <p style={{ fontSize: '0.85rem' }}>Must try: {meal.specialty}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
