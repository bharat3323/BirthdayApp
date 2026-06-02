package com.spring.birthday.schedular;


import com.spring.birthday.Repository.*;
import com.spring.birthday.schedular.*;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import com.spring.birthday.service.*;
import com.spring.birthday.entity.*;

import java.time.LocalDate;
import java.util.List;

@Component
public class BirthdayScheduler {

    private final UserRepository repo;
    private final EmailService emailService;

    public BirthdayScheduler(UserRepository repo, EmailService emailService) {
        this.repo = repo;
        this.emailService = emailService;
    }

    @Scheduled(cron = "0 */1 * * * ?")
    public void checkBirthdays() {

        LocalDate today = LocalDate.now();
        List<com.spring.birthday.entity.User> users = repo.findAll();

        for (com.spring.birthday.entity.User u : users) {
            LocalDate dob = LocalDate.parse(u.getBirthday());

            if (dob.getMonth() == today.getMonth() &&
                dob.getDayOfMonth() == today.getDayOfMonth()) {

                emailService.sendEmail(u.getEmail(), u.getName());
            }
        }
    }
}