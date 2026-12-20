<template>
  <nav aria-label="Navigazione principale">
    <router-link :to="{name: 'home'}">Home</router-link>
    <router-link :to="{name: 'about'}">About</router-link>
    <router-link :to="{name: 'jobs'}">Jobs</router-link>
  </nav>
  <main>
    <router-view />
  </main>
</template>

<!-- stile globale anche se #app è esterno -->
<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #444;
  margin-top: 60px;
}

nav {
  display: flex;
  justify-content: center;
  gap: 20px;
}

nav a {
  color: inherit;
}

nav a.router-link-exact-active {
  color: #087354;
  font-weight: bold;
}
</style>
