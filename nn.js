// عناصر الفورم
const title = document.getElementById('title');
const price = document.getElementById('price');
const taxes = document.getElementById('taxes');
const ads = document.getElementById('ads');
const discount = document.getElementById('discount');
const total = document.getElementById('total');
const count = document.getElementById('count');
const category = document.getElementById('category');
const create = document.getElementById('create');
const search = document.getElementById('search');

// حساب التوتال
function gettotal() {
  if (price.value !== '') {
    let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
    total.innerHTML = result;
    total.style.background = '#004';
  } else {
    total.innerHTML = '';
    total.style.background = '#a00d02';
  }
}

// تحميل البيانات من التخزين
let datapro = localStorage.product ? JSON.parse(localStorage.product) : [];

// وضع الإنشاء/التحديث
let mood = 'create';
let tmpIndex = null;

// إشعارات Toast
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = "toast " + type;
  toast.innerText = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// زر الإنشاء/التحديث
create.onclick = function () {
  const newpro = {
    title: title.value.trim(),
    price: price.value.trim(),
    taxes: taxes.value.trim(),
    ads: ads.value.trim(),
    discount: discount.value.trim(),
    total: total.innerHTML.trim(),
    count: count.value.trim(),
    category: category.value.trim(),
  };

  if (!newpro.title || !newpro.price || !newpro.category) {
    showToast("Please enter Title, Price, Category", "error");
    return;
  }

  if (mood === 'create') {
    datapro.push(newpro);
    showToast("Product added successfully!");
  } else {
    datapro[tmpIndex] = newpro;
    mood = 'create';
    tmpIndex = null;
    create.innerHTML = 'Create';
    showToast("Product updated successfully!");
  }

  localStorage.setItem('product', JSON.stringify(datapro));
  clearData();
  showData();
};

// تنظيف الفورم
function clearData() {
  title.value = '';
  price.value = '';
  taxes.value = '';
  ads.value = '';
  discount.value = '';
  total.innerHTML = '';
  count.value = '';
  category.value = '';
}

// عرض البيانات في الجدول
function showData() {
  let table = '';
  for (let i = 0; i < datapro.length; i++) {
    table += `
      <tr>
        <td>${datapro[i].title}</td>
        <td>${datapro[i].price}</td>
        <td>${datapro[i].taxes}</td>
        <td>${datapro[i].ads}</td>
        <td>${datapro[i].discount}</td>
        <td>${datapro[i].total}</td>
        <td>${datapro[i].count}</td>
        <td>${datapro[i].category}</td>
        <td><button onclick="updateData(${i})">Update</button></td>
        <td><button onclick="deleteData(${i})">Delete</button></td>
      </tr>
    `;
  }

  document.getElementById('tbody').innerHTML = table;

  // زرار Delete All
  const deleteAllBtn = document.getElementById('deleteAllBtn');
  if (deleteAllBtn) {
    deleteAllBtn.innerHTML =
      datapro.length > 0 ? `<button onclick="deleteAll()">Delete All (${datapro.length})</button>` : '';
  }
}

// دالة الحذف
function deleteData(i) {
  datapro.splice(i, 1);
  localStorage.setItem('product', JSON.stringify(datapro));
  showData();
}

// دالة حذف الكل
function deleteAll() {
  datapro = [];
  localStorage.removeItem('product');
  showData();
}

// دالة التحديث
function updateData(i) {
  title.value = datapro[i].title;
  price.value = datapro[i].price;
  taxes.value = datapro[i].taxes;
  ads.value = datapro[i].ads;
  discount.value = datapro[i].discount;
  total.innerHTML = datapro[i].total;
  count.value = datapro[i].count;
  category.value = datapro[i].category;

  mood = 'update';
  tmpIndex = i;
  create.innerHTML = 'Update';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// البحث
let searchMode = 'title';

document.getElementById('sname').onclick = function () {
  searchMode = 'title';
  search.placeholder = 'Search by Name';
  search.focus();
};

document.getElementById('scategory').onclick = function () {
  searchMode = 'category';
  search.placeholder = 'Search by Category';
  search.focus();
};

search.onkeyup = function () {
  searchData(this.value);
};

function searchData(value) {
  const val = (value || '').toLowerCase();
  let table = '';
  for (let i = 0; i < datapro.length; i++) {
    const titleMatch = (datapro[i].title || '').toLowerCase().includes(val);
    const categoryMatch = (datapro[i].category || '').toLowerCase().includes(val);
    if ((searchMode === 'title' && titleMatch) || (searchMode === 'category' && categoryMatch)) {
      table += `
        <tr>
          <td>${datapro[i].title}</td>
          <td>${datapro[i].price}</td>
          <td>${datapro[i].taxes}</td>
          <td>${datapro[i].ads}</td>
          <td>${datapro[i].discount}</td>
          <td>${datapro[i].total}</td>
          <td>${datapro[i].count}</td>
          <td>${datapro[i].category}</td>
          <td><button onclick="updateData(${i})">Update</button></td>
          <td><button onclick="deleteData(${i})">Delete</button></td>
        </tr>
      `;
    }
  }
  document.getElementById('tbody').innerHTML = table;
}

// عرض البيانات عند تحميل الصفحة
showData();