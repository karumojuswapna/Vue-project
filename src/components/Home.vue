<template>
  <v-container>

    <v-row class="mb-4" align="center">
      <v-col cols="12" sm="2">
        <v-img
          src="https://icon2.cleanpng.com/ci2/qmo/mzt/v6tb81kcv.webp"
          contain
          height="80"
        ></v-img>
      </v-col>
      <v-col cols="12" sm="10">
        <h1>My Todo App</h1>
        <p>Manage your tasks easily. Add, view, edit, and track your todos.</p>
      </v-col>
    </v-row>

    <v-btn color="primary" @click="showForm = !showForm" class="mb-3">
      <v-icon left>mdi-plus</v-icon>
      {{ showForm ? "Hide Form" : "Add New Todo" }}
    </v-btn>

    <v-slide-y-transition>
      <v-card
        v-if="showForm"
        class="pa-4 mb-4 robot-card"
        outlined
      >
        <v-row>
          
          <v-col cols="12" sm="4" class="text-center">
            <v-img
              src="https://banner2.cleanpng.com/20240401/apj/transparent-3d-robot-artificial-intelligence-technology-innova-white-robot-with-blue-eyes-holding-sign660a6fd61c0ef4.72964846.webp"
              contain
              height="150"
            ></v-img>
          </v-col>

          <v-col cols="12" sm="8">
            <!-- VALIDATION FORM -->
            <v-form ref="todoForm" @submit.prevent="saveTodo">

              <v-text-field
                v-model="todo.name"
                label="Name"
                :rules="[rules.required]"
                required
              ></v-text-field>

              <v-text-field
                v-model="todo.task"
                label="Task"
                :rules="[rules.required]"
                required
              ></v-text-field>

              <v-text-field
                v-model="todo.email"
                label="Email"
                :rules="[rules.required, rules.email]"
                required
              ></v-text-field>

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
                    :rules="[rules.required]"
                    v-bind="attrs"
                    v-on="on"
                    required
                  ></v-text-field>
                </template>

                <v-card>
                  <v-date-picker v-model="todo.dueDate" no-title scrollable>
                    <v-spacer></v-spacer>
                    <v-btn text color="primary" @click="dueDateMenu = false">OK</v-btn>
                  </v-date-picker>
                </v-card>
              </v-menu>

              <v-select
                v-model="todo.priority"
                :items="['High','Medium','Low']"
                label="Priority"
                :rules="[rules.required]"
                required
              ></v-select>

              <v-select
                v-model="todo.status"
                :items="['Pending','In Progress','Completed','On Hold']"
                label="Status"
                :rules="[rules.required]"
                required
              ></v-select>

              <v-btn type="submit" color="success" class="mt-3">
                <v-icon left>mdi-check</v-icon>
                Add Todo
              </v-btn>

            </v-form>
          </v-col>

        </v-row>
      </v-card>
    </v-slide-y-transition>

    <v-snackbar v-model="snackbar" color="success" left timeout="3000">
      Todo added successfully!
      <v-btn color="white" text @click="snackbar = false">Close</v-btn>
    </v-snackbar>

  </v-container>
</template>

<script>
export default {
  data() {
    return {
      showForm: false,
      snackbar: false,
      dueDateMenu: false,

      todo: {
        id: null,
        name: "",
        task: "",
        email: "",
        dueDate: "",
        priority: "",
        status: ""
      },

      rules: {
        required: v => !!v || "This field is required",
        email: v => {
          const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return pattern.test(v) || "Invalid email address";
        }
      }
    };
  },

  methods: {
    saveTodo() {
      const form = this.$refs.todoForm;

      // VALIDATE BEFORE SAVING
      if (!form.validate()) {
        return;
      }

      let todos = JSON.parse(localStorage.getItem("todos")) || [];
      this.todo.id = Date.now();
      todos.push({ ...this.todo });
      localStorage.setItem("todos", JSON.stringify(todos));

      // RESET FORM
      this.todo = {
        id: null,
        name: "",
        task: "",
        email: "",
        dueDate: "",
        priority: "",
        status: ""
      };

      form.resetValidation();
      this.showForm = false;
      this.snackbar = true;
    }
  }
};
</script>

<style>


/* h1 {
  margin: 0;
}

p {
  font-size: 16px;
  color: #555;
}

.robot-card {
  display: flex;
  align-items: center;
  background: #f9f9f9;
  border-radius: 12px;
} */
</style>