/* eslint-disable import-x/unambiguous */
const form = document.getElementById('auth') as HTMLFormElement | null;
const list = document.getElementById('list') as HTMLUListElement | null;
if (!list) throw new Error('Missing list');

form?.addEventListener('submit', event => {
  event.preventDefault();

  const formData = new FormData(form);
  const username = formData.get('username') as unknown as string;
  const password = formData.get('password') as unknown as string;

  const headers = new Headers();
  headers.set('Authorization', `Basic ${btoa(`${username}:${password}`)}`);
 
  fetch('http://127.0.0.1:3333', { headers })
    .then(async raw => raw.json())
    .then(json => {
      (json as Array<{ name: string; amount: number }>).forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.name} (${item.amount})`;

        list.append(li);
      });
    });
});
