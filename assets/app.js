(() => {
  'use strict';
  const STORAGE_KEY = 'stocksense_demo_data_v1';
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const safeNumber = (value, fallback=0) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const money = amount => { const code=state?.settings?.currency||'KES'; const prefix={KES:'KSh',USD:'US$',EUR:'â‚¬',GBP:'Â£',TZS:'TSh',UGX:'USh'}[code]||code; return prefix+' '+safeNumber(amount).toLocaleString('en-KE',{minimumFractionDigits:2,maximumFractionDigits:2}); };
  const uid = prefix => prefix + '-' + Date.now().toString(36).toUpperCase() + '-' + Math.random().toString(36).slice(2,6).toUpperCase();
  const localISODate = (date=new Date()) => { const d=new Date(date.getTime()-date.getTimezoneOffset()*60000); return d.toISOString().slice(0,10); };
  const dateDaysAgo = n => { const d=new Date(); d.setDate(d.getDate()-n); return d; };
  const dateTimeAgo = (n, hour=10) => { const d=dateDaysAgo(n); d.setHours(hour,15,0,0); return d.toISOString(); };
  const DEFAULT_SETTINGS = {businessName:'My Business', ownerName:'', businessType:'Retail shop', role:'Owner', location:'', currency:'KES', lowStockThreshold:5, theme:'light'};

  function makeSeed(){
    return {version:2,products:[],sales:[],suppliers:[],pu¶»§q«^