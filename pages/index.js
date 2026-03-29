import { useMemo, useState } from 'react';
import { validInvites } from '../lib/invites';

export default function Home() {
  const [step, setStep] = useState('invite');
  const [inviteCode, setInviteCode] = useState('');
  const [error, setError] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPass, setRepeatPass] = useState('');

  const inviteCount = useMemo(() => validInvites.length, []);

  const checkInvite = () => {
    const normalized = inviteCode.trim().toUpperCase();
    if (validInvites.includes(normalized)) {
      setInviteCode(normalized);
      setStep('register');
      setError('');
    } else {
      setError('Invalid invite code');
    }
  };

  const register = async () => {
    if (!username.trim()) {
      setError('Username is required');
      return;
    }

    if (password !== repeatPass) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username.trim(), password, inviteCode })
    });

    if (res.ok) {
      window.location.href = '/download';
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data?.error || 'Registration failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>NEVERFALL</h1>
        <div style={styles.sub}>AUTHENTICATION DEMO · INVITE FLOW</div>
        <p style={styles.hint}>Loaded invites: {inviteCount}</p>

        {step === 'invite' && (
          <>
            <input
              type="text"
              placeholder="INVITE CODE (NF-XXXX-XXXX-XXXX)"
              style={styles.input}
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
            />
            {error && <p style={styles.error}>{error}</p>}
            <button style={styles.button} onClick={checkInvite}>VERIFY & CONTINUE</button>
          </>
        )}

        {step === 'register' && (
          <>
            <input type="text" placeholder="USERNAME" style={styles.input} value={username} onChange={(e) => setUsername(e.target.value)} />
            <input type="password" placeholder="PASSWORD" style={styles.input} value={password} onChange={(e) => setPassword(e.target.value)} />
            <input type="password" placeholder="REPEAT PASSWORD" style={styles.input} value={repeatPass} onChange={(e) => setRepeatPass(e.target.value)} />
            {error && <p style={styles.error}>{error}</p>}
            <button style={styles.button} onClick={register}>REGISTER & DOWNLOAD</button>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)' },
  card: { background: 'rgba(10,10,15,0.9)', backdropFilter: 'blur(12px)', border: '1px solid #ff0066', borderRadius: '24px', padding: '48px 40px', width: '460px', textAlign: 'center', boxShadow: '0 0 40px rgba(255,0,100,0.3)' },
  title: { fontSize: '56px', fontWeight: '900', background: 'linear-gradient(135deg, #ff0066, #ff3366)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: '16px' },
  sub: { color: '#aaa', fontSize: '14px', marginBottom: '8px', letterSpacing: '1px' },
  hint: { color: '#888', fontSize: '12px', marginBottom: '24px' },
  input: { width: '100%', padding: '12px', margin: '12px 0', background: '#1e1e1e', border: '1px solid #333', color: 'white', borderRadius: '12px', fontSize: '16px' },
  button: { background: 'linear-gradient(135deg, #ff0066, #cc0044)', border: 'none', color: 'white', fontSize: '18px', fontWeight: 'bold', padding: '14px 32px', borderRadius: '40px', cursor: 'pointer', width: '100%', marginTop: '16px' },
  error: { color: '#ff3366', fontSize: '14px', marginTop: '12px' }
};
