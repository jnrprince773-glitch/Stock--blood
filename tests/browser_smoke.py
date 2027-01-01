from pathlib import Path
import json
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
SEED = {
    'version': 2,
    'products': [
        {'id': 'P-HISTORY', 'name': 'Maize Flour 2kg', 'sku': 'MF-02', 'barcode': '123', 'category': 'Groceries', 'description': 'Sifted maize flour', 'cost': 120, 'price': 150, 'stock': 12, 'minStock': 3, 'supplierId': '', 'emoji': 'üõçÔ∏è', 'archived': False},
        {'id': 'P-UNUSED', 'name': 'Dish Soap', 'sku': 'DS-01', 'barcode': '', 'category': 'Household', 'description': 'Lemon scent', 'cost': 80, 'price': 100, 'stock': 5, 'minStock': 2, 'supplierId': '', 'emoji': 'üßº', 'archived': False},
    ],
    'sales': [], 'suppliers': [], 'purchases': [],
    'movements': [{'id': 'M-1', 'productId': 'P-HISTORY', 'name': 'Maize Flour 2kg', 'qty': 2, 'dir': 'in', 'type': 'in', 'date': '2026-12-31T10:00:00.000Z', 'ref': 'OPENING'}],
    'activity': [], 'seq': {'purchase': 1},
    'settings': {'businessName': 'Test Shop', 'currency': 'KES', 'lowStockThreshold': 5, 'theme': 'light'},
}

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, args=['--no-sandbox'])
    page = browser.new_page(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('dialog', lambda dialog: dialog.accept())

    seed_js = json.dumps(SEED, ensure_ascii=False)
    html = (ROOT / ∂ªßq´^