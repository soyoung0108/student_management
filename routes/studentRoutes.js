const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

router.post('/', studentController.addStudent);          // 학생 추가
router.get('/', studentController.getAllStudents);       // 모든 학생 조회
router.get('/:id', studentController.getStudent);        // 특정 학생 조회 
router.delete('/:id', studentController.deleteStudent);    // 학생 삭제 

module.exports = router;