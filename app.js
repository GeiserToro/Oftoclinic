const { useState } = React;

// Componente principal de la aplicación
function OftoclinicApp() {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [formData, setFormData] = useState({
    specialty: null,
    doctor: null,
    date: null,
    time: null,
    patientName: '',
    patientEmail: '',
    patientPhone: '',
    reason: ''
  });
  const [bookings, setBookings] = useState([
    { id: 1, date: '2024-12-20', time: '10:00', patient: 'Juan García', doctor: 'Dr. Carlos Rojas', specialty: 'Oftalmología General', email: 'juan@example.com', phone: '+56 9 1234 5678' },
    { id: 2, date: '2024-12-20', time: '14:30', patient: 'María López', doctor: 'Dra. Ana Silva', specialty: 'Oftalmología General', email: 'maria@example.com', phone: '+56 9 2345 6789' }
  ]);
  const [adminView, setAdminView] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const specialties = [
    { id: 1, name: 'Oftalmología General', icon: '👁️', color: 'blue' },
    { id: 2, name: 'Retina y Vítreo', icon: '🔬', color: 'teal' },
    { id: 3, name: 'Glaucoma', icon: '⚙️', color: 'cyan' }
  ];

  const doctors = {
    1: [
      { id: 'dr1', name: 'Dr. Carlos Rojas', experience: '15 años de experiencia' },
      { id: 'dr2', name: 'Dra. Ana Silva', experience: '12 años de experiencia' }
    ],
    2: [
      { id: 'dr3', name: 'Dr. Miguel Torres', experience: '18 años de experiencia' }
    ],
    3: [
      { id: 'dr4', name: 'Dra. Patricia Díaz', experience: '14 años de experiencia' }
    ]
  };

  const timeSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '14:00', '14:30', '15:00', '15:30',
    '16:00', '16:30', '17:00'
  ];

  const handleSelectSpecialty = (specialty) => {
    setFormData({ ...formData, specialty });
    setCurrentStep('doctor');
  };

  const handleSelectDoctor = (doctor) => {
    setFormData({ ...formData, doctor });
    setCurrentStep('date');
  };

  const handleSelectDate = (date) => {
    setFormData({ ...formData, date });
    setCurrentStep('time');
  };

  const handleSelectTime = (time) => {
    setFormData({ ...formData, time });
    setCurrentStep('info');
  };

  const handleSubmitBooking = () => {
    const newBooking = {
      id: Math.max(...bookings.map(b => b.id), 0) + 1,
      date: formData.date,
      time: formData.time,
      patient: formData.patientName,
      doctor: formData.doctor?.name,
      email: formData.patientEmail,
      phone: formData.patientPhone,
      reason: formData.reason,
      specialty: formData.specialty?.name
    };
    setBookings([...bookings, newBooking]);
    setConfirmedBooking(newBooking);
    setCurrentStep('success');
  };

  const getDatesForNextDays = (days = 14) => {
    const dates = [];
    for (let i = 1; i <= days; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      if (d.getDay() !== 0 && d.getDay() !== 6) {
        dates.push(d);
      }
    }
    return dates;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  const formatDateDisplay = (date) => {
    return date.toLocaleDateString('es-CL', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  // Welcome Screen
  if (currentStep === 'welcome') {
    return (
      <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', minHeight: '100vh' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem' }}>
          {/* Navbar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
            <div style={{ fontSize: '28px', fontWeight: '700', color: '#0369a1', letterSpacing: '-0.5px' }}>
              OFTO<span style={{ color: '#22c55e' }}>CLINIC</span>
            </div>
            <button
              onClick={() => setAdminView(!adminView)}
              style={{
                padding: '10px 20px',
                background: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '500',
                color: '#0369a1',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#f1f5f9';
                e.target.style.borderColor = '#0369a1';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#ffffff';
                e.target.style.borderColor = '#cbd5e1';
              }}
            >
              {adminView ? '← Volver a Reserva' : '⚙️ Administración'}
            </button>
          </div>

          {adminView ? (
            // Admin Dashboard
            <div>
              <h1 style={{ fontSize: '36px', fontWeight: '800', marginBottom: '2rem', color: '#0f172a' }}>
                📊 Dashboard Administrativo
              </h1>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
                {bookings.length > 0 ? bookings.map((booking) => (
                  <div
                    key={booking.id}
                    style={{
                      background: 'white',
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      padding: '1.5rem',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                      transition: 'all 0.3s'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(3, 105, 161, 0.12)';
                      e.currentTarget.style.borderColor = '#0369a1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.25rem' }}>
                      <div>
                        <p style={{ fontSize: '12px', color: '#94a3b8', margin: '0 0 4px', fontWeight: '500' }}>PACIENTE</p>
                        <p style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{booking.patient}</p>
                      </div>
                      <button
                        onClick={() => setBookings(bookings.filter(b => b.id !== booking.id))}
                        style={{
                          background: '#fecaca',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '8px 10px',
                          cursor: 'pointer',
                          color: '#dc2626',
                          fontSize: '12px',
                          fontWeight: '600',
                          transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.background = '#fca5a5';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.background = '#fecaca';
                        }}
                      >
                        ✕ Cancelar
                      </button>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '13px', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
                      <div>
                        <p style={{ color: '#94a3b8', margin: '0 0 6px', fontSize: '12px', fontWeight: '500' }}>MÉDICO</p>
                        <p style={{ fontWeight: '600', color: '#0369a1', margin: 0 }}>{booking.doctor}</p>
                      </div>
                      <div>
                        <p style={{ color: '#94a3b8', margin: '0 0 6px', fontSize: '12px', fontWeight: '500' }}>ESPECIALIDAD</p>
                        <p style={{ fontWeight: '600', color: '#0f172a', margin: 0 }}>{booking.specialty}</p>
                      </div>
                      <div>
                        <p style={{ color: '#94a3b8', margin: '0 0 6px', fontSize: '12px', fontWeight: '500' }}>FECHA</p>
                        <p style={{ fontWeight: '600', color: '#0f172a', margin: 0 }}>{booking.date}</p>
                      </div>
                      <div>
                        <p style={{ color: '#94a3b8', margin: '0 0 6px', fontSize: '12px', fontWeight: '500' }}>HORA</p>
                        <p style={{ fontWeight: '600', color: '#0f172a', margin: 0 }}>{booking.time}</p>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
                    <p style={{ fontSize: '14px' }}>No hay citas agendadas aún</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            // Patient Welcome Screen
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
              <div>
                <h1 style={{ fontSize: '52px', fontWeight: '900', lineHeight: '1.15', marginBottom: '1.5rem', color: '#0f172a' }}>
                  Cuida tu visión con <span style={{ color: '#0369a1' }}>Oftoclinic</span>
                </h1>
                <p style={{ fontSize: '18px', color: '#475569', lineHeight: '1.8', marginBottom: '2rem' }}>
                  Agenda tu cita oftalmológica en línea de forma rápida y sencilla. Especialistas disponibles en oftalmología general, retina y glaucoma.
                </p>
                <button
                  onClick={() => setCurrentStep('specialty')}
                  style={{
                    padding: '14px 32px',
                    background: 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(3, 105, 161, 0.35)',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.boxShadow = '0 8px 24px rgba(3, 105, 161, 0.45)';
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.boxShadow = '0 4px 14px rgba(3, 105, 161, 0.35)';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  🗓️ Agendar cita ahora
                </button>
              </div>
              <div style={{ position: 'relative' }}>
                <div
                  style={{
                    background: 'white',
                    borderRadius: '20px',
                    padding: '3rem',
                    boxShadow: '0 12px 48px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(3, 105, 161, 0.1)'
                  }}
                >
                  <div style={{ fontSize: '140px', lineHeight: '1', textAlign: 'center', marginBottom: '1.5rem' }}>
                    👁️
                  </div>
                  <h3 style={{ fontSize: '22px', fontWeight: '800', textAlign: 'center', marginBottom: '1.25rem', color: '#0f172a' }}>
                    Exámenes oftalmológicos de calidad premium
                  </h3>
                  <p style={{ fontSize: '15px', color: '#64748b', textAlign: 'center', lineHeight: '1.8' }}>
                    Nuestro equipo de especialistas está disponible para ofrecerte el mejor diagnóstico y tratamiento para la salud de tus ojos.
                  </p>
                  <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f0f9ff', borderRadius: '12px', borderLeft: '4px solid #0369a1' }}>
                    <p style={{ fontSize: '13px', color: '#0369a1', fontWeight: '600', margin: 0 }}>
                      ✓ Médicos certificados
                    </p>
                    <p style={{ fontSize: '13px', color: '#0369a1', fontWeight: '600', margin: '0.5rem 0 0' }}>
                      ✓ Citas en línea disponibles
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Specialty Selection
  if (currentStep === 'specialty') {
    return (
      <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <button
            onClick={() => {
              setCurrentStep('welcome');
              setFormData({ specialty: null, doctor: null, date: null, time: null, patientName: '', patientEmail: '', patientPhone: '', reason: '' });
            }}
            style={{
              background: 'white',
              border: '1px solid #cbd5e1',
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '2rem',
              fontSize: '14px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#f1f5f9';
              e.target.style.borderColor = '#0369a1';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'white';
              e.target.style.borderColor = '#cbd5e1';
            }}
          >
            ← Volver
          </button>

          <div style={{ background: 'white', borderRadius: '20px', padding: '3.5rem', boxShadow: '0 12px 48px rgba(0,0,0,0.1)' }}>
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '0.5rem', color: '#0f172a' }}>
                Selecciona una especialidad
              </h2>
              <p style={{ fontSize: '16px', color: '#64748b' }}>
                ¿Cuál es el motivo de tu consulta?
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              {specialties.map((spec) => (
                <button
                  key={spec.id}
                  onClick={() => handleSelectSpecialty(spec)}
                  style={{
                    background: 'white',
                    border: '2px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '2.5rem 2rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.3s',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#0369a1';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(3, 105, 161, 0.15)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.04)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div style={{ fontSize: '60px', marginBottom: '1.5rem' }}>{spec.icon}</div>
                  <h3 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '0.75rem', color: '#0f172a' }}>
                    {spec.name}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0 }}>
                    Consulta especializada en {spec.name.toLowerCase()}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Doctor Selection
  if (currentStep === 'doctor') {
    return (
      <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <button
            onClick={() => setCurrentStep('specialty')}
            style={{
              background: 'white',
              border: '1px solid #cbd5e1',
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '2rem',
              fontSize: '14px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#f1f5f9';
              e.target.style.borderColor = '#0369a1';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'white';
              e.target.style.borderColor = '#cbd5e1';
            }}
          >
            ← Volver
          </button>

          <div style={{ background: 'white', borderRadius: '20px', padding: '3.5rem', boxShadow: '0 12px 48px rgba(0,0,0,0.1)' }}>
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '0.5rem', color: '#0f172a' }}>
                Selecciona un médico
              </h2>
              <p style={{ fontSize: '16px', color: '#64748b' }}>
                Especialidad: <span style={{ fontWeight: '700', color: '#0369a1' }}>{formData.specialty?.name}</span>
              </p>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
              {doctors[formData.specialty?.id]?.map((doctor) => (
                <button
                  key={doctor.id}
                  onClick={() => handleSelectDoctor(doctor)}
                  style={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    padding: '1.75rem',
                    cursor: 'pointer',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    transition: 'all 0.3s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#0369a1';
                    e.currentTarget.style.backgroundColor = '#f0f9ff';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(3, 105, 161, 0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#e2e8f0';
                    e.currentTarget.style.backgroundColor = 'white';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '28px',
                    flexShrink: 0
                  }}>
                    👨‍⚕️
                  </div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '17px', fontWeight: '700', marginBottom: '0.35rem', color: '#0f172a' }}>
                      {doctor.name}
                    </h3>
                    <p style={{ fontSize: '14px', color: '#94a3b8', margin: 0 }}>
                      {doctor.experience}
                    </p>
                  </div>
                  <div style={{ fontSize: '20px' }}>→</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Date Selection
  if (currentStep === 'date') {
    const nextDates = getDatesForNextDays();
    return (
      <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <button
            onClick={() => setCurrentStep('doctor')}
            style={{
              background: 'white',
              border: '1px solid #cbd5e1',
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '2rem',
              fontSize: '14px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#f1f5f9';
              e.target.style.borderColor = '#0369a1';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'white';
              e.target.style.borderColor = '#cbd5e1';
            }}
          >
            ← Volver
          </button>

          <div style={{ background: 'white', borderRadius: '20px', padding: '3.5rem', boxShadow: '0 12px 48px rgba(0,0,0,0.1)' }}>
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '0.5rem', color: '#0f172a' }}>
                Selecciona una fecha
              </h2>
              <p style={{ fontSize: '16px', color: '#64748b' }}>
                Médico: <span style={{ fontWeight: '700', color: '#0369a1' }}>{formData.doctor?.name}</span>
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '0.75rem' }}>
              {nextDates.map((date, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectDate(formatDate(date))}
                  style={{
                    background: formData.date === formatDate(date) ? '#0369a1' : '#f8fafc',
                    color: formData.date === formatDate(date) ? 'white' : '#1f2937',
                    border: formData.date === formatDate(date) ? '2px solid #0369a1' : '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '1.25rem 1rem',
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.2s',
                    fontWeight: '500'
                  }}
                  onMouseEnter={(e) => {
                    if (formData.date !== formatDate(date)) {
                      e.target.style.borderColor = '#0369a1';
                      e.target.style.backgroundColor = '#f0f9ff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (formData.date !== formatDate(date)) {
                      e.target.style.borderColor = '#e2e8f0';
                      e.target.style.backgroundColor = '#f8fafc';
                    }
                  }}
                >
                  <p style={{ fontSize: '13px', fontWeight: '700', margin: '0 0 0.25rem' }}>
                    {formatDateDisplay(date)}
                  </p>
                  <p style={{ fontSize: '11px', opacity: 0.8, margin: 0, fontWeight: '500' }}>
                    {formatDate(date)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Time Selection
  if (currentStep === 'time') {
    return (
      <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <button
            onClick={() => setCurrentStep('date')}
            style={{
              background: 'white',
              border: '1px solid #cbd5e1',
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '2rem',
              fontSize: '14px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#f1f5f9';
              e.target.style.borderColor = '#0369a1';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'white';
              e.target.style.borderColor = '#cbd5e1';
            }}
          >
            ← Volver
          </button>

          <div style={{ background: 'white', borderRadius: '20px', padding: '3.5rem', boxShadow: '0 12px 48px rgba(0,0,0,0.1)' }}>
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '0.5rem', color: '#0f172a' }}>
                Selecciona una hora
              </h2>
              <p style={{ fontSize: '16px', color: '#64748b' }}>
                Fecha: <span style={{ fontWeight: '700', color: '#0369a1' }}>{formData.date}</span>
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0.75rem' }}>
              {timeSlots.map((time, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectTime(time)}
                  style={{
                    background: formData.time === time ? '#0369a1' : '#f8fafc',
                    color: formData.time === time ? 'white' : '#1f2937',
                    border: formData.time === time ? '2px solid #0369a1' : '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '0.9rem 0.75rem',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (formData.time !== time) {
                      e.target.style.borderColor = '#0369a1';
                      e.target.style.backgroundColor = '#f0f9ff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (formData.time !== time) {
                      e.target.style.borderColor = '#e2e8f0';
                      e.target.style.backgroundColor = '#f8fafc';
                    }
                  }}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Patient Info
  if (currentStep === 'info') {
    return (
      <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', minHeight: '100vh', padding: '2rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <button
            onClick={() => setCurrentStep('time')}
            style={{
              background: 'white',
              border: '1px solid #cbd5e1',
              padding: '10px 16px',
              borderRadius: '8px',
              cursor: 'pointer',
              marginBottom: '2rem',
              fontSize: '14px',
              fontWeight: '500',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.target.style.background = '#f1f5f9';
              e.target.style.borderColor = '#0369a1';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'white';
              e.target.style.borderColor = '#cbd5e1';
            }}
          >
            ← Volver
          </button>

          <div style={{ background: 'white', borderRadius: '20px', padding: '3.5rem', boxShadow: '0 12px 48px rgba(0,0,0,0.1)' }}>
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '0.5rem', color: '#0f172a' }}>
                Información del paciente
              </h2>
              <p style={{ fontSize: '16px', color: '#64748b' }}>
                Completa tus datos para confirmar la cita
              </p>
            </div>

            <div style={{ display: 'grid', gap: '1.75rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '0.75rem', color: '#0f172a' }}>
                  Nombre completo
                </label>
                <input
                  type="text"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  placeholder="Juan García"
                  style={{
                    width: '100%',
                    padding: '0.9rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#0369a1';
                    e.target.style.boxShadow = '0 0 0 3px rgba(3, 105, 161, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '0.75rem', color: '#0f172a' }}>
                  Correo electrónico
                </label>
                <input
                  type="email"
                  value={formData.patientEmail}
                  onChange={(e) => setFormData({ ...formData, patientEmail: e.target.value })}
                  placeholder="juan@example.com"
                  style={{
                    width: '100%',
                    padding: '0.9rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#0369a1';
                    e.target.style.boxShadow = '0 0 0 3px rgba(3, 105, 161, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '0.75rem', color: '#0f172a' }}>
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={formData.patientPhone}
                  onChange={(e) => setFormData({ ...formData, patientPhone: e.target.value })}
                  placeholder="+56 9 1234 5678"
                  style={{
                    width: '100%',
                    padding: '0.9rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#0369a1';
                    e.target.style.boxShadow = '0 0 0 3px rgba(3, 105, 161, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', marginBottom: '0.75rem', color: '#0f172a' }}>
                  Motivo de consulta
                </label>
                <textarea
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="Describe brevemente el motivo de tu consulta..."
                  style={{
                    width: '100%',
                    padding: '0.9rem',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    fontSize: '14px',
                    boxSizing: 'border-box',
                    minHeight: '110px',
                    fontFamily: 'inherit',
                    transition: 'all 0.2s'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#0369a1';
                    e.target.style.boxShadow = '0 0 0 3px rgba(3, 105, 161, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e2e8f0';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <button
                onClick={handleSubmitBooking}
                disabled={!formData.patientName || !formData.patientEmail || !formData.patientPhone}
                style={{
                  padding: '0.95rem 2rem',
                  background: formData.patientName && formData.patientEmail && formData.patientPhone 
                    ? 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)'
                    : '#cbd5e1',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '700',
                  cursor: formData.patientName && formData.patientEmail && formData.patientPhone ? 'pointer' : 'not-allowed',
                  marginTop: '1rem',
                  transition: 'all 0.3s',
                  boxShadow: formData.patientName && formData.patientEmail && formData.patientPhone 
                    ? '0 4px 12px rgba(3, 105, 161, 0.3)' 
                    : 'none'
                }}
                onMouseEnter={(e) => {
                  if (formData.patientName && formData.patientEmail && formData.patientPhone) {
                    e.target.style.boxShadow = '0 8px 24px rgba(3, 105, 161, 0.45)';
                    e.target.style.transform = 'translateY(-2px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (formData.patientName && formData.patientEmail && formData.patientPhone) {
                    e.target.style.boxShadow = '0 4px 12px rgba(3, 105, 161, 0.3)';
                    e.target.style.transform = 'translateY(0)';
                  }
                }}
              >
                ✓ Confirmar cita
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Success Screen
  if (currentStep === 'success') {
    return (
      <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{ background: 'white', borderRadius: '20px', padding: '3.5rem', maxWidth: '520px', textAlign: 'center', boxShadow: '0 12px 48px rgba(0,0,0,0.1)', border: '1px solid rgba(3, 105, 161, 0.1)' }}>
          <div style={{ fontSize: '80px', marginBottom: '2rem', display: 'flex', justifyContent: 'center', animation: 'scaleIn 0.6s ease-out' }}>
            ✅
          </div>
          <h2 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '0.75rem', color: '#0f172a' }}>
            ¡Cita confirmada!
          </h2>
          <p style={{ fontSize: '16px', color: '#64748b', marginBottom: '2.5rem' }}>
            Tu cita ha sido registrada exitosamente
          </p>

          {confirmedBooking && (
            <div style={{ background: '#f0f9ff', borderRadius: '12px', padding: '2rem', marginBottom: '2.5rem', textAlign: 'left', border: '1px solid rgba(3, 105, 161, 0.2)' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '12px', color: '#0369a1', margin: '0 0 0.5rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Paciente</p>
                <p style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{confirmedBooking.patient}</p>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '12px', color: '#0369a1', margin: '0 0 0.5rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Médico</p>
                <p style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{confirmedBooking.doctor}</p>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '12px', color: '#0369a1', margin: '0 0 0.5rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Fecha y hora</p>
                <p style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: 0 }}>📅 {confirmedBooking.date} a las {confirmedBooking.time}</p>
              </div>
              <div>
                <p style={{ fontSize: '12px', color: '#0369a1', margin: '0 0 0.5rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Correo de confirmación</p>
                <p style={{ fontSize: '16px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{confirmedBooking.email}</p>
              </div>
            </div>
          )}

          <p style={{ fontSize: '15px', color: '#64748b', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Se ha enviado un correo de confirmación. Te recomendamos llegar con 10 minutos de anticipación.
          </p>

          <button
            onClick={() => {
              setCurrentStep('welcome');
              setFormData({ specialty: null, doctor: null, date: null, time: null, patientName: '', patientEmail: '', patientPhone: '', reason: '' });
              setConfirmedBooking(null);
            }}
            style={{
              padding: '0.95rem 2rem',
              background: 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(3, 105, 161, 0.3)',
              transition: 'all 0.3s'
            }}
            onMouseEnter={(e) => {
              e.target.style.boxShadow = '0 8px 24px rgba(3, 105, 161, 0.45)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.boxShadow = '0 4px 12px rgba(3, 105, 161, 0.3)';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            + Agendar otra cita
          </button>
        </div>
      </div>
    );
  }
}

// Renderizar la aplicación
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<OftoclinicApp />);
