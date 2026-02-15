import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:5000/api/users/login', { email, password });
      
      // User data aur Token ko LocalStorage mein save karein
      localStorage.setItem('userInfo', JSON.stringify(data));
      
      alert('Login Successful!');
      navigate('/'); // Login ke baad Home page par bhejein
    } catch (error) {
      alert(error.response.data.message || 'Invalid Credentials');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
      <h2>Login</h2>
      <form onSubmit={submitHandler}>
        <div style={{ marginBottom: '10px' }}>
          <label>Email Address</label>
          <input type="email" style={{ width: '100%', padding: '8px' }} value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Password</label>
          <input type="password" style={{ width: '100%', padding: '8px' }} value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#000', color: '#fff', border: 'none' }}>Sign In</button>
      </form>
      <p>New Customer? <Link to="/register">Register here</Link></p>
    </div>
  );
};

export default Login;