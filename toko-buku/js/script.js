
// Main script for auth (register/login) and CRUD using localStorage
document.addEventListener('DOMContentLoaded', function(){

  // Navbar hamburger (if present)
  const navbarNav = document.querySelector('.navbar-nav');
  const hamburger = document.getElementById('hamburger-menu');
  if(hamburger && navbarNav){
    hamburger.addEventListener('click', () => navbarNav.classList.toggle('active'));
    document.addEventListener('click', function(e){
      if(!hamburger.contains(e.target) && !navbarNav.contains(e.target)){
        navbarNav.classList.remove('active');
      }
    });
  }

  // Utilities
  function getUsers(){
    try { return JSON.parse(localStorage.getItem('users')||'[]'); }
    catch(e){ return []; }
  }
  function saveUsers(u){ localStorage.setItem('users', JSON.stringify(u)); }

  function getBooks(){
    try { return JSON.parse(localStorage.getItem('books')||'[]'); }
    catch(e){ return []; }
  }
  function saveBooks(b){ localStorage.setItem('books', JSON.stringify(b)); }

  // REGISTER
  const registerForm = document.getElementById('registerForm');
  if(registerForm){
    registerForm.addEventListener('submit', function(e){
      e.preventDefault();
      const username = document.getElementById('reg-username').value.trim();
      const password = document.getElementById('reg-password').value;
      const password2 = document.getElementById('reg-password2').value;

      if(!username || !password){
        alert('Username dan password wajib diisi.');
        return;
      }
      if(password !== password2){
        alert('Password dan ulangi password tidak cocok.');
        return;
      }

      const users = getUsers();
      if(users.find(u => u.username.toLowerCase()===username.toLowerCase())){
        alert('Username sudah terdaftar. Silakan pilih username lain.');
        return;
      }

      users.push({username, password});
      saveUsers(users);
      alert('Pendaftaran berhasil! Silakan login.');
      window.location.href = 'login.html';
    });
  }

  // LOGIN
  const loginForm = document.getElementById('loginForm');
  if(loginForm){
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const username = document.getElementById('login-username').value.trim();
      const password = document.getElementById('login-password').value;

      const users = getUsers();
      const user = users.find(u => u.username.toLowerCase()===username.toLowerCase() && u.password===password);
      if(!user){
        alert('Login gagal: username atau password salah.');
        return;
      }

      // set session flag
      localStorage.setItem('loggedInUser', user.username);
      alert('Login berhasil! Mengarahkan ke halaman CRUD.');
      window.location.href = 'crud.html';
    });
  }

  // Protect CRUD page: redirect to login if not logged in
  if(window.location.pathname.endsWith('crud.html') || window.location.pathname.endsWith('/crud.html')){
    const current = localStorage.getItem('loggedInUser');
    if(!current){
      alert('Harap login terlebih dahulu.');
      window.location.href = 'login.html';
    }
  }

  // LOGOUT button
  const logoutBtn = document.getElementById('logoutBtn');
  if(logoutBtn){
    logoutBtn.addEventListener('click', function(e){
      e.preventDefault();
      localStorage.removeItem('loggedInUser');
      alert('Logout berhasil.');
      window.location.href = 'index.html';
    });
  }

  // CRUD BOOKS (on crud.html)
  const bookForm = document.getElementById('bookForm');
  const booksList = document.getElementById('booksList');
  function renderBooks(){
    if(!booksList) return;
    const books = getBooks();
    if(books.length===0){
      booksList.innerHTML = '<p class="small">Belum ada buku. Tambahkan buku pertama Anda.</p>';
      return;
    }
    let html = '<table><thead><tr><th>#</th><th>Judul</th><th>Penulis</th><th>Harga</th><th>Aksi</th></tr></thead><tbody>';
    books.forEach((b,i)=>{
      html += `<tr>
        <td>${i+1}</td>
        <td>${escapeHtml(b.title)}</td>
        <td>${escapeHtml(b.author)}</td>
        <td>${escapeHtml(b.price)}</td>
        <td class="actions">
          <button data-i="${i}" class="editBtn">Edit</button>
          <button data-i="${i}" class="delBtn">Hapus</button>
        </td>
      </tr>`;
    });
    html += '</tbody></table>';
    booksList.innerHTML = html;

    // attach events
    Array.from(document.querySelectorAll('.delBtn')).forEach(btn=>{
      btn.addEventListener('click', function(){
        const i = Number(this.dataset.i);
        if(confirm('Hapus buku ini?')){
          const books = getBooks();
          books.splice(i,1);
          saveBooks(books);
          renderBooks();
        }
      });
    });
    Array.from(document.querySelectorAll('.editBtn')).forEach(btn=>{
      btn.addEventListener('click', function(){
        const i = Number(this.dataset.i);
        const books = getBooks();
        const b = books[i];
        document.getElementById('book-id').value = i;
        document.getElementById('book-title').value = b.title;
        document.getElementById('book-author').value = b.author;
        document.getElementById('book-price').value = b.price;
        window.scrollTo({top:0,behavior:'smooth'});
      });
    });
  }

  if(bookForm){
    bookForm.addEventListener('submit', function(e){
      e.preventDefault();
      const id = document.getElementById('book-id').value;
      const title = document.getElementById('book-title').value.trim();
      const author = document.getElementById('book-author').value.trim();
      const price = document.getElementById('book-price').value.trim();
      if(!title || !author || !price){ alert('Semua field buku harus diisi'); return; }
      const books = getBooks();
      if(id===''){
        // create
        books.push({title,author,price});
      } else {
        // update
        books[Number(id)] = {title,author,price};
        document.getElementById('book-id').value = '';
      }
      saveBooks(books);
      renderBooks();
      bookForm.reset();
    });
  }

  // helper escape
  function escapeHtml(str){
    if(!str) return '';
    return String(str).replace(/[&<>"']/g, function(m){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]); });
  }

  // initial render on CRUD
  renderBooks();

});
