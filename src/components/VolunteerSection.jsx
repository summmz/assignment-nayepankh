import React, { useState } from 'react';
import { VOLUNTEER_INTERESTS, AVAILABILITY_OPTIONS, VOLUNTEER_BENEFITS } from '../data/constants';
import { SectionHeader } from './Shared';

/* ── Validation rules ───────────────────────────── */
const RULES = {
  fname:        v => v.length > 0        || 'Please enter your first name.',
  lname:        v => v.length > 0        || 'Please enter your last name.',
  email:        v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email.',
  phone:        v => v.replace(/\D/g, '').length >= 10     || 'Please enter a 10-digit phone number.',
  city:         v => v.length > 0        || 'Please enter your city.',
  availability: v => v.length > 0        || 'Please select your availability.',
  interest:     v => v.length > 0        || 'Please select an area of interest.',
};

const INITIAL_FORM = {
  fname: '', lname: '', email: '',
  phone: '', city: '', availability: '',
  interest: '', bio: '',
};

/* ── FormGroup ───────────────────────────────────── */
function FormGroup({ label, error, optional, children }) {
  return (
    <div style={{ marginBottom: '1.1rem' }}>
      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, marginBottom: 5 }}>
        {label}
        {optional && (
          <span style={{ color: '#888', fontWeight: 400, marginLeft: 4 }}>(optional)</span>
        )}
      </label>
      {children}
      {error && (
        <div style={{
          fontSize: '0.78rem', color: '#e53e3e',
          marginTop: 4, animation: 'fadein 0.2s ease',
        }}>
          {error}
        </div>
      )}
    </div>
  );
}

/* ── Main component ──────────────────────────────── */
export default function VolunteerSection({ t }) {
  const [form, setForm]         = useState(INITIAL_FORM);
  const [errors, setErrors]     = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);
  const [localToast, setLocalToast] = useState({ msg: '', visible: false });

  /* show a local toast (separate from global — avoids prop drilling) */
  const showLocal = msg => {
    setLocalToast({ msg, visible: true });
    setTimeout(() => setLocalToast(s => ({ ...s, visible: false })), 3000);
  };

  const validateOne = (field, val) => {
    const result = RULES[field]?.(val.trim() ?? val);
    setErrors(e => ({ ...e, [field]: result === true ? '' : result }));
    return result === true;
  };

  const handleChange = (field, val) => {
    setForm(f => ({ ...f, [field]: val }));
    if (errors[field]) validateOne(field, val);
  };

  const handleSubmit = () => {
    let valid = true;
    const newErrors = {};
    Object.keys(RULES).forEach(f => {
      const result = RULES[f]((form[f] ?? '').trim());
      if (result !== true) { newErrors[f] = result; valid = false; }
    });
    setErrors(newErrors);
    if (!valid) { showLocal('Please fill in all required fields correctly.'); return; }

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      showLocal('🎉 Registration submitted successfully!');
    }, 1500);
  };

  /* Shared input style */
  const inputStyle = (field) => ({
    width: '100%',
    border: `1.5px solid ${errors[field] ? '#e53e3e' : t.border}`,
    borderRadius: 8, padding: '10px 14px',
    fontSize: '0.9rem', fontFamily: 'Inter, sans-serif',
    color: t.text, background: t.white,
    outline: 'none', transition: 'border-color 0.2s',
    appearance: 'none', WebkitAppearance: 'none',
  });

  return (
    <section id="volunteer" style={{ padding: '5rem 2rem', background: t.white }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <SectionHeader
          tag="Join us"
          title="Become a volunteer"
          sub="No experience required. Just the will to make a difference."
          t={t}
        />

        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}
          className="np-volunteer-grid"
        >
          {/* ── Form card ── */}
          <div className="np-volunteer-card" style={{
            background: t.surface, border: `1px solid ${t.border}`,
            borderRadius: 12, padding: '2rem',
          }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1.5rem', color: t.text }}>
              Volunteer Registration
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="np-form-row">
              <FormGroup label="First name *" error={errors.fname}>
                <input
                  value={form.fname} placeholder="Aryan"
                  style={inputStyle('fname')}
                  onChange={e => handleChange('fname', e.target.value)}
                  onBlur={() => validateOne('fname', form.fname)}
                  onFocus={e => { e.target.style.borderColor = '#1D6F42'; }}
                />
              </FormGroup>
              <FormGroup label="Last name *" error={errors.lname}>
                <input
                  value={form.lname} placeholder="Sharma"
                  style={inputStyle('lname')}
                  onChange={e => handleChange('lname', e.target.value)}
                  onBlur={() => validateOne('lname', form.lname)}
                  onFocus={e => { e.target.style.borderColor = '#1D6F42'; }}
                />
              </FormGroup>
            </div>

            <FormGroup label="Email address *" error={errors.email}>
              <input
                type="email" value={form.email} placeholder="you@example.com"
                style={inputStyle('email')}
                onChange={e => handleChange('email', e.target.value)}
                onBlur={() => validateOne('email', form.email)}
                onFocus={e => { e.target.style.borderColor = '#1D6F42'; }}
              />
            </FormGroup>

            <FormGroup label="Phone number *" error={errors.phone}>
              <input
                type="tel" value={form.phone} placeholder="+91 98765 43210"
                style={inputStyle('phone')}
                onChange={e => handleChange('phone', e.target.value)}
                onBlur={() => validateOne('phone', form.phone)}
                onFocus={e => { e.target.style.borderColor = '#1D6F42'; }}
              />
            </FormGroup>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="np-form-row">
              <FormGroup label="City *" error={errors.city}>
                <input
                  value={form.city} placeholder="Kanpur"
                  style={inputStyle('city')}
                  onChange={e => handleChange('city', e.target.value)}
                  onBlur={() => validateOne('city', form.city)}
                  onFocus={e => { e.target.style.borderColor = '#1D6F42'; }}
                />
              </FormGroup>
              <FormGroup label="Availability *" error={errors.availability}>
                <select
                  value={form.availability}
                  style={inputStyle('availability')}
                  onChange={e => handleChange('availability', e.target.value)}
                  onBlur={() => validateOne('availability', form.availability)}
                  onFocus={e => { e.target.style.borderColor = '#1D6F42'; }}
                >
                  <option value="">Select</option>
                  {AVAILABILITY_OPTIONS.map(o => <option key={o}>{o}</option>)}
                </select>
              </FormGroup>
            </div>

            <FormGroup label="Area of interest *" error={errors.interest}>
              <select
                value={form.interest}
                style={inputStyle('interest')}
                onChange={e => handleChange('interest', e.target.value)}
                onBlur={() => validateOne('interest', form.interest)}
                onFocus={e => { e.target.style.borderColor = '#1D6F42'; }}
              >
                <option value="">Select an area</option>
                {VOLUNTEER_INTERESTS.map(o => <option key={o}>{o}</option>)}
              </select>
            </FormGroup>

            <FormGroup label="Tell us about yourself" optional>
              <textarea
                value={form.bio}
                placeholder="Your background, skills, motivation to volunteer..."
                rows={3}
                style={{
                  ...inputStyle('bio'),
                  resize: 'vertical',
                }}
                onChange={e => handleChange('bio', e.target.value)}
                onFocus={e => { e.target.style.borderColor = '#1D6F42'; }}
                onBlur={e => { e.target.style.borderColor = t.border; }}
              />
            </FormGroup>

            {/* Submit */}
            {!submitted ? (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                style={{
                  width: '100%', background: '#1D6F42', color: 'white',
                  border: 'none', padding: 13, borderRadius: 8,
                  fontSize: '1rem', fontWeight: 600,
                  cursor: submitting ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s', fontFamily: 'Inter, sans-serif',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  opacity: submitting ? 0.85 : 1,
                }}
                onMouseEnter={e => { if (!submitting) e.currentTarget.style.background = '#2d8a55'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#1D6F42'; }}
              >
                {submitting ? (
                  <>
                    <span style={{
                      width: 16, height: 16,
                      border: '2px solid rgba(255,255,255,0.4)',
                      borderTopColor: 'white', borderRadius: '50%',
                      animation: 'spin 0.7s linear infinite',
                      display: 'inline-block',
                    }} />
                    Submitting...
                  </>
                ) : 'Submit Registration'}
              </button>
            ) : (
              <div style={{
                background: t.greenLight,
                border: '1px solid rgba(29,111,66,0.3)',
                borderRadius: 8, padding: '1rem',
                color: '#1D6F42', fontWeight: 500,
                textAlign: 'center', animation: 'fadein 0.3s ease',
              }}>
                🎉 Thank you for registering! Our team will reach out within 2–3 business days.
              </div>
            )}
          </div>

          {/* ── Info panel ── */}
          <div>
            <h3 style={{
              fontFamily: "'Instrument Serif', serif",
              fontSize: '1.6rem', marginBottom: '1rem', color: t.text,
            }}>
              Why volunteer with NayePankh?
            </h3>
            <p style={{ fontSize: '0.95rem', color: t.textMuted, marginBottom: '1.5rem' }}>
              Join one of India's biggest student-led NGOs. Gain real experience, build your
              portfolio, and make a genuine difference in underprivileged communities.
            </p>

            <ul style={{ listStyle: 'none' }}>
              {VOLUNTEER_BENEFITS.map(b => (
                <li key={b} style={{
                  display: 'flex', alignItems: 'flex-start', gap: 10,
                  fontSize: '0.9rem', padding: '0.55rem 0',
                  borderBottom: `1px solid ${t.border}`,
                  color: t.textMuted,
                }}>
                  <span style={{ color: '#1D6F42', fontWeight: 700, flexShrink: 0 }}>✓</span>
                  {b}
                </li>
              ))}
            </ul>

            <div style={{
              marginTop: '1.75rem', background: t.surface,
              border: `1px solid ${t.border}`,
              borderRadius: 8, padding: '1rem 1.25rem',
            }}>
              <p style={{ fontSize: '0.82rem', color: t.textMuted, marginBottom: 5 }}>
                Have questions? Reach out directly:
              </p>
              <a
                href="mailto:contact@nayepankh.com"
                style={{ color: '#1D6F42', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', display: 'block' }}
              >
                📧 contact@nayepankh.com
              </a>
              <a
                href="tel:+918318500748"
                style={{ color: '#1D6F42', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', display: 'block', marginTop: 4 }}
              >
                📞 +91-8318500748
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Local toast */}
      {localToast.visible && (
        <div className="np-toast" style={{
          position: 'fixed', bottom: '1.5rem', left: '50%',
          transform: 'translateX(-50%)',
          background: t.text, color: t.white,
          padding: '10px 22px', borderRadius: 999,
          fontSize: '0.875rem', fontWeight: 500,
          zIndex: 999, animation: 'toast-in 0.3s ease',
          whiteSpace: 'nowrap',
        }}>
          {localToast.msg}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) { 
          .np-volunteer-grid { grid-template-columns: 1fr !important; gap: 3rem !important; } 
        }
        @media (max-width: 640px) { 
          .np-form-row { grid-template-columns: 1fr !important; }
          .np-volunteer-card { padding: 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
