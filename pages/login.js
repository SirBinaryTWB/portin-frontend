import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { useAuth } from '../src/providers/AuthProvider';

export default function Login(){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const { login } = useAuth();
  const router = useRouter();
  async function submit(e){ e.preventDefault();
    const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, { email, password });
    login(res.data.token, res.data.user);
    router.push('/');
  }
  return (
    <form onSubmit={submit} style={{padding:20}}>
      <h2>Login</h2>
      <input placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button type="submit">Login</button>
    </form>
  );
}
