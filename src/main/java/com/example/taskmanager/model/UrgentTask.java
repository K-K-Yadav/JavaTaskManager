package com.example.taskmanager.model;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("URGENT")
public class UrgentTask extends Task {

    private String urgencyLevel = "HIGH";

    public UrgentTask() {
        super();
    }

    public UrgentTask(String title, String description, java.time.LocalDate dueDate) {
        super(title, description, dueDate);
        this.urgencyLevel = "HIGH";
    }

    public String getUrgencyLevel() {
        return urgencyLevel;
    }

    public void setUrgencyLevel(String urgencyLevel) {
        this.urgencyLevel = urgencyLevel;
    }
}
