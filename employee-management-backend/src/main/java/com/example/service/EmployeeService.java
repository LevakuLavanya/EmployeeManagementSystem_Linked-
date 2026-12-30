package com.example.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.model.Employee;
import com.example.repository.EmployeeRepository;
@Service
public class EmployeeService {
	@Autowired
	EmployeeRepository repository;
	public Employee saveEmployee(Employee employee) {
		return repository.save(employee);
	}
	public List<Employee> getAll() {
		return repository.findAll();
	}
	public Employee getById(Integer id) {
		return repository.findById(id).orElseThrow(()->new RuntimeException("Please enter valid id"));
	}
	public Employee updateEmployee(Employee employee, Integer id) {
		Employee emp =repository.findById(id).get();
		if(emp!=null) {
			emp.setName(employee.getName());
			emp.setAge(employee.getAge());
			emp.setEmail(employee.getEmail());
			emp.setPassword(employee.getPassword());
			emp.setSalary(employee.getSalary());
		}
		return repository.save(emp);
	}
	public void deleteByID(Integer id) {
		repository.deleteById(id);
	}

}
