package com.project.saep.service;

import com.project.saep.model.Student;
import com.project.saep.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@Service
public class StudentService {
    @Autowired
    StudentRepository studentRepository;

    public ResponseEntity<List<Student>> findAllStudents() {
        List<Student> students = studentRepository.findAll();
        return ResponseEntity.ok(students);
    }

    public ResponseEntity<String> createStudent(Student student) {
        studentRepository.save(student);
        return ResponseEntity.ok("Created");
    }

    public ResponseEntity<Student> updateStudent(Long id, Student student) {
        if(!studentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        Student objStudent = studentRepository.findById(id).get();

        objStudent.setAge(student.getAge());
        objStudent.setEmail(student.getEmail());
        objStudent.setName(student.getEmail());

        studentRepository.save(objStudent);

        return ResponseEntity.ok(student);
    }

    public ResponseEntity<String> deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        studentRepository.deleteById(id);
        return ResponseEntity.ok("User successfully deleted");
    }
}
