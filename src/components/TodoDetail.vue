<template>
  <v-container>
    <h1>Let’s Review Your Task</h1>
      <p>Review the key details of this task to stay organized and ensure everything is completed on time.</p>
      
    <v-card class="pa-4" outlined>
      <h2>{{ isEditMode ? 'Edit Todo' : 'Todo Details' }}</h2>

      <v-form v-if="isEditMode" @submit.prevent="saveTodo">
        <v-text-field v-model="todo.name" label="Name" required></v-text-field>
        <v-text-field v-model="todo.task" label="Task" required></v-text-field>
        <v-text-field v-model="todo.email" label="Email" required></v-text-field>

        <v-menu
          ref="dueDateMenu"
          v-model="dueDateMenu"
          :close-on-content-click="false"
          transition="scale-transition"
          offset-y
          min-width="290px"
        >
          <template v-slot:activator="{ on, attrs }">
            <v-text-field
              v-model="todo.dueDate"
              label="Due Date"
              prepend-icon="mdi-calendar"
              readonly
              v-bind="attrs"
              v-on="on"
              required
            ></v-text-field>
          </template>
          <v-date-picker v-model="todo.dueDate" no-title scrollable>
            <v-spacer></v-spacer>
            <v-btn text color="primary" @click="dueDateMenu=false">OK</v-btn>
          </v-date-picker>
        </v-menu>

        <v-select
          v-model="todo.priority"
          :items="['High','Medium','Low']"
          label="Priority"
          required
        ></v-select>

        <v-select
          v-model="todo.status"
          :items="['Pending','In Progress','Completed','On Hold']"
          label="Status"
          required
        ></v-select>

        <v-btn color="success" type="submit" class="mt-3">Save</v-btn>
        <v-btn color="grey" class="mt-3" @click="$router.push('/todos')">Cancel</v-btn>
      </v-form>

      <div v-else>
        <p><strong>Name:</strong> {{ todo.name }}</p>
        <p><strong>Task:</strong> {{ todo.task }}</p>
        <p><strong>Email:</strong> {{ todo.email }}</p>
        <p><strong>Due Date:</strong> {{ todo.dueDate }}</p>
        <p><strong>Priority:</strong> {{ todo.priority }}</p>
        <p><strong>Status:</strong> {{ todo.status }}</p>

        <v-btn color="primary" class="mt-3" @click="$router.push('/todos')">
          Back to Todos
        </v-btn>
      </div>
    </v-card>
  </v-container>
</template>

<script>
export default {
  data() {
    return {
      todo: null,
      dueDateMenu: false,
      isEditMode: false
    };
  },
  created() {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    const todoId = this.$route.params.id;
    this.todo = { ...todos.find(t => t.id == todoId) };

    // Check if query param edit=true
    this.isEditMode = this.$route.query.edit === "true";
  },
  methods: {
    saveTodo() {
      let todos = JSON.parse(localStorage.getItem("todos")) || [];
      const index = todos.findIndex(t => t.id == this.todo.id);
      if (index !== -1) {
        todos[index] = this.todo;
        localStorage.setItem("todos", JSON.stringify(todos));
        this.$router.push('/todos');
      }
    }
  }
};
</script>