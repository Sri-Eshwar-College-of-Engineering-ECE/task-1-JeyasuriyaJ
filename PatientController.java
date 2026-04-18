package com.healthcare.portal.patient;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/patients")
public class PatientController {

    @Autowired
    private PatientRepository repository;

    @PostMapping
    public Patient create(@RequestBody Patient patient) {
        return repository.save(patient);
    }

    @GetMapping("/{id}")
    public Patient get(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }
}
