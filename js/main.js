// general interactive JS for product modal, products rendering, and form validation

document.addEventListener('DOMContentLoaded', function () {

  // product modal population
  var productModal = document.getElementById('productModal');
  if (productModal) {
    productModal.addEventListener('show.bs.modal', function (event) {
      var btn = event.relatedTarget;
      var title = btn.getAttribute('data-title');
      var price = btn.getAttribute('data-price');
      var img = btn.getAttribute('data-img');
      productModal.querySelector('#pTitle').textContent = title;
      productModal.querySelector('#pPrice').textContent = price;
      productModal.querySelector('#pImg').src = img;
    });
  }

  // sample product data (you can extend)
  var products = [
    {id:1, title:"قميص رجالي كلاسيك", category:"men", price:"35$", img:"https://source.unsplash.com/600x600/?shirt,men"},
    {id:2, title:"فستان سهرة أنيق", category:"women", price:"65$", img:"https://source.unsplash.com/600x600/?dress,women"},
    {id:3, title:"جاكيت شتوي", category:"men", price:"80$", img:"https://source.unsplash.com/600x600/?jacket,men"},
    {id:4, title:"بلوزة ناعمة", category:"women", price:"28$", img:"https://source.unsplash.com/600x600/?blouse,women"},
    {id:5, title:"بنطال رجالي", category:"men", price:"45$", img:"https://source.unsplash.com/600x600/?pants,men"},
    {id:6, title:"تنورة أنيقة", category:"women", price:"30$", img:"https://source.unsplash.com/600x600/?skirt,women"},
  ];

  // render products grid if container exists
  var grid = document.getElementById('productsGrid');
  if (grid) {
    function render(list) {
      grid.innerHTML = '';
      list.forEach(p => {
        var col = document.createElement('div');
        col.className = 'col-sm-6 col-md-4 col-lg-3';
        col.innerHTML = `
          <div class="card product-card h-100">
            <img src="${p.img}" class="card-img-top" alt="">
            <div class="card-body">
              <h6 class="card-title">${p.title}</h6>
              <p class="text-muted small">وصف سريع</p>
              <div class="d-flex justify-content-between align-items-center mt-3">
                <span class="fw-bold">${p.price}</span>
                <button class="btn btn-sm btn-primary" data-bs-toggle="modal" data-bs-target="#productModal" data-title="${p.title}" data-price="${p.price}" data-img="${p.img}">عرض</button>
              </div>
            </div>
          </div>`;
        grid.appendChild(col);
      });
    }
    render(products);

    // filters
    var filter = document.getElementById('categoryFilter');
    var searchBox = document.getElementById('searchBox');
    if (filter) filter.addEventListener('change', applyFilters);
    if (searchBox) searchBox.addEventListener('input', applyFilters);

    function applyFilters() {
      var cat = filter.value;
      var q = (searchBox.value || '').trim().toLowerCase();
      var out = products.filter(p => (cat === 'all' || p.category === cat) && (p.title.toLowerCase().includes(q)));
      render(out);
    }
  }

  // form validation (Bootstrap style)
  (function () {
    var forms = document.querySelectorAll('form[novalidate]');
    Array.prototype.slice.call(forms).forEach(function (form) {
      form.addEventListener('submit', function (event) {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        } else {
          // simulate success for contact/login
          event.preventDefault();
          if (form.id === 'contactForm') {
            alert('شكراً! تم إرسال رسالتك (محاكي إرسال).');
            form.reset();
          } else if (form.id === 'loginForm') {
            // simple authentication simulation (demo)
            var user = document.getElementById('username').value.trim();
            var pass = document.getElementById('password').value;
            // Demo: لقبول أي بيانات مع كلمة مرور "123456"
            if (pass === '123456') {
              alert('تم تسجيل الدخول بنجاح (محاكي). مرحباً ' + user);
              form.reset();
            } else {
              alert('كلمة المرور خاطئة تجريبياً: استخدم 123456 للاختبار.');
            }
          } else {
            form.reset();
          }
        }
        form.classList.add('was-validated');
      }, false);
    });
  })();

});