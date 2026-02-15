import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('http://localhost:5000/api/users', { name, email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      alert('Account Created!');
      navigate('/');
    } catch (error) {
      alert(error.response?.data?.message || 'Registration Failed');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '10px' }}>
      <h2>Register</h2>
      <form onSubmit={submitHandler}>
        <input type="text" placeholder="Name" style={{ width: '100%', marginBottom: '10px' }} onChange={(e) => setName(e.target.value)} />
        <input type="email" placeholder="Email" style={{ width: '100%', marginBottom: '10px' }} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" style={{ width: '100%', marginBottom: '10px' }} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" style={{ width: '100%', background: '#000', color: '#fff' }}>Register</button>
      </form>
    </div>
  );
};

export default Register;