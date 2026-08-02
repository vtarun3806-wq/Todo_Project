package com.example.Todo.Service;
import com.example.Todo.Repository.TodoRepository;
import com.example.Todo.models.Todo;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import java.util.List;


@Service
@RequiredArgsConstructor
public class TodoService {
    @Autowired
    private TodoRepository todoRepository;
    public Todo createTodo(Todo todo)
    {
        return todoRepository.save(todo);
    }

    public Todo getTodoById(Long id)
    {
        return todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));
    }

    public List<Todo> getTodos()
    {
        return todoRepository.findAll();
    }

    public Page<Todo> getTodosPages(int page, int size)
    {
        PageRequest pageable = PageRequest.of(page,size);
        return todoRepository.findAll(pageable);
    }

    public Todo toggleStatus(Long id) {

        Todo todo = todoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Todo not found"));

        todo.setIsCompleted(!todo.getIsCompleted());

        return todoRepository.save(todo);
    }

    public void deleteTodo(Long id)
    {
        todoRepository.deleteById(id);
    }
}
