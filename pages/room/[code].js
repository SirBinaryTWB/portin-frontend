import { useRouter } from 'next/router';
import { useEffect, useState, useRef } from 'react';
import io from 'socket.io-client';
import { useAuth } from '../../src/providers/AuthProvider';

export default function Room(){
  const router = useRouter();
  const { code } = router.query;
  const { token } = useAuth();
  const socketRef = useRef();
  const [messages,setMessages] = useState([]);
  const [members,setMembers] = useState([]);
  useEffect(() => {
    if (!code || !token) return;
    const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || process.env.NEXT_PUBLIC_API_URL, { auth:{ token } });
    socketRef.current = socket;
    socket.emit('join-room', { roomCode: code }, (res) => { if (res?.error) alert(res.error); });
    socket.on('room:members', m=>setMembers(m));
    socket.on('room:message', m=>setMessages(prev => [...prev, m]));
    socket.on('webrtc:signal', ()=>{});
    return () => socket.disconnect();
  }, [code, token]);

  function sendMessage(){
    const text = document.getElementById('m').value;
    socketRef.current.emit('room:message', { type:'text', payload:{ text }});
    document.getElementById('m').value = '';
  }

  return (
    <div style={{padding:20}}>
      <h2>Room: {code}</h2>
      <div>
        <h3>Members</h3>
        <ul>{members.map((m,i)=><li key={i}>{m.username||m.display_name||'Guest'}</li>)}</ul>
      </div>
      <div>
        <h3>Chat</h3>
        <div style={{border:'1px solid #ddd', padding:10, height:200, overflow:'auto'}}>
          {messages.map((m,i)=>(<div key={i}><b>{m.user?.username||'Guest'}:</b> {m.payload?.text || (m.text)}</div>))}
        </div>
        <input id="m" /><button onClick={sendMessage}>Send</button>
      </div>
      <div id="audios"></div>
    </div>
  );
}
