from pathlib import Path
import json
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
SEED={'version':2,'products':[{'id':'P1','name':'Product One','sku':'P1','barcode':'','category':'Grocery','description':'Test','cost':10,'price':20,'stock':10,'minStock':2,'supplierId':'','archived':False}],'sales':[],'suppliers':[{'id':'S1','name':'Supplier One','contact':'Person','phone':'12345','email':'x@example.com','address':'Nairobi'}],'purchases':[],'movements':[],'activity':[],'seq':{'purchase':1},'settings':{'businessName':'Test Shop','currency':'KES','lowStockThreshold':5,'theme':'light'}}
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,args=['--no-sandbox'])
 page=b.new_page(viewport={'width':320,'height':780},is_mobile=True,has_touch=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 html=(ROOT/'assets/index.html').read_text();css=(ROOT/'assets/styles.css').read_text();js=(ROOT/'assets/app.js').read_text();seed=json.dumps(SEED)
 mock="<script>const __seed="+seed+";const __store={'stocksense_demo_data_v1':JSON.stringify(__seed)};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>__store[k]??null,setItem:(k,v)=>{__store[k]=String(v)},removeItem:k=>{delete __store[k]},clear:()=>{for(const k of Object.keys(__store))delete __store[k]}}});</script>"
 html=html.replace('</head>',mock+'</head>').replace('<link href="./styles.css" rel="stylesheet"/>','<style>'+css+'</style>').replace¶»§q«^