import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { useAuth } from '../src/providers/AuthProvider';

export default function Register(){
  const [email,setEmail]=useState(''); const [username,setUsername]=useState(''); const [password,setPassword]=useState('');
  const { login } = useAuth();
  const router = useRouter();
  async function submit(e){ e.preventDefault();
    const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, { email, username, password });
    login(res.data.token, res.data.user);
    router.push('/');
  }
  return (
    <form onSubmit={submit} style={{padding:20}}>
      <h2>Register</h2>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} /><br/>
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button type="submit">Register</button>
    </form>
  );
}
