package com.example.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.model.Employee;
import com.example.service.EmployeeService;

@RestController
@RequestMapping("/employee")
@CrossOrigin(origins = "http://localhost:5173")
public class EmployeeController {
	@Autowired
	EmployeeService service;
	@PostMapping
	public ResponseEntity<Employee> saveEmployee(@RequestBody Employee employee){
		return new ResponseEntity<Employee>(service.saveEmployee(employee),HttpStatus.CREATED);
	}
	@GetMapping
	public ResponseEntity<List<Employee>> getAll(){
	List<Employee>employees=service.getAll();
	return new  ResponseEntity<List<Employee>>(employees,HttpStatus.OK);
	}

	@GetMapping("/{id}")
	public ResponseEntity<Employee> getById(@PathVariable Integer id){
		Employee employee=service.getById(id);
		return new ResponseEntity<Employee>(employee,HttpStatus.FOUND);
	}
	@PutMapping("/{id}")
	public ResponseEntity<Employee> updateEmployee(@RequestBody Employee employee,@PathVariable Integer id){
		Employee updated =service.updateEmployee(employee,id);
		return new ResponseEntity<Employee>(updated,HttpStatus.OK);
	}
	@DeleteMapping("/{id}")
	public String deleteById(@PathVariable Integer id) {
		service.deleteByID(id);
		return "Employee deleted successfuly";
	}
}
