<template>
  <v-container>
    <h2 class="mb-4">Your Todos</h2>

    <draggable
      v-model="todos"
      :options="{ animation: 200 }"
      @end="onDragEnd"
    >
      <v-card
        v-for="todo in todos"
        :key="todo.id"
        class="pa-4 mb-3"
        outlined
        hover
        @click="viewTodo(todo.id)"
        style="cursor:pointer"
      >
        <v-row align="center">
          <v-col cols="8">
            <div><strong>{{ todo.task }}</strong></div>
            <div class="grey--text">{{ todo.dueDate }} | {{ todo.priority }}</div>
            <div>{{ todo.status }}</div>
          </v-col>

          <v-col cols="4" class="text-right">
            <v-btn small color="blue" @click.stop="editTodo(todo.id)"><v-icon left>mdi-pencil</v-icon></v-btn>
            <v-btn small color="red" @click.stop="deleteTodo(todo.id)"><v-icon left>mdi-delete</v-icon></v-btn>
          </v-col>
        </v-row>
      </v-card>
    </draggable>
  </v-container>
</template>

<script>
import draggable from "vuedraggable";

export default {
  components: { draggable },
  data() {
    return {
      todos: JSON.parse(localStorage.getItem("todos")) || []
    };
  },
  methods: {
    viewTodo(id) {
      this.$router.push(`/todo/${id}`);
    },
    editTodo(id) {
      this.$router.push({ path: `/todo/${id}`, query: { edit: true } });
    },
    deleteTodo(id) {
      if (confirm("Are you sure you want to delete this todo?")) {
        this.todos = this.todos.filter(t => t.id !== id);
        localStorage.setItem("todos", JSON.stringify(this.todos));
      }
    },
    onDragEnd() {
      localStorage.setItem("todos", JSON.stringify(this.todos));
    }
  }
};
</script>

<style>
v-card {
  cursor: grab;
}
</style>