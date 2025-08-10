import Link from 'next/link';
export default function Home(){ return (
  <div style={{padding:20}}>
    <h1>پرتین — Welcome</h1>
    <p><Link href='/register'>Register</Link> · <Link href='/login'>Login</Link></p>
  </div>
)}