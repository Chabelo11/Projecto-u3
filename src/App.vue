<template>
  <div id="app-wrapper">
    <nav>
      <router-link to="/v-if">v-if / v-else</router-link>
      <router-link to="/v-show">v-show</router-link>
      <router-link to="/v-for">v-for</router-link>
      <router-link to="/v-bind-key">v-bind:key</router-link>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style>
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'Segoe UI', sans-serif; background: #f0f4f8; color: #1a202c; }

#app-wrapper { max-width: 860px; margin: 0 auto; padding: 1rem; }

nav {
  display: flex; gap: 0.5rem; flex-wrap: wrap;
  background: #1a56db; padding: 1rem 1.5rem; border-radius: 12px;
  margin-bottom: 1.5rem;
}
nav a {
  color: #fff; text-decoration: none; padding: 0.4rem 1rem;
  border-radius: 8px; font-weight: 600; transition: background 0.2s;
}
nav a:hover, nav a.router-link-active {
  background: rgba(255,255,255,0.25);
}

main {
  background: #fff; border-radius: 12px;
  padding: 2rem; box-shadow: 0 2px 12px rgba(0,0,0,0.08);
}

h1 { font-size: 1.6rem; margin-bottom: 0.5rem; color: #1a56db; }
h2 { font-size: 1.1rem; margin: 1.5rem 0 0.5rem; }
p  { line-height: 1.6; color: #4a5568; margin-bottom: 0.75rem; }

pre {
  background: #1e293b; color: #e2e8f0;
  padding: 1rem 1.25rem; border-radius: 8px;
  font-size: 0.85rem; overflow-x: auto; margin: 1rem 0;
}

button {
  padding: 0.5rem 1.2rem; background: #1a56db; color: #fff;
  border: none; border-radius: 8px; cursor: pointer; font-size: 0.95rem;
  margin: 0.5rem 0.25rem;
}
button:hover { background: #1e429f; }

.result-box {
  margin-top: 1rem; padding: 1rem; background: #f7fafc;
  border: 1px solid #e2e8f0; border-radius: 8px;
}
</style>
