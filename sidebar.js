function logoutUser() {
  localStorage.removeItem('lk_user_profile');
  window.location.href = 'index.html';
}

function renderSidebar(activePage) {
  const navItems = [
    {
      id: 'dashboard',
      href: 'dashboard.html',
      label: 'Dashboard',
      icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"/></svg>'
    },
    {
      id: 'voice-room',
      href: 'voice-room.html',
      label: 'Voice Room',
      icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"/></svg>'
    },
    {
      id: 'operator',
      href: 'operator.html',
      label: 'Operator Console',
      icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"/></svg>'
    },
    {
      id: 'approvals',
      href: 'approvals.html',
      label: 'Approvals',
      badge: true,
      icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
    },
    {
      id: 'history',
      href: 'history.html',
      label: 'Session History',
      icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>'
    },
    {
      id: 'analytics',
      href: 'analytics.html',
      label: 'Insights',
      icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"/></svg>'
    },
    {
      id: 'profile',
      href: 'profile.html',
      label: 'Profile',
      icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
    },
    {
      id: 'settings',
      href: 'settings.html',
      label: 'Settings',
      icon: '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
    }
  ];

  const state = typeof getAppState === 'function' ? getAppState() : { refundStatus: 'pending' };
  const badgeCount = state.refundStatus === 'pending' ? '1' : '0';

  const linksHtml = navItems.map(item => {
    const isActive = item.id === activePage;
    const rowCls = isActive
      ? 'flex items-center justify-between px-3 py-2.5 rounded-2xl bg-white/15 text-white font-semibold text-sm'
      : 'flex items-center justify-between px-3 py-2.5 rounded-2xl text-blue-200/75 hover:text-white hover:bg-white/5 text-sm transition';
    const iconBg = isActive ? 'bg-[#2563EB] text-white shadow-sm' : 'bg-white/10 text-blue-100';
    const badgeHtml = item.badge
      ? `<span class="px-2 py-0.5 rounded-full bg-[#2563EB] text-white text-[10px] font-bold">${badgeCount}</span>`
      : '';

    return `
      <a href="${item.href}" class="${rowCls}">
        <span class="flex items-center gap-3">
          <span class="w-7 h-7 rounded-full ${iconBg} flex items-center justify-center">${item.icon}</span>
          ${item.label}
        </span>
        ${badgeHtml}
      </a>`;
  }).join('');

  const sidebarEl = document.getElementById('app-sidebar');
  if (!sidebarEl) return;

  sidebarEl.innerHTML = `
    <div class="space-y-1.5">
      <a href="overview.html" class="flex items-center gap-2.5 px-3 py-2 mb-4 text-xs font-medium text-blue-200/70 hover:text-white transition">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"/></svg>
        Product Overview
      </a>
      ${linksHtml}
    </div>

    <div class="space-y-3 mt-6">
      <div class="bg-[#1F3252] rounded-3xl p-4 space-y-3 border border-blue-400/15">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold text-white">HITL Queue Active</span>
          <span class="w-2 h-2 rounded-full bg-[#38BDF8]"></span>
        </div>
        <p class="text-[11px] text-blue-200/80 leading-relaxed">
          LiveKit agent paused on <span class="text-white mono">Room #104</span> awaiting refund authorization.
        </p>
        <div class="flex gap-2">
          <a href="operator.html" class="px-3.5 py-1.5 rounded-full bg-white text-[#0B192C] text-xs font-bold hover:bg-blue-50 transition">
            Review Now
          </a>
          <button onclick="resetAppState()" class="px-3 py-1.5 rounded-full bg-white/10 text-blue-100 text-xs hover:text-white transition">
            Reset Demo
          </button>
        </div>
      </div>

      <!-- Log Out Button -->
      <button onclick="logoutUser()" class="w-full py-2.5 px-4 rounded-2xl bg-rose-500/15 hover:bg-rose-600 text-rose-200 hover:text-white border border-rose-500/30 flex items-center justify-center gap-2 text-xs font-bold transition">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"/></svg>
        Log Out
      </button>
    </div>`;
}