package com.spring.birthday.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.spring.birthday.entity.*;
import com.spring.birthday.service.*;



@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @PostMapping("/add")
    public User add(@RequestBody User user) {
        return service.save(user);
    }

    @GetMapping("/users")
    public List<User> getAll() {
        return service.getAll();
    }
}
