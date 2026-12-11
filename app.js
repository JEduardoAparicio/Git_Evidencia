/* SIGS — Interacciones del portal, autenticación demostrativa y dashboard.
   Nota: este prototipo es front-end. No reemplaza autenticación ni persistencia
   de un servidor; las órdenes se guardan localmente en el navegador. */
(() => {
  "use strict";

  const DEMO_EMAIL = "admin@sigs.com.co";
  const DEMO_PASSWORD = "Admin123*";
  const STORAGE_KEY = "sigs_orders_v1";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function showToast(message, type = "success") {
    const toastElement = $("#liveToast");
    const messageElement = $("#toastMessage");
    if (!toastElement || !messageElement || !window.bootstrap?.Toast) return;
    messageElement.textContent = message;
    toastElement.classList.remove("text-bg-success", "text-bg-danger", "text-bg-primary", "text-bg-warning");
    toastElement.classList.add(type === "error" ? "text-bg-danger" : type === "info" ? "text-bg-primary" : "text-bg-success");
    bootstrap.Toast.getOrCreateInstance(toastElement, { delay: 3200 }).show();
  }

  function loadOrders() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved)) return saved;
    } catch (error) {
      console.warn("No fue posible leer las órdenes guardadas.", error);
    }
    return [
      { id: "SIGS-001", client: "Comercializadora Caribe S.A.S.", service: "Soporte de infraestructura y redes", priority: "Alta", status: "Pendiente", createdAt: "2026-12-08" },
      { id: "SIGS-002", client: "Distribuciones del Norte", service: "Mantenimiento de software", priority: "Media", status: "En proceso", createdAt: "2026-12-08" },
      { id: "SIGS-003", client: "Clínica San Rafael", service: "Administración de base de datos", priority: "Alta", status: "Completado", createdAt: "2026-12-07" },
      { id: "SIGS-004", client: "Hotel Bahía", service: "Mantenimiento de climatización", priority: "Baja", status: "Pendiente", createdAt: "2026-12-07" },
      { id: "SIGS-005", client: "Inversiones Bolívar", service: "Configuración de servidor", priority: "Media", status: "En proceso", createdAt: "2026-12-06" },
      { id: "SIGS-006", client: "Centro Empresarial", service: "Actualización de equipos", priority: "Baja", status: "Completado", createdAt: "2026-12-05" }
    ];
  }

  function saveOrders(orders) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(orders)); }
    catch (error) { console.warn("No fue posible guardar las órdenes.", error); }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function statusBadge(status) {
    const classes = {
      "Pendiente": "text-bg-warning",
      "En proceso": "text-bg-primary",
      "Completado": "text-bg-success"
    };
    return `<span class="badge ${classes[status] || "text-bg-secondary"}">${escapeHTML(status)}</span>`;
  }

  function priorityBadge(priority) {
    const classes = { "Alta": "text-bg-danger", "Media": "text-bg-primary", "Baja": "text-bg-secondary" };
    return `<span class="badge ${classes[priority] || "text-bg-secondary"}">${escapeHTML(priority)}</span>`;
  }

  function initPublicRequestForm() {
    const form = $("#publicRequestForm");
    if (!form) return;
    form.addEventListener("submit", event => {
      event.preventDefault();
      event.stopPropagation();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      const name = $("#clientName")?.value.trim();
      const email = $("#clientEmail")?.value.trim();
      const category = $("#serviceCategory")?.value;
      const priority = $("#servicePriority")?.value;
      const description = $("#serviceDesc")?.value.trim();
      if (!name || !email || !category || !description) {
        form.classList.add("was-validated");
        return;
      }
      const orders = loadOrders();
      const next = String(orders.length + 1).padStart(3, "0");
      orders.unshift({
        id: `SIGS-${next}`, client: name, email, service: category,
        description, priority, status: "Pendiente",
        createdAt: new Date().toISOString().slice(0, 10)
      });
      saveOrders(orders);
      form.reset();
      form.classList.remove("was-validated");
      showToast("Solicitud registrada. Se guardó en este navegador.");
    });
  }

  function initLogin() {
    const form = $("#loginForm");
    if (!form) return;

    const password = $("#loginPassword");
    const toggle = $("#togglePassword");
    const toggleIcon = $("#toggleIcon");
    const alertBox = $("#loginAlert");

    toggle?.addEventListener("click", () => {
      if (!password) return;
      const visible = password.type === "password";
      password.type = visible ? "text" : "password";
      if (toggleIcon) toggleIcon.className = visible ? "bi bi-eye-slash" : "bi bi-eye";
      toggle.setAttribute("aria-label", visible ? "Ocultar contraseña" : "Mostrar contraseña");
    });

    form.addEventListener("submit", event => {
      event.preventDefault();
      event.stopPropagation();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      const email = $("#loginEmail")?.value.trim();
      const pass = password?.value;
      if (email === DEMO_EMAIL && pass === DEMO_PASSWORD) {
        if ($("#rememberMe")?.checked) sessionStorage.setItem("sigs_demo_session", "active");
        window.location.href = "dashboard.html";
      } else {
        if (alertBox) alertBox.classList.remove("d-none");
        showToast("Correo o contraseña incorrectos.", "error");
      }
    });
  }

  function initDashboard() {
    const tbody = $("#ordersTableBody");
    if (!tbody) return;

    let orders = loadOrders();
    const search = $("#searchInput");
    const filter = $("#statusFilter");
    const form = $("#modalOrderForm");

    function updateKPIs() {
      const total = orders.length;
      const pending = orders.filter(order => order.status === "Pendiente").length;
      const progress = orders.filter(order => order.status === "En proceso").length;
      const done = orders.filter(order => order.status === "Completado").length;
      if ($("#kpiTotal")) $("#kpiTotal").textContent = total;
      if ($("#kpiPending")) $("#kpiPending").textContent = pending;
      if ($("#kpiProgress")) $("#kpiProgress").textContent = progress;
      if ($("#kpiDone")) $("#kpiDone").textContent = done;
    }

    function renderOrders() {
      const term = (search?.value || "").toLowerCase().trim();
      const status = filter?.value || "Todos";
      const visible = orders.filter(order => {
        const matchesTerm = [order.id, order.client, order.service].join(" ").toLowerCase().includes(term);
        const matchesStatus = status === "Todos" || order.status === status;
        return matchesTerm && matchesStatus;
      });

      tbody.innerHTML = visible.map(order => `
        <tr>
          <td class="fw-semibold text-nowrap">${escapeHTML(order.id)}</td>
          <td>${escapeHTML(order.client)}</td>
          <td>${escapeHTML(order.service)}</td>
          <td>${priorityBadge(order.priority)}</td>
          <td>${statusBadge(order.status)}</td>
          <td class="text-end text-nowrap">
            <button class="btn btn-sm btn-outline-primary touch-target" type="button" data-action="detail" data-id="${escapeHTML(order.id)}" aria-label="Ver detalle de ${escapeHTML(order.id)}">
              <i class="bi bi-eye"></i><span class="d-none d-md-inline ms-1">Detalle</span>
            </button>
            <button class="btn btn-sm btn-outline-success touch-target" type="button" data-action="advance" data-id="${escapeHTML(order.id)}" aria-label="Cambiar estado de ${escapeHTML(order.id)}">
              <i class="bi bi-arrow-repeat"></i><span class="d-none d-md-inline ms-1">Estado</span>
            </button>
          </td>
        </tr>`).join("");

      const info = $("#paginationInfo");
      if (info) info.textContent = `Mostrando ${visible.length} de ${orders.length} registros`;
      updateKPIs();
    }

    search?.addEventListener("input", renderOrders);
    filter?.addEventListener("change", renderOrders);

    tbody.addEventListener("click", event => {
      const button = event.target.closest("button[data-action]");
      if (!button) return;
      const order = orders.find(item => item.id === button.dataset.id);
      if (!order) return;

      if (button.dataset.action === "detail") {
        const body = $("#detailModalBody");
        if (body) {
          body.innerHTML = `
            <dl class="row mb-0">
              <dt class="col-sm-4">Código</dt><dd class="col-sm-8">${escapeHTML(order.id)}</dd>
              <dt class="col-sm-4">Cliente</dt><dd class="col-sm-8">${escapeHTML(order.client)}</dd>
              <dt class="col-sm-4">Servicio</dt><dd class="col-sm-8">${escapeHTML(order.service)}</dd>
              <dt class="col-sm-4">Prioridad</dt><dd class="col-sm-8">${priorityBadge(order.priority)}</dd>
              <dt class="col-sm-4">Estado</dt><dd class="col-sm-8">${statusBadge(order.status)}</dd>
              <dt class="col-sm-4">Fecha</dt><dd class="col-sm-8">${escapeHTML(order.createdAt || "No registrada")}</dd>
              ${order.description ? `<dt class="col-sm-4">Descripción</dt><dd class="col-sm-8">${escapeHTML(order.description)}</dd>` : ""}
            </dl>`;
        }
        if (window.bootstrap?.Modal) bootstrap.Modal.getOrCreateInstance($("#detailModal")).show();
      } else if (button.dataset.action === "advance") {
        const sequence = ["Pendiente", "En proceso", "Completado"];
        order.status = sequence[(sequence.indexOf(order.status) + 1) % sequence.length];
        saveOrders(orders);
        renderOrders();
        showToast(`La orden ${order.id} ahora está: ${order.status}.`);
      }
    });

    form?.addEventListener("submit", event => {
      event.preventDefault();
      event.stopPropagation();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        return;
      }
      const client = $("#modalClient")?.value.trim();
      const service = $("#modalService")?.value.trim();
      if (!client || !service) {
        form.classList.add("was-validated");
        return;
      }
      const nextNumber = orders.reduce((max, order) => {
        const match = String(order.id).match(/(\d+)$/);
        return Math.max(max, match ? Number(match[1]) : 0);
      }, 0) + 1;
      orders.unshift({
        id: `SIGS-${String(nextNumber).padStart(3, "0")}`,
        client, service,
        priority: $("#modalPriority")?.value || "Media",
        status: $("#modalStatus")?.value || "Pendiente",
        createdAt: new Date().toISOString().slice(0, 10)
      });
      saveOrders(orders);
      renderOrders();
      form.reset();
      form.classList.remove("was-validated");
      const modal = $("#newOrderModal");
      if (modal && window.bootstrap?.Modal) bootstrap.Modal.getOrCreateInstance(modal).hide();
      showToast("Nueva orden registrada correctamente.");
    });

    renderOrders();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initPublicRequestForm();
    initLogin();
    initDashboard();
  });
})();
