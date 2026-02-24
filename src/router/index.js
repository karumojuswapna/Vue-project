import Vue from 'vue';
import Router from 'vue-router';
import Home from '../components/Home.vue';
import TodoList from '../components/TodoList.vue';
import TodoDetail from '../components/TodoDetail.vue';

Vue.use(Router);

export default new Router({
  mode: 'history',
  routes: [
    { path: '/', component: Home },
    { path: '/todos', component: TodoList },
    { path: '/todo/:id', component: TodoDetail, props: true }

  ]
});