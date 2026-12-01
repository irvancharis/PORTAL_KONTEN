import React from 'react';
import { 
  Edit, 
  Mail, 
  User, 
  MapPin, 
  Sparkles, 
  Phone, 
  Globe, 
  Users, 
  LogOut,
  Calendar,
  CreditCard,
  Wallet,
  Copy,
  CheckCircle2,
  Compass
} from 'lucide-react';

export default function ProfilePage({
  currentUser,
  communities,
  handleOpenEditProfile,
  setShowPremiumModal,
  handleKickMember,
  handleApproveMember,
  handleRejectMember,
  handleToggleJoinCommunity,
  handleLogout,
  handleTabChange,
  slugify
}) {
  const [copiedAccount, setCopiedAccount] = React.useState(false);
  const isCurrentUserCommunity = currentUser?.isCommunity || currentUser?.role === 'panitia';

  return (
    <div className="profile-view-container animate-fade-in">
      {/* Profile Header Card */}
      <div className="profile-card-header glass-panel">
        {/* Avatar with Click-to-edit badge */}
        <div 
          onClick={handleOpenEditProfile}
          title="Klik untuk ubah foto atau edit profil"
          style={{ 
            position: 'relative',
            cursor: 'pointer',
            marginBottom: '16px',
            display: 'inline-block'
          }}
        >
          <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--primary)', color: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold', textTransform: 'uppercase', border: '4px solid var(--border-color)', overflow: 'hidden', boxShadow: '0 8px 24px rgba(0,0,0,0.3)' }}>
            {currentUser?.organizerAvatar ? (
              <img src={currentUser.organizerAvatar} alt="Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
            ) : (
              currentUser?.username?.charAt(0)
            )}
          </div>
          <div 
            style={{ 
              position: 'absolute', 
              bottom: '2px', 
              right: '2px', 
              background: 'var(--text-primary)', 
              color: 'var(--bg-main)', 
              borderRadius: '50%', 
              width: '30px', 
              height: '30px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              border: '2px solid var(--bg-card)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              transition: 'transform 0.2s'
            }}
          >
            <Edit size={14} />
          </div>
        </div>

        <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '0 0 10px 0', color: 'var(--text-primary)' }}>{currentUser?.organizerName || currentUser?.username}</h2>

        {isCurrentUserCommunity ? (
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginTop: '4px', marginBottom: '14px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--primary)', background: 'var(--primary-glow)', padding: '4px 12px', borderRadius: '20px', border: '1px solid var(--border-color)', fontWeight: 'bold' }}>
              Komunitas / Instansi
            </span>
          </div>
        ) : (() => {
          const isPremium = currentUser && (currentUser.isPremium || currentUser.role === 'premium' || currentUser.role === 'vip' || currentUser.role === 'member' || currentUser.role === 'pro') && currentUser.premiumExpiresAt;
          if (isPremium) {
            const expiryDateStr = new Date(currentUser.premiumExpiresAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'center', marginTop: '4px', marginBottom: '14px' }}>
                <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 'bold', background: 'rgba(16, 185, 129, 0.1)', padding: '6px 16px', borderRadius: '20px', border: '1px solid rgba(16, 185, 129, 0.25)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={14} color="#10b981" />
                  ★ Member Premium Aktif s.d. {expiryDateStr}
                </span>
              </div>
            );
          } else {
            return (
              <div style={{ 
                marginTop: '4px',
                marginBottom: '14px',
                width: '100%', 
                maxWidth: '420px',
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(234, 88, 12, 0.04) 100%)',
                border: '1px solid rgba(245, 158, 11, 0.25)',
                borderRadius: '16px',
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                boxShadow: '0 4px 15px rgba(245, 158, 11, 0.05)'
              }}>
                <div style={{ textAlign: 'left', flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '2px' }}>
                    <Sparkles size={14} color="#f59e0b" />
                    <span style={{ fontSize: '0.84rem', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '0.2px' }}>
                      Akun Kreator Standar
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.74rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
                    Buka akses benefit eksklusif & tiket prioritas
                  </p>
                </div>
                <button
                  onClick={() => setShowPremiumModal(true)}
                  style={{
                    background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '0.8rem',
                    fontWeight: '800',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    whiteSpace: 'nowrap',
                    boxShadow: '0 4px 12px rgba(245, 158, 11, 0.35)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-1px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(245, 158, 11, 0.45)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(245, 158, 11, 0.35)';
                  }}
                >
                  <Sparkles size={13} />
                  <span>Upgrade VIP</span>
                </button>
              </div>
            );
          }
        })()}

        {/* Action Buttons: Edit Profil (Diletakkan di bawah informasi Upgrade VIP) */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', alignItems: 'center', width: '100%', maxWidth: '420px' }}>
          <button 
            onClick={handleOpenEditProfile}
            style={{ 
              width: '100%',
              background: 'var(--text-primary)', 
              color: 'var(--bg-main)',
              border: 'none', 
              padding: '10px 20px', 
              borderRadius: '24px', 
              fontSize: '0.88rem', 
              fontWeight: '700', 
              display: 'inline-flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              gap: '8px', 
              cursor: 'pointer', 
              transition: 'all 0.2s ease',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)'
            }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.35)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(0, 0, 0, 0.25)'; }}
          >
            <Edit size={16} />
            <span>Edit Profil Saya</span>
          </button>
        </div>
      </div>

      {/* Profile Details Container */}
      <div className="profile-card-details glass-panel">
        <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: '0 0 8px 0', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', color: 'var(--text-primary)' }}>Detail Data Profil</h3>
        
        {/* Email */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <Mail size={16} />
            <span style={{ fontSize: '0.85rem' }}>Email</span>
          </div>
          <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>{currentUser?.email || '-'}</span>
        </div>

        {/* Status User */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', paddingTop: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <User size={16} />
            <span style={{ fontSize: '0.85rem' }}>Status User</span>
          </div>
          <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>
            {isCurrentUserCommunity ? 'Komunitas / Instansi' : 'Kreator / User'}
          </span>
        </div>

        {/* Lokasi Regional */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', paddingTop: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <MapPin size={16} />
            <span style={{ fontSize: '0.85rem' }}>Lokasi Regional</span>
          </div>
          <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>{currentUser?.userRegional || '-'}</span>
        </div>

        {/* Status Akun */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', paddingTop: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <Sparkles size={16} />
            <span style={{ fontSize: '0.85rem' }}>Status Akun</span>
          </div>
          {(() => {
            const isPremium = currentUser && (currentUser.isPremium || currentUser.role === 'premium' || currentUser.role === 'vip' || currentUser.role === 'member' || currentUser.role === 'pro') && currentUser.premiumExpiresAt;
            if (isPremium) {
              const expiryDateStr = new Date(currentUser.premiumExpiresAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
              return (
                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: '800', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    ★ Premium
                  </span>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>Berlaku s.d. {expiryDateStr}</span>
                </div>
              );
            } else {
              return (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-secondary)' }}>Standar / Gratis</span>
                  <button
                    onClick={() => setShowPremiumModal(true)}
                    style={{
                      background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                      border: 'none',
                      color: '#ffffff',
                      fontSize: '0.75rem',
                      fontWeight: '800',
                      padding: '4px 14px',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      boxShadow: '0 2px 8px rgba(245, 158, 11, 0.3)'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'scale(1.05)';
                      e.currentTarget.style.boxShadow = '0 4px 12px rgba(245, 158, 11, 0.45)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'scale(1)';
                      e.currentTarget.style.boxShadow = '0 2px 8px rgba(245, 158, 11, 0.3)';
                    }}
                  >
                    <Sparkles size={12} />
                    <span>Upgrade VIP</span>
                  </button>
                </div>
              );
            }
          })()}
        </div>

        {/* Masa Aktif Premium (Only for Premium Users) */}
        {(() => {
          const isPremium = currentUser && (currentUser.isPremium || currentUser.role === 'premium' || currentUser.role === 'vip' || currentUser.role === 'member' || currentUser.role === 'pro') && currentUser.premiumExpiresAt;
          if (isPremium) {
            return (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', paddingTop: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <Calendar size={16} />
                  <span style={{ fontSize: '0.85rem' }}>Masa Aktif Premium</span>
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                  s.d. {new Date(currentUser.premiumExpiresAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>
            );
          }
          return null;
        })()}

        {/* WhatsApp */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', paddingTop: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <Phone size={16} />
            <span style={{ fontSize: '0.85rem' }}>WhatsApp / HP</span>
          </div>
          <span style={{ fontSize: '0.9rem', fontWeight: '600', color: 'var(--text-primary)' }}>{currentUser?.organizerPhone || '-'}</span>
        </div>

        {/* Rekening / Akun Pencairan Saldo (Default) */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', paddingTop: '12px', flexWrap: 'wrap', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
            <Wallet size={16} />
            <span style={{ fontSize: '0.85rem' }}>Rekening Terdaftar</span>
          </div>
          {currentUser?.payoutAccount ? (
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                <span style={{ 
                  fontSize: '0.82rem', 
                  fontWeight: '700', 
                  color: 'var(--text-primary)',
                  background: 'var(--primary-glow)',
                  border: '1px solid var(--border-color)',
                  padding: '3px 10px',
                  borderRadius: '16px',
                  letterSpacing: '0.3px'
                }}>
                  Bank {currentUser.payoutBank || (currentUser.payoutMethod && currentUser.payoutMethod !== 'Bank Transfer' ? currentUser.payoutMethod : 'BCA')}
                </span>
                <span style={{ fontSize: '0.92rem', fontWeight: '700', color: 'var(--text-primary)', fontFamily: 'monospace', letterSpacing: '0.5px' }}>
                  {currentUser.payoutAccount}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(currentUser.payoutAccount);
                    setCopiedAccount(true);
                    setTimeout(() => setCopiedAccount(false), 2000);
                  }}
                  title="Salin Nomor Rekening"
                  style={{
                    background: copiedAccount ? '#10b981' : 'var(--card-bg, rgba(255, 255, 255, 0.06))',
                    border: '1px solid var(--border-color)',
                    color: copiedAccount ? 'white' : 'var(--text-primary)',
                    padding: '3px 8px',
                    borderRadius: '14px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    fontSize: '0.72rem',
                    fontWeight: '600',
                    transition: 'all 0.2s'
                  }}
                >
                  {copiedAccount ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                  <span>{copiedAccount ? 'Tersalin' : 'Salin'}</span>
                </button>
              </div>
              {currentUser.payoutAccountName && (
                <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '500' }}>
                  a.n {currentUser.payoutAccountName}
                </span>
              )}
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Belum Diatur</span>
              <button
                onClick={handleOpenEditProfile}
                style={{
                  background: 'var(--primary-glow)',
                  border: '1px solid var(--border-color)',
                  color: 'var(--text-primary)',
                  fontSize: '0.75rem',
                  fontWeight: '700',
                  padding: '4px 12px',
                  borderRadius: '20px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--text-primary)';
                  e.currentTarget.style.color = 'var(--bg-main)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--primary-glow)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                Atur
              </button>
            </div>
          )}
        </div>

        {/* Kategori Kreator */}
        {!isCurrentUserCommunity && (
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
              <User size={16} />
              <span style={{ fontSize: '0.85rem' }}>Kategori Kreator</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'flex-end', maxWidth: '60%' }}>
              {currentUser?.userCategory ? currentUser.userCategory.split(',').map((cat, idx) => (
                <span key={idx} style={{ fontSize: '0.78rem', padding: '3px 8px', background: 'var(--primary-glow)', borderRadius: '12px', border: '1px solid var(--border-color)', color: 'var(--text-primary)', fontWeight: '500' }}>{cat.trim()}</span>
              )) : <span style={{ color: 'var(--text-muted)' }}>-</span>}
            </div>
          </div>
        )}

        {/* Connected Social Media */}
        {!isCurrentUserCommunity && (() => {
          const renderPlatformIcon = (id, size = 18) => {
            if (id === 'tiktok') {
              return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.86 4.46 6.13 6.13 0 0 0 1.87-4.46V8.62a8.28 8.28 0 0 0 4.86 1.58V6.69h-.14Z"/>
                </svg>
              );
            }
            if (id === 'facebook') {
              return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="#1877f2">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              );
            }
            if (id === 'instagram') {
              return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
                  <defs>
                    <linearGradient id="ig-grad-profile" x1="0%" y1="100%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#fdf497" />
                      <stop offset="5%" stopColor="#fdf497" />
                      <stop offset="45%" stopColor="#fd5949" />
                      <stop offset="60%" stopColor="#d6249f" />
                      <stop offset="90%" stopColor="#285AEB" />
                    </linearGradient>
                  </defs>
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="url(#ig-grad-profile)" strokeWidth="2" fill="none" />
                  <circle cx="12" cy="12" r="4.5" stroke="url(#ig-grad-profile)" strokeWidth="2" fill="none" />
                  <circle cx="18" cy="6" r="1.2" fill="url(#ig-grad-profile)" />
                </svg>
              );
            }
            if (id === 'youtube') {
              return (
                <svg width={size} height={size} viewBox="0 0 24 24" fill="#ff0000">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              );
            }
            return null;
          };

          const connectedPlatforms = [
            { id: 'facebook', label: 'Facebook', handle: currentUser?.facebookHandle, verified: currentUser?.facebookVerified, color: '#1877f2', link: `https://facebook.com/${currentUser?.facebookHandle}` },
            { id: 'tiktok', label: 'TikTok', handle: currentUser?.tiktokHandle, verified: currentUser?.tiktokVerified, color: '#00f2fe', link: `https://tiktok.com/@${currentUser?.tiktokHandle}` },
            { id: 'instagram', label: 'Instagram', handle: currentUser?.instagramHandle, verified: currentUser?.instagramVerified, color: '#e1306c', link: `https://instagram.com/${currentUser?.instagramHandle}` },
            { id: 'youtube', label: 'YouTube', handle: currentUser?.youtubeHandle, verified: currentUser?.youtubeVerified, color: '#ff0000', link: `https://youtube.com/@${currentUser?.youtubeHandle}` }
          ].filter(p => p.handle && p.verified);

          if (connectedPlatforms.length === 0) return null;

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', paddingTop: '4px' }}>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 'bold', letterSpacing: '0.5px' }}>Akun Sosial Media Terhubung</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {connectedPlatforms.map(p => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--primary-glow)', border: '1px solid var(--border-color)', padding: '10px 14px', borderRadius: '10px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '22px', height: '22px', flexShrink: 0 }}>
                        {renderPlatformIcon(p.id, 20)}
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--text-primary)' }}>{p.label}</span>
                    </div>
                    <a 
                      href={p.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      style={{ 
                        fontSize: '0.82rem', 
                        color: 'var(--primary)', 
                        textDecoration: 'none',
                        fontWeight: '600',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.textDecoration = 'underline'; }}
                      onMouseLeave={(e) => { e.currentTarget.style.textDecoration = 'none'; }}
                    >
                      @{p.handle} ↗
                    </a>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Jumlah Anggota (Community only) */}
        {isCurrentUserCommunity && (() => {
          const myCommRecord = communities.find(c => c.username?.toLowerCase() === currentUser?.username?.toLowerCase());
          const myJoinedMembers = myCommRecord ? (myCommRecord.joinedMembers || []) : [];
          const target = Number(myCommRecord ? (myCommRecord.activeMembersCount || 0) : (currentUser?.activeMembersCount || 0));
          const current = myJoinedMembers.length;
          const isActive = current >= target;
          const percentage = target > 0 ? (current / target) * 100 : 0;
          
          return (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <User size={16} />
                  <span style={{ fontSize: '0.85rem' }}>Target Anggota untuk Aktif</span>
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{target} Orang</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)' }}>
                  <Users size={16} />
                  <span style={{ fontSize: '0.85rem' }}>Anggota Tergabung</span>
                </div>
                <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{current} Orang</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Status Keaktifan</span>
                  <span style={{ 
                    fontSize: '0.75rem', 
                    padding: '4px 10px', 
                    borderRadius: '12px', 
                    fontWeight: 'bold', 
                    color: isActive ? '#10b981' : '#f59e0b', 
                    background: isActive ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)' 
                  }}>
                    {isActive ? 'AKTIF' : 'BELUM AKTIF'}
                  </span>
                </div>
                
                <div style={{ width: '100%', marginTop: '4px' }}>
                  <div style={{ width: '100%', height: '8px', background: 'var(--primary-glow)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${Math.min(100, percentage)}%`, 
                      height: '100%', 
                      background: isActive ? 'linear-gradient(90deg, #10b981, #34d399)' : 'linear-gradient(90deg, #f59e0b, #fbbf24)',
                      transition: 'width 0.3s ease'
                    }} />
                  </div>
                  {!isActive && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px', display: 'inline-block' }}>
                      *Kurang {target - current} anggota untuk mencapai status aktif
                    </span>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Daftar Anggota Komunitas</span>
                {myJoinedMembers.length > 0 ? (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
                    {myJoinedMembers.map((m, idx) => (
                      <div key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--primary-glow)', padding: '6px 12px', borderRadius: '20px', border: '1px solid var(--border-color)', fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--text-primary)', color: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                          {m.charAt(0)}
                        </div>
                        <span>{m}</span>
                        <button
                          onClick={() => handleKickMember(myCommRecord.id, m)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: '#ef4444',
                            cursor: 'pointer',
                            fontSize: '0.75rem',
                            padding: '0 2px',
                            fontWeight: 'bold',
                            marginLeft: '4px',
                            display: 'inline-flex',
                            alignItems: 'center'
                          }}
                          title="Keluarkan Anggota"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>Belum ada anggota yang bergabung.</span>
                )}
              </div>
            </>
          );
        })()}

      </div>

      {/* Persetujuan Anggota Baru (Only for community owners) */}
      {isCurrentUserCommunity && (() => {
        const myComm = communities.find(c => c.username?.toLowerCase() === currentUser?.username?.toLowerCase());
        const pendingList = myComm ? (myComm.pendingMembers || []) : [];
        return (
          <div 
            id="persetujuan-anggota" 
            className="profile-card-details glass-panel" 
            style={{ 
              marginTop: '24px',
              transition: 'all 0.3s ease',
              border: '1px solid var(--border-color)',
              background: 'var(--bg-card)'
            }}
          >
            <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: '0 0 16px 0', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', color: 'var(--text-primary)' }}>
              Persetujuan Anggota Baru
            </h3>
            {pendingList.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
                {pendingList.map((pendingUser, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--primary-glow)', padding: '12px 18px', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '500' }}>{pendingUser}</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={() => handleApproveMember(myComm.id, pendingUser)}
                        style={{ background: 'var(--primary)', color: 'var(--bg-main)', border: 'none', padding: '8px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s ease' }}
                      >
                        Setujui
                      </button>
                      <button 
                        onClick={() => handleRejectMember(myComm.id, pendingUser)}
                        style={{ background: 'var(--primary-glow)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', padding: '8px 16px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', cursor: 'pointer', transition: 'all 0.2s ease' }}
                      >
                        Tolak
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontStyle: 'italic', margin: 0, padding: '8px 0' }}>
                Tidak ada permintaan bergabung baru yang memerlukan persetujuan Anda.
              </p>
            )}
          </div>
        );
      })()}

      {/* Join Komunitas Section (For regular users - Show only joined communities) */}
      {!isCurrentUserCommunity && (
        <div className="profile-card-details glass-panel" style={{ marginTop: '24px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: '0 0 16px 0', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', color: 'var(--text-primary)' }}>Komunitas Saya</h3>
          {(() => {
            const communitiesList = communities.filter(c => (c.joinedMembers || []).includes(currentUser?.username));
            if (communitiesList.length === 0) {
              return (
                <div style={{ padding: '16px 0', textAlign: 'center' }}>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', margin: '0 0 12px 0' }}>Anda belum bergabung dengan komunitas mana pun.</p>
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleTabChange('communities')}
                    style={{ padding: '6px 16px', fontSize: '0.8rem', borderRadius: '20px' }}
                  >
                    Jelajahi Komunitas
                  </button>
                </div>
              );
            }
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {communitiesList.map(comm => {
                  const members = comm.joinedMembers || [];
                  const target = Number(comm.activeMembersCount || 0);
                  const current = members.length;
                  const isActive = current >= target;
                  
                  return (
                    <div key={comm.username} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', background: 'var(--primary-glow)', padding: '16px', borderRadius: '16px', border: '1px solid var(--border-color)', gap: '16px' }}>
                      <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flex: '1 1 300px' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary)', color: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', fontWeight: 'bold', textTransform: 'uppercase', flexShrink: 0 }}>
                          {comm.avatar ? (
                            <img src={comm.avatar} alt={comm.name} style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
                          ) : (
                            comm.name?.charAt(0) || comm.username?.charAt(0)
                          )}
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>{comm.name || comm.username}</strong>
                          </div>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {comm.description || 'Komunitas Terdaftar'}
                          </span>
                        </div>
                      </div>
                      
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => {
                            const commSlug = slugify(comm.name || comm.username) + '-' + comm.id;
                            window.history.pushState(null, '', '/community/' + commSlug);
                            window.dispatchEvent(new PopStateEvent('popstate'));
                          }}
                          style={{
                            padding: '8px 16px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            borderRadius: '20px',
                            border: '1px solid var(--border-color)',
                            background: 'var(--primary-glow)',
                            color: 'var(--text-primary)',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          Lihat Detail
                        </button>
                        <button
                          onClick={() => handleToggleJoinCommunity(comm.username)}
                          style={{
                            padding: '8px 16px',
                            fontSize: '0.8rem',
                            fontWeight: 'bold',
                            borderRadius: '20px',
                            border: '1px solid rgba(239, 68, 68, 0.4)',
                            background: 'rgba(239, 68, 68, 0.05)',
                            color: '#ef4444',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease'
                          }}
                        >
                          Keluar
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}

      {/* Tour Restart & Logout Actions */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', marginTop: '32px' }}>
        <button
          type="button"
          onClick={() => {
            window.dispatchEvent(new Event('restart-app-tour'));
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            width: '100%',
            maxWidth: '300px',
            padding: '12px 24px',
            fontSize: '0.88rem',
            color: 'var(--text-primary)',
            background: 'var(--primary-glow)',
            border: '1.5px solid var(--border-color)',
            borderRadius: '30px',
            cursor: 'pointer',
            fontWeight: '700',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--text-primary)';
            e.currentTarget.style.color = 'var(--bg-main)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'var(--primary-glow)';
            e.currentTarget.style.color = 'var(--text-primary)';
          }}
        >
          <Compass size={16} />
          <span>Mulai Ulang Tour Aplikasi</span>
        </button>

        <button
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            width: '100%',
            maxWidth: '300px',
            padding: '12px 24px',
            fontSize: '0.9rem',
            color: '#ffffff',
            background: '#ef4444',
            border: 'none',
            borderRadius: '30px',
            cursor: 'pointer',
            fontWeight: '700',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(239, 68, 68, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.2)';
          }}
        >
          <LogOut size={16} />
          <span>Keluar dari Akun</span>
        </button>
      </div>
    </div>
  );
}
