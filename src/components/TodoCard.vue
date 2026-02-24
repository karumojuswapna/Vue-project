<template>
  <v-card class="pa-3 mb-3" outlined>
    <v-card-title>
      <v-checkbox
        v-model="todo.completed"
        @change="$emit('update', todo)"
        class="mr-2"
      />
      {{ todo.title }}
    </v-card-title>
    <v-card-text>{{ todo.description }}</v-card-text>
    <v-card-actions>
      <v-btn color="blue" text @click="$emit('edit', todo.id)">Edit</v-btn>
      <v-btn color="red" text @click="$emit('delete', todo.id)">Delete</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script>
export default {
  name: "TodoCard",
  props: {
    todo: {
      type: Object,
      required: true
    }
  }
};
</script>