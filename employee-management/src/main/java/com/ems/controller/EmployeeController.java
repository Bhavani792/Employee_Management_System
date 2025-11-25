package com.ems.controller;

import com.ems.model.Employee;
import com.ems.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/employees")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;  // non-final, injected by Spring

    // Create employee
    @PostMapping
    public ResponseEntity<Employee> create(@Valid @RequestBody Employee e) {
        return ResponseEntity.ok(employeeService.create(e));
    }

    // Get all employees
    @GetMapping
    public List<Employee> all() {
        return employeeService.all();
    }

    // Get employee by ID
    @GetMapping("/{id}")
    public ResponseEntity<Employee> get(@PathVariable Long id) {
        return employeeService.find(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Update employee
    @PutMapping("/{id}")
    public ResponseEntity<Employee> update(@PathVariable Long id, @Valid @RequestBody Employee e) {
        Employee updated = employeeService.update(id, e);
        if (updated == null)
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(updated);
    }

    // Delete employee
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        if (employeeService.delete(id))
            return ResponseEntity.ok().build();
        return ResponseEntity.notFound().build();
    }

    // Filter employees by department
    @GetMapping("/department/{dept}")
    public List<Employee> byDept(@PathVariable String dept) {
        return employeeService.byDepartment(dept);
    }
}