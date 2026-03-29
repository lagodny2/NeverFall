export default function Download() {
  const downloadFile = () => {
    const link = document.createElement('a');
    link.href = '/NeverFall.jar';
    link.download = 'NeverFall.jar';
    link.click();
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>DOWNLOAD DEMO FILE</h1>
        <p style={styles.instructions}>
          1. This is a placeholder artifact for testing downloads.<br />
          2. It contains no executable payload.<br />
          3. Use this page to test auth flow end-to-end.
        </p>
        <button style={styles.button} onClick={downloadFile}>DOWNLOAD NOW</button>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)' },
  card: { background: 'rgba(10,10,15,0.9)', backdropFilter: 'blur(12px)', border: '1px solid #ff0066', borderRadius: '24px', padding: '48px 40px', width: '500px', textAlign: 'center' },
  title: { fontSize: '42px', fontWeight: '900', background: 'linear-gradient(135deg, #ff0066, #ff3366)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', marginBottom: '24px' },
  instructions: { color: '#ccc', fontSize: '16px', marginBottom: '32px', lineHeight: '1.8', textAlign: 'left' },
  button: { background: 'linear-gradient(135deg, #ff0066, #cc0044)', border: 'none', color: 'white', fontSize: '20px', fontWeight: 'bold', padding: '14px 32px', borderRadius: '40px', cursor: 'pointer', width: '100%' }
};
