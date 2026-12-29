const form = document.getElementById('bookForm');
const list = document.getElementById('bookList');
const message = document.getElementById('message');
const saveBtn = document.getElementById('saveBtn');
const cancelBtn = document.getElementById('cancelBtn');

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? '#c33a43' : '#23835c';
}

async function loadBooks() {
  try {
    const books = await request('/api/books');
    document.getElementById('bookCount').textContent = `${books.length} books`;
    list.innerHTML = books.length ? books.map(book => `
      <tr>
        <td>${escapeHTML(book.title)}</td>
        <td>${escapeHTML(book.author)}</td>
        <td><span class="tag">${escapeHTML(book.category)}</span></td>
        <td>${book.year}</td>
        <td><div class="actions">
          <button class="edit" onclick="editBook(${book.id})">Edit</button>
          <button class="danger" onclick="deleteBook(${book.id})">Delete</button>
        </div></td>
      </tr>`).join('') : '<tr><td colspan="5">No books found. Add your first book above.</td></tr>';
    window.booksCache = books;
  } catch (error) { showMessage(error.message, true); }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  }[char]));
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const id = document.getElementById('bookId').value;
  const body = {
    title: document.getElementById('title').value.trim(),
    author: document.getElementById('author').value.trim(),
    category: document.getElementById('category').value.trim(),
    year: Number(document.getElementById('year').value)
  };
  try {
    await request(id ? `/api/books/${id}` : '/api/books', {
      method: id ? 'PUT' : 'POST', body: JSON.stringify(body)
    });
    showMessage(id ? 'Book updated successfully.' : 'Book added successfully.');
    resetForm();
    loadBooks();
  } catch (error) { showMessage(error.message, true); }
});

function editBook(id) {
  const book = window.booksCache.find(item => item.id === id);
  if (!book) return;
  document.getElementById('bookId').value = book.id;
  document.getElementById('title').value = book.title;
  document.getElementById('author').value = book.author;
  document.getElementById('category').value = book.category;
  document.getElementById('year').value = book.year;
  saveBtn.textContent = 'Save changes';
  cancelBtn.classList.remove('hidden');
  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

async function deleteBook(id) {
  if (!confirm('Delete this book record?')) return;
  try {
    await request(`/api/books/${id}`, { method: 'DELETE' });
    showMessage('Book deleted successfully.');
    loadBooks();
  } catch (error) { showMessage(error.message, true); }
}

function resetForm() {
  form.reset();
  document.getElementById('bookId').value = '';
  saveBtn.textContent = '＋ Add book';
  cancelBtn.classList.add('hidden');
}
cancelBtn.addEventListener('click', resetForm);
loadBooks();
