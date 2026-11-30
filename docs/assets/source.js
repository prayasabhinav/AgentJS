// Shows, under the running example, the exact file the page runs.
const target = document.getElementById('source');
fetch('example.js')
  .then((response) => (response.ok ? response.text() : Promise.reject(new Error(`example.js: ${response.status}`))))
  .then((text) => { target.textContent = text; })
  .catch((error) => { target.textContent = `The source could not be loaded here (${error.message}). It is example.js beside this page.`; });
