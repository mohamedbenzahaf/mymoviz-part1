import { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import styles from '../styles/Home.module.css';

function Home() {
  const [user, setUser] = useState(null);

  const handleLogin = (credentialResponse) => {
    const decoded = jwtDecode(credentialResponse.credential);
    setUser({ name: decoded.name, email: decoded.email });
  };

  if (user) {
    return (
      <div className={styles.container}>
        <div className={styles.content}>
          <h1>Welcome {user.name}</h1>
          <h2>{user.email}</h2>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1>Welcome</h1>
        <h2>Log in to you Google account to continue</h2>
        <div className={styles.divider}></div>
        <GoogleLogin
          onSuccess={handleLogin}
          onError={() => console.log('Login failed')}
        />
      </div>
    </div>
  );
}

export default Home;
