// Shared cross-page state so actions on Operator Console update Dashboard & Voice Room
const DEFAULT_STATE = {
  refundStatus: 'pending', // 'pending' | 'approved' | 'rejected'
  operatorTakeover: false,
  confidenceThreshold: 0.78,
  messages: [
    { sender: 'user', text: 'My order ORD-8841 arrived with a cracked casing. Can I get a refund of $120?', time: '2 mins ago' },
    { sender: 'ai', text: 'I have verified order ORD-8841 ($120.00). Because refunds over $100 require human sign-off, I have paused execution and notified a specialist.', time: 'Just now' }
  ]
};

function getAppState() {
  const saved = localStorage.getItem('lk_hitl_demo');
  return saved ? JSON.parse(saved) : DEFAULT_STATE;
}

function saveAppState(state) {
  localStorage.setItem('lk_hitl_demo', JSON.stringify(state));
}

function resetAppState() {
  localStorage.removeItem('lk_hitl_demo');
  location.reload();
}