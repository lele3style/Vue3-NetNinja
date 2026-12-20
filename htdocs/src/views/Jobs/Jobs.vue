<template>
  <h1>Jobs</h1>
  <ul>
    <li v-for="job in jobs" :key="job.id">
      <router-link :to="{ name:'jobdetail', params: {id: job.id} }">{{ job.id }} - {{ job.name }}</router-link>
    </li>
  </ul>
</template>

<script>
export default{
  data(){
    return{
      jobs: [
        {id: 1, name: 'Job 1', description: 'Description 1'},
        {id: 2, name: 'Job 2', description: 'Description 2'},
        {id: 3, name: 'Job 3', description: 'Description 3'},
      ]
    }
  }
}
</script>


<style scoped>

</style>