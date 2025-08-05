
const bookData = {
  hobbit: {
    title: "O Hobbit",
    author: "J.R.R. Tolkien",
    cover: "https://m.media-amazon.com/images/I/81OtwkiU5YL.jpg",
    description: "Uma aventura épica pela Terra Média com Bilbo Bolseiro, anões e um dragão."
  },
  "1984": {
    title: "1984",
    author: "George Orwell",
    cover: "https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg",
    description: "Uma distopia poderosa que alerta sobre regimes totalitários e vigilância."
  },
  it: {
    title: "It: A Coisa",
    author: "Stephen King",
    cover: "https://m.media-amazon.com/images/I/81WcnNQ-TBL.jpg",
    description: "Um grupo de amigos enfrenta uma criatura maligna que aterroriza uma cidade."
  },
  harry: {
    title: "Harry Potter",
    author: "J.K. Rowling",
    cover: "https://m.media-amazon.com/images/I/81iqZ2HHD-L.jpg",
    description: "Um jovem bruxo descobre seu destino em uma escola de magia."
  },
  duna: {
    title: "Duna",
    author: "Frank Herbert",
    cover: "https://m.media-amazon.com/images/I/91A3tM2MH+L.jpg",
    description: "Uma saga épica em um planeta deserto cheio de intrigas políticas e religiosas."
  }

};

let currentBook = null;
const detailsPanel = document.querySelector('.details');
const bookDetails = document.getElementById('bookDetails');

function showDetails(bookKey) {
  // Se já está aberto com o mesmo livro, oculta
  if (currentBook === bookKey) {
    detailsPanel.classList.add('hidden');
    currentBook = null;
    return;
  }

  const book = bookData[bookKey];
  currentBook = bookKey;

  bookDetails.innerHTML = `
    <div class="book-detail">
      <img src="${book.cover}" alt="${book.title}">
      <h4>${book.title}</h4>
      <p><strong>Autor:</strong> ${book.author}</p>
      <p>${book.description}</p>
    </div>
  `;
  detailsPanel.classList.remove('hidden');
}

// Clicar fora dos livros fecha o painel
document.addEventListener('click', (e) => {
  const isBook = e.target.closest('.book');
  const isDetails = e.target.closest('.details');

  if (!isBook && !isDetails) {
    detailsPanel.classList.add('hidden');
    currentBook = null;
  }
})

document.querySelectorAll('.sidebar-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.sidebar-item').forEach(el => el.classList.remove('active'));
    item.classList.add('active');
  });
});