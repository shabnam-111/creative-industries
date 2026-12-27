# Inventory Feature Code Backup

All code for the **Live Warehouse Inventory** page was temporarily removed from the website so it can be restored verbatim at any time.

> **Note:** Shared `.table-responsive` and `.status-badge` CSS classes, `startLiveStockSimulation()`, the product detail page live-stock block inside `updateLiveStockUI()`, backend schema (`backend/schema.sql`), and marketing copy mentioning "inventory" on the Home and About pages were intentionally left intact.

---

## 1. `index.html`

### Header Navigation Link (originally line 40)
Insert inside `<nav class="nav-links" id="nav-links">` between `Products` and `Industries`:

```html
          <a href="#/inventory" class="nav-link">Inventory</a>
```

### Footer Quick Link (originally line 115)
Insert inside `<ul class="footer-links">` under **Quick Links**, between `Products` and `Our Clients`:

```html
            <li><a href="#/inventory"><i class="fas fa-angle-right"></i> Live Inventory</a></li>
```

---

## 2. `app.js`

### Live Stock UI Table Update (originally lines 361–378)
Insert at the top of `updateLiveStockUI`:

```javascript
    // If we are on inventory table page
    const tableBody = document.querySelector(".inventory-table tbody");
    if (tableBody) {
      db.products.forEach(p => {
        const totalStock = Object.values(p.stockByWarehouse).reduce((a, b) => a + b, 0);
        const stockCell = document.querySelector(`.stock-cell[data-id="${p.id}"]`);
        const statusCell = document.querySelector(`.status-cell[data-id="${p.id}"]`);

        if (stockCell) {
          stockCell.innerHTML = `<strong>${totalStock} pcs</strong><br><span style="font-size:0.75rem;color:var(--text-secondary)">Faridabad Works</span>`;
        }
        if (statusCell) {
          statusCell.innerHTML = totalStock > 300
            ? `<span class="status-badge status-instock"><i class="fas fa-check-circle"></i> In Stock</span>`
            : `<span class="status-badge status-lowstock"><i class="fas fa-exclamation-triangle"></i> Low Stock</span>`;
        }
      });
    }
```

### Route Entry (originally line 767)
Insert inside `const routes = { ... }` between `"/product/:id"` and `"/industries"`:

```javascript
    "/inventory": renderInventory,
```

### Inventory View & Row Renderer (originally lines 1385–1531)
Insert between `renderProductDetail()` and `// 5. INDUSTRIES SERVED VIEW`:

```javascript
  // 4. INVENTORY TABLE VIEW
  function renderInventory() {
    const container = document.getElementById("app-container");

    container.innerHTML = `
      <div class="inventory-container">
        <div class="section-title-wrapper" style="margin-bottom: 2rem;">
          <h2 class="section-title">Live Warehouse Inventory</h2>
          <p class="section-subtitle">Real-time stock level monitoring at our Faridabad works.</p>
        </div>

        <div class="inventory-header">
          <div class="inventory-search-row">
            <input type="text" class="inv-search-input" id="inv-search" placeholder="Search by SKU, Product Name, Grade, or Vehicle Compatibility...">
            <div class="inv-select" style="display:flex; align-items:center; background:#F8FAFC; border:1px solid var(--border-color); font-weight:600; font-size:0.9rem; padding:0 1rem; border-radius:var(--border-radius);">
              🏢 Faridabad Works Only
            </div>
            <select class="inv-select" id="inv-filter-status" style="margin-left:auto;">
              <option value="all">All Stock Statuses</option>
              <option value="instock">In Stock (>300 pcs)</option>
              <option value="lowstock">Low Stock (≤300 pcs)</option>
            </select>
          </div>
        </div>

        <div class="table-responsive">
          <table class="inventory-table">
            <thead>
              <tr>
                <th>Product Details</th>
                <th>Steel Grade</th>
                <th>Material</th>
                <th>Warehouse Stock Allocation</th>
                <th>Total Stock</th>
                <th>MOQ</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="inventory-table-body">
              <!-- Dynamic Rows -->
            </tbody>
          </table>
        </div>
      </div>
    `;

    drawInventoryRows();

    // Bind filters
    document.getElementById("inv-search")?.addEventListener("input", drawInventoryRows);
    document.getElementById("inv-filter-warehouse")?.addEventListener("change", drawInventoryRows);
    document.getElementById("inv-filter-status")?.addEventListener("change", drawInventoryRows);
  }

  const drawInventoryRows = () => {
    const body = document.getElementById("inventory-table-body");
    if (!body) return;

    const query = document.getElementById("inv-search")?.value.trim().toLowerCase() || "";
    const whFilter = document.getElementById("inv-filter-warehouse")?.value || "all";
    const statusFilter = document.getElementById("inv-filter-status")?.value || "all";

    let rowsHtml = "";
    let matchesFound = 0;

    db.products.forEach(p => {
      // Search matches
      const matchSearch = !query ||
        p.name.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.grade.toLowerCase().includes(query) ||
        p.compatibility.some(c => c.toLowerCase().includes(query));

      // Stock allocation
      let totalAllocatedStock = 0;
      if (whFilter === "all") {
        totalAllocatedStock = Object.values(p.stockByWarehouse).reduce((a, b) => a + b, 0);
      } else {
        totalAllocatedStock = p.stockByWarehouse[whFilter] || 0;
      }

      // Status match
      const isInStock = totalAllocatedStock > 300;
      const matchStatus = statusFilter === "all" ||
        (statusFilter === "instock" && isInStock) ||
        (statusFilter === "lowstock" && !isInStock);

      if (matchSearch && matchStatus) {
        matchesFound++;
        const totalOverallStock = Object.values(p.stockByWarehouse).reduce((a, b) => a + b, 0);

        rowsHtml += `
          <tr>
            <td>
              <div class="inv-prod-cell">
                <img class="inv-prod-img" src="${p.image}" alt="${p.name}">
                <div class="inv-prod-info">
                  <span class="inv-prod-name"><a href="#/product/${p.id}">${p.name}</a></span>
                  <span class="inv-prod-sku">${p.sku} | ${p.thickness}</span>
                </div>
              </div>
            </td>
            <td><strong>${p.grade}</strong></td>
            <td>${p.material}</td>
            <td>
              <div style="font-size:0.9rem; font-weight:600; color:var(--primary-blue);">
                🏢 Faridabad Works
              </div>
            </td>
            <td class="stock-cell" data-id="${p.id}">
              <strong>${totalOverallStock} pcs</strong>
              <br><span style="font-size:0.75rem;color:var(--text-secondary)">Faridabad Works</span>
            </td>
            <td><strong style="color:var(--primary-red);">${p.minOrder} pcs</strong></td>
            <td class="status-cell" data-id="${p.id}">
              ${totalOverallStock > 300
            ? `<span class="status-badge status-instock"><i class="fas fa-check-circle"></i> In Stock</span>`
            : `<span class="status-badge status-lowstock"><i class="fas fa-exclamation-triangle"></i> Low Stock</span>`}
            </td>
            <td>
              <div style="display:flex; gap:0.25rem;">
                <button class="btn btn-primary btn-sm btn-inv-add" data-id="${p.id}" title="Quick Add to Cart">
                  <i class="fas fa-plus"></i> Add
                </button>
              </div>
            </td>
          </tr>
        `;
      }
    });

    if (matchesFound === 0) {
      body.innerHTML = `<tr><td colspan="8" style="padding: 3rem; text-align: center; color: var(--text-secondary);">No inventory matches found. Try modifying filters.</td></tr>`;
      return;
    }

    body.innerHTML = rowsHtml;

    // Add list trigger
    body.querySelectorAll(".btn-inv-add").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-id");
        addToCart(id);
      });
    });
  };
```

---

## 3. `style.css`

### Inventory Page Styles (originally lines 1134–1172)
Insert right before `.table-responsive`:

```css
/* INVENTORY PAGE */
.inventory-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

.inventory-header {
  margin-bottom: 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.inventory-search-row {
  display: flex;
  gap: 1rem;
  width: 100%;
  max-width: 800px;
  flex-wrap: wrap;
}

.inv-search-input {
  flex-grow: 1;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  font-size: 0.95rem;
}

.inv-select {
  padding: 0.75rem;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
  background-color: var(--white);
  min-width: 160px;
}
```

### Inventory Table & Product Cell Styles (originally lines 1184–1242)
Insert between `.table-responsive` and `.status-badge`:

```css
.inventory-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.inventory-table th {
  background-color: #F8FAFC;
  padding: 1rem 1.5rem;
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border-color);
}

.inventory-table td {
  padding: 1rem 1.5rem;
  border-bottom: 1px solid var(--border-color);
  vertical-align: middle;
  font-size: 0.9rem;
}

.inventory-table tr:last-child td {
  border-bottom: none;
}

.inventory-table tr:hover {
  background-color: #F8FAFC;
}

.inv-prod-cell {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.inv-prod-img {
  width: 50px;
  height: 50px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid var(--border-color);
}

.inv-prod-info {
  display: flex;
  flex-direction: column;
}

.inv-prod-name {
  font-weight: 700;
  color: var(--dark-gray);
}

.inv-prod-sku {
  font-size: 0.75rem;
  color: var(--text-secondary);
}
```

### Inventory Stock Status Badge Variants (originally lines 1254–1262)
Insert right after `.status-badge`:

```css
.status-instock {
  background-color: #DCFCE7;
  color: #15803D;
}

.status-lowstock {
  background-color: #FEF3C7;
  color: #B45309;
}
```
