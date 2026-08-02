package com.example.Todo.Repository;

import com.example.Todo.models.Todo;
import org.springframework.data.jpa.repository.JpaRepository;



public interface TodoRepository extends JpaRepository<Todo, Long> {
}
