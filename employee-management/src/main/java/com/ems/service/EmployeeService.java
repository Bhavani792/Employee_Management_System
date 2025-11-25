package com.ems.service;

import com.ems.model.Employee;
import com.ems.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    // Create or update an employee
    public Employee create(Employee e) {
        return employeeRepository.save(e);
    }

    // Get all employees
    public List<Employee> all() {
        return employeeRepository.findAll();
    }

    // Find one employee by id
    public Optional<Employee> find(Long id) {
        return employeeRepository.findById(id);
    }

    // Update existing employee (returns null if not found)
    public Employee update(Long id, Employee update) {
        return employeeRepository.findById(id).map(e -> {
            e.setName(update.getName());
            e.setEmail(update.getEmail());
            e.setPhone(update.getPhone());
            e.setDepartment(update.getDepartment());
            e.setDesignation(update.getDesignation());
            e.setSalary(update.getSalary());
            return employeeRepository.save(e);
        }).orElse(null);
    }

    // Delete employee by id, returns true if deleted
    public boolean delete(Long id) {
        if (employeeRepository.existsById(id)) {
            employeeRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // Find employees by department
    public List<Employee> byDepartment(String dept) {
        return employeeRepository.findByDepartment(dept);
    }
}