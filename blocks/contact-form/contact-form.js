
export default function decorate(block) {
  block.innerHTML = `
    <form id="contact-form">
      <label>Name</label>
      <input type="text" name="name" required />

      <label>Email</label>
      <input type="email" name="email" required />

      <label>Message</label>
      <textarea name="message" required></textarea>

      <button type="submit">Submit</button>
    </form>

    <div class="form-response"></div>
  `;

  const form = block.querySelector('#contact-form');
  const result = block.querySelector('.form-response');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');

    result.textContent = 'Submitting...';

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/users/1'
      );

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();

      result.textContent =
        `Thank you ${name}! Demo API response: ${data.email}`;
    } catch (error) {
      result.textContent = error.message;
    }
  });
}
