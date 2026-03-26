const Student = require('../models/student');
const students = require('../data/studentData');

// 1. 학생 추가
exports.addStudent = (req, res) => {
    const { name, age, studentId, major } = req.body;
    const newStudent = new Student(name, age, studentId, major);
    students.push(newStudent);
    res.status(201).send('학생이 추가되었습니다.');
};

// 2. 전체 학생 조회
exports.getAllStudents = (req, res) => {
    res.json(students);
};

// 3. 특정 학생 조회
exports.getStudent = (req, res) => {
    const student = students.find(s => s.studentId === req.params.id);
    if (!student) return res.status(404).send('학생을 찾을 수 없습니다.');
    res.json(student);
};

// 4. 학생 삭제
exports.deleteStudent = (req, res) => {
    const index = students.findIndex(s => s.studentId === req.params.id);
    if (index === -1) return res.status(404).send('삭제할 학생이 없습니다.');
    students.splice(index, 1);
    res.send('학생 정보가 삭제되었습니다.');
};