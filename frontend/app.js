async function addRequest() {
  const title = document.getElementById('title').value;
  const desc = document.getElementById('desc').value;

  await fetch('/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, desc })
  });

  loadRequests();
}

async function loadRequests() {
  const res = await fetch('/requests');
  const data = await res.json();

  const list = document.getElementById('list');
  list.innerHTML = '';

  data.forEach(item => {
    const li = document.createElement('li');
    li.innerText = item.title + " - " + item.desc;
    list.appendChild(li);
  });
}

loadRequests();