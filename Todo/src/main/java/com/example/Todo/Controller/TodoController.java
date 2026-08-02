package com.example.Todo.Controller;
import com.example.Todo.Service.TodoService;
import com.example.Todo.models.Todo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todo")
public class TodoController {
    @Autowired
    TodoService todoService;

    @PostMapping("/create")
    ResponseEntity<Todo> createUser(@RequestBody Todo todo)
    {
        return new ResponseEntity<>(todoService.createTodo(todo), HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    ResponseEntity<Todo> getTodoById(@PathVariable long id)
    {
        return new ResponseEntity<>(todoService.getTodoById(id),HttpStatus.OK);
    }

    @GetMapping("/all")
    ResponseEntity<List<Todo>> getTodos()
    {
        return new ResponseEntity<>(todoService.getTodos(),HttpStatus.OK);
    }

    @PatchMapping("/update/{id}/status")
    public ResponseEntity<Todo> toggleStatus(@PathVariable Long id) {

        return ResponseEntity.ok(todoService.toggleStatus(id));
    }

    @GetMapping("/pages")
    ResponseEntity<Page<Todo>> getTodosPages(@RequestParam int page,@RequestParam int size)
    {
        return new ResponseEntity<>(todoService.getTodosPages(page,size),HttpStatus.OK);
    }

    @DeleteMapping("/delete/{id}")
    ResponseEntity<String> deleteTodo(@PathVariable Long id)
    {
        todoService.deleteTodo(id);
        return new ResponseEntity<>("Deleted successfully",HttpStatus.OK);
    }
}
