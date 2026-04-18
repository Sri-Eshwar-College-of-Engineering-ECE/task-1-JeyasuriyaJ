package com.healthcare.portal.records;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/records")
public class MedicalRecordController {

    @Autowired
    private MedicalRecordRepository repository;

    @PostMapping
    public MedicalRecord create(@RequestBody MedicalRecord record) {
        return repository.save(record);
    }

    @GetMapping("/{patientId}")
    public List<MedicalRecord> getByPatient(@PathVariable Long patientId) {
        return repository.findByPatientId(patientId);
    }
}
