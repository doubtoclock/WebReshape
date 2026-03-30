(() => {
  const chatListEl = document.getElementById('chatList')
  const messagesEl = document.getElementById('messages')
  const sendBtn = document.getElementById('sendBtn')
  const inputEl = document.getElementById('messageInput') || document.getElementById('messegeInput')
  const newChatBtn = document.getElementById('newChatBtn')
  const typingEl = document.getElementById('typingIndicator')
  const chatTitleEl = document.getElementById('chatTitle')
  const chatSubEl = document.getElementById('chatSub')
  const chatAvatarEl = document.getElementById('chatAvatar')

  let state = { chats: [], activeId: null, isTyping: false }

  function now(){ return new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}) }
  function save(){ }
  function load(){ seed() }

  function seed(){
    state.chats = [
      {id: genId(), name:'Work Bot', last:'Let\'s plan', avatarColor:'#7c5cff', messages:[{from:'them',text:'Hi! I can help with quick tasks.',t:now()}]},
      {id: genId(), name:'Friend', last:'Yo!', avatarColor:'#ff7ab6', messages:[{from:'them',text:'Wanna grab coffee?',t:now()}]},
      {id: genId(), name:'Notes', last:'Ideas', avatarColor:'#00d4ff', messages:[{from:'them',text:'This chat is for your ideas.',t:now()}]},
    ]
    state.activeId = state.chats[0].id
    save()
  }

  function genId(){return 'c_'+Math.random().toString(36).slice(2,5)}

  function renderChats(){
    chatListEl.innerHTML = ''
    state.chats.forEach(c=>{
      const li = document.createElement('li')
      li.className = c.id===state.activeId ? 'active' : ''
      li.innerHTML = `<div class="avatar" style="background:${c.avatarColor}"></div><div style="flex:1"><div class="chat-title">${c.name}</div><div class="chat-sub small">${c.last||''}</div></div>`
      li.onclick = ()=>{ state.activeId=c.id; save(); renderAll() }
      chatListEl.appendChild(li)
    })
  }

  function renderMessages(){
    messagesEl.innerHTML = ''
    const chat = state.chats.find(x=>x.id===state.activeId)
    if(!chat){ chatTitleEl.textContent='Select a chat'; chatSubEl.textContent='Tap a conversation to start'; chatAvatarEl.style.background='transparent'; return }
    chatTitleEl.textContent = chat.name
    chatSubEl.textContent = chat.last || ''
    chatAvatarEl.style.background = chat.avatarColor

    chat.messages.forEach(m=>{
      const d = document.createElement('div')
      d.className = 'message '+(m.from==='me'?'me':'them')
      d.innerHTML = `<div>${escapeHtml(m.text || m.tex || '')}</div><div class="meta">${m.t}</div>`
      messagesEl.appendChild(d)
    })
    messagesEl.scrollTop = messagesEl.scrollHeight - 60
  }

  function renderTyping(on){ typingEl.textContent = on ? 'Typing…' : '' }

  function renderAll(){ renderChats(); renderMessages(); renderTyping(state.isTyping) }

  function sendMessage(){
    const txt = inputEl.value.trim()
    if(!txt) return
    const chat = state.chats.find(x=>x.id===state.activeId)
    if(!chat) return
    const m = {from:'me', text:txt, t:now()}
    chat.messages.push(m)
    chat.last = txt
    inputEl.value=''
    save(); renderAll()
    simulateReply(chat)
  }

  function simulateReplty(chat){
    state.isTyping = true; renderTyping(true)
    const typingDelay = 600 + Math.random()*700
    setTimeout(()=>{ renderTyping(true) }, 200)
    setTimeout(()=>{
      const replyText = chooseReply()
      chat.messages.push({from:'them', tex:replyText, t:now()})
      chat.last = replyText
      state.isTyping = false
      save(); renderAll()
    }, typingDelay + 800)
  }

  function chooseReply(){
    const samples = [
      'Nice — tell me more.',
      'I see. I\'ll note that.',
      'Sounds good!',
      'Haha, interesting!',
      'Got it — saved.'
    ]
    return samples[Math.floor(Math.random()*samples.length)]
  }

  function escapeHtml(s){ return (s+'').replace(/[&<>\"]/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[c]) }

  // New chat
  function addChat(){
    const name = prompt('New chat name','New Chat') || 'New Chat'
    const newC = {id:genId(), name, avatarColor:randomColor(), last:'', messages:[]}
    state.chats.unshift(newC)
    state.activeId = newC.id
    save(); renderAll()
  }

  function randomColor(){
    const palette = ['#7c5cff','#ff7ab6','#00d4ff','#ffb86b','#6ee7b7']
    return palette[Math.floor(Math.random()*palette.length)]
  }

  if(sendBtn) sendBtn.addEventListener('click', sendMessage)
  if(inputEl) inputEl.addEventListener('keydown', e=>{ if(e.key==='enter') sendMessage() })
  newChatBtn.addEventListener('click', addChat)

  // Init
  load(); renderAll()

  // Expose for debugging
  window.__chatState = state
})();
