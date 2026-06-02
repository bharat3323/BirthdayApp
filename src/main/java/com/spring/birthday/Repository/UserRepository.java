package com.spring.birthday.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.spring.birthday.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
}


