import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import Jobs from '../views/Jobs/Jobs.vue'
import JobsDetail from '../views/Jobs/JobsDetail.vue'
import NotFound from '../views/NotFound.vue'
import Products from '../views/Jobs/Products.vue'
import ProductsDetail from '../views/Jobs/ProductsDetail.vue'
import Users from '../views/Users/Users.vue'
import Cart from '../views/Cart/Cart.vue'
import CartDetail from '../views/Cart/CartDetail.vue'
import Posts from '../views/Posts/Posts.vue'
import PostsDetail from '../views/Posts/PostsDetail.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
  { path: '/jobs', name: 'jobs', component: Jobs },
  { path: '/jobs/:id', name: 'jobdetail', component: JobsDetail, props: true },
  { path: '/products', name: 'products', component: Products },
  { path: '/products/:id', name:'productsdetail', component: ProductsDetail, props: true},
  { path: '/users', name: 'users', component: Users},
  { path: '/cart', name: 'cart', component: Cart},
  { path: '/cart/:id', name: 'cartdetail', component: CartDetail, props: true},
  { path: '/posts', name: 'posts', component: Posts},
  { path: '/posts/:id', name: 'postsdetail', component: PostsDetail, props: true},

  { path: '/all-jobs', redirect: '/jobs'},
  { path: '/:catchAll(.*)', name: 'notfound', component: NotFound }
]

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})
